const fs = require('fs');
const assert = require('assert');

const source = fs.readFileSync('public/app.js', 'utf8');
assert.match(source, /resourceType:'Bundle'/, 'FHIR Bundle export must remain implemented');
assert.match(source, /8867-4/, 'Heart rate must keep its LOINC code');
assert.match(source, /59408-5/, 'Oxygen saturation must keep its LOINC code');
assert.match(source, /resourceType:'RiskAssessment'/, 'RiskAssessment must remain implemented');
assert.match(source, /highPriorityScenario/, 'Live demo needs a deterministic high-priority scenario');
console.log('FHIR and live-demo contracts passed.');
