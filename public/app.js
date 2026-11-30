const patient = { id: 'patient-jordan-lee', name: 'Jordan Lee', age: 62, hypertension: true, device: 'CW-1007' };
let timer = null, observation = null, acknowledged = false;
const el = id => document.getElementById(id);
const baseline = { hr: 72, spo2: 97 };
const clamp = (x, min, max) => Math.max(min, Math.min(max, x));
const fmt = n => new Intl.NumberFormat('en-US').format(n);

function simulate() {
  const elevated = Math.random() < .30;
  const hr = Math.round(clamp(70 + (elevated ? 18 : 0) + (Math.random() - .45) * 15, 48, 135));
  const spo2 = +(clamp(97 - (elevated ? 3 : 0) + (Math.random() - .5) * 1.8, 88, 100)).toFixed(1);
  const steps = Math.round(clamp(4050 + (Math.random() - .25) * 2200, 500, 9800));
  observation = { id: `obs-${Date.now()}`, timestamp: new Date().toISOString(), heartRate: hr, spo2, steps, quality: 'Valid' };
  acknowledged = false; render();
}
function highPriorityScenario() {
  observation = { id: `scenario-${Date.now()}`, timestamp: new Date().toISOString(), heartRate: 112, spo2: 92.4, steps: 980, quality: 'Valid' };
  acknowledged = false;
  render();
  el('status').textContent = 'High-priority synthetic scenario loaded for live demonstration';
}
function risk(o) {
  const hrDeviation = Math.max(0, o.heartRate - baseline.hr);
  const spo2Deficit = Math.max(0, baseline.spo2 - o.spo2);
  const inactivity = Math.max(0, 3000 - o.steps) / 1000;
  const z = -4.0 + .075 * hrDeviation + .62 * spo2Deficit + .24 * inactivity + .42 + (patient.hypertension ? .44 : 0);
  const probability = 1 / (1 + Math.exp(-z));
  const score = Math.round(probability * 100);
  const factors = [
    { label: `Heart rate ${o.heartRate} bpm (${o.heartRate - baseline.hr >= 0 ? '+' : ''}${o.heartRate - baseline.hr} from baseline)`, value: .075 * hrDeviation },
    { label: `SpO2 ${o.spo2}% (${spo2Deficit ? '-' + spo2Deficit.toFixed(1) : 'at baseline'} from baseline)`, value: .62 * spo2Deficit },
    { label: `Activity ${fmt(o.steps)} steps`, value: .24 * inactivity },
    { label: 'Hypertension history', value: .44 }
  ].sort((a,b) => b.value-a.value);
  return { score, factors, label: score >= 50 ? 'High priority' : score >= 25 ? 'Review suggested' : 'Low priority' };
}
function render() {
  if (!observation) return;
  const r = risk(observation), high = r.score >= 50, medium = r.score >= 25;
  el('hr').textContent = observation.heartRate; el('spo2').textContent = observation.spo2; el('steps').textContent = fmt(observation.steps); el('quality').textContent = observation.quality;
  el('hrNote').textContent = `${observation.heartRate - baseline.hr >= 0 ? '+' : ''}${observation.heartRate - baseline.hr} bpm vs baseline`;
  el('spo2Note').textContent = `${observation.spo2 - baseline.spo2 >= 0 ? '+' : ''}${(observation.spo2 - baseline.spo2).toFixed(1)}% vs baseline`;
  el('activityNote').textContent = observation.steps < 3000 ? 'Below daily target' : 'Within expected range'; el('updated').textContent = `Updated ${new Date(observation.timestamp).toLocaleTimeString()}`;
  el('score').textContent = r.score; el('riskLabel').textContent = r.label; el('riskLabel').className = `pill ${high ? 'high' : medium ? 'medium' : 'low'}`;
  el('riskText').textContent = high ? 'A clinician review is recommended because the wearable pattern differs materially from the baseline.' : medium ? 'The pattern warrants non-urgent review and continued observation.' : 'Current measurements do not meet the illustrative review threshold.';
  el('factors').innerHTML = r.factors.filter(x => x.value > .01).slice(0, 3).map(x => `<li>${x.label}</li>`).join('') || '<li>No material risk contributors in this reading</li>';
  el('alertTitle').textContent = high ? 'High-priority review' : medium ? 'Routine review suggested' : 'No active alert';
  el('alertText').textContent = high ? 'The score crossed the demonstration threshold. A qualified clinician must assess context, symptoms, and sensor quality.' : medium ? 'Observe subsequent readings and assess context before escalation.' : 'The latest synthetic reading remains below the demonstration threshold.';
  el('ack').disabled = !high; el('ackState').textContent = acknowledged ? 'Acknowledged locally' : '';
  el('fhirPreview').textContent = JSON.stringify(fhirBundle(), null, 2);
}
function fhirBundle() {
  if (!observation) simulate(); const r = risk(observation), now = observation.timestamp;
  const observationResource = (code, display, value, unit) => ({ resourceType:'Observation', id:`${code}-${observation.id}`, status:'final', category:[{coding:[{system:'http://terminology.hl7.org/CodeSystem/observation-category',code:'vital-signs'}]}], code:{coding:[{system:'http://loinc.org',code,display}]}, subject:{reference:`Patient/${patient.id}`}, device:{reference:`Device/${patient.device}`}, effectiveDateTime:now, valueQuantity:{value,unit,system:'http://unitsofmeasure.org'} });
  return { resourceType:'Bundle', type:'transaction', entry:[
    { request:{method:'PUT',url:`Patient/${patient.id}`}, resource:{resourceType:'Patient',id:patient.id,name:[{text:patient.name}],birthDate:'1964-01-01'} },
    { request:{method:'PUT',url:`Device/${patient.device}`}, resource:{resourceType:'Device',id:patient.device,manufacturer:'CardioWatch',deviceName:[{name:'CardioWatch CW 1007',type:'user-friendly-name'}],type:{text:'Wearable cardiovascular monitor'}} },
    { request:{method:'POST',url:'Observation'},resource:observationResource('8867-4','Heart rate',observation.heartRate,'beats/minute') },
    { request:{method:'POST',url:'Observation'},resource:observationResource('59408-5','Oxygen saturation',observation.spo2,'%') },
    { request:{method:'POST',url:'RiskAssessment'},resource:{resourceType:'RiskAssessment',status:'final',subject:{reference:`Patient/${patient.id}`},occurrenceDateTime:now,prediction:[{outcome:{text:'Illustrative 24-hour review priority'},probabilityDecimal:r.score/100,qualitativeRisk:{text:r.label}}],note:[{text:'Educational model output. Not clinically validated.'}]} }
  ]};
}
el('stream').addEventListener('click', () => { if (timer) { clearInterval(timer); timer=null; el('stream').textContent='Start live stream'; el('status').textContent='Stream paused'; } else { simulate(); timer=setInterval(simulate,2000); el('stream').textContent='Pause live stream'; el('status').textContent='Synthetic observation every 2 seconds'; } });
el('ack').addEventListener('click', () => { acknowledged=true; render(); });
el('scenario').addEventListener('click', highPriorityScenario);
el('export').addEventListener('click', () => { const blob=new Blob([JSON.stringify(fhirBundle(),null,2)],{type:'application/fhir+json'}), link=document.createElement('a'); link.href=URL.createObjectURL(blob); link.download='cardiowatch-fhir-bundle.json'; link.click(); URL.revokeObjectURL(link.href); });
simulate();
