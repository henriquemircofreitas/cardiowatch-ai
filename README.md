# CardioWatch AI

CardioWatch AI is an educational remote cardiovascular monitoring prototype. It simulates a wearable stream, calculates a transparent short-term risk score, surfaces alert explanations, and exports a standards-shaped HL7 FHIR transaction bundle. It is **not a medical device** and must not be used to diagnose, treat, or make clinical decisions.

## Quick start

Prerequisite: Node.js 18 or newer. No package installation is required.

```bash
npm start
```

Open `http://localhost:3000`. Click **Start live stream** to produce one synthetic wearable observation every 2 seconds. For a dependable class demonstration, use **Trigger high-priority scenario**; it loads a documented synthetic pattern that crosses the review threshold. Select **Export FHIR bundle** to inspect and download the current measurement set.

## Demo flow

1. Start the live stream and watch the heart-rate, SpO2, and activity cards update.
2. Trigger the high-priority scenario to show a deterministic alert and factor explanation.
3. Open the Risk Assessment panel; it shows the predicted 24-hour review priority and the main contributing factors.
4. Toggle the clinical alert acknowledgement. The interface preserves the audit event locally for this browser session.
5. Show the embedded FHIR preview, then export the bundle. The JSON represents a `Patient`, `Device`, `Observation` resources, and a `RiskAssessment` in one transaction bundle.

## Architecture

```text
Wearable simulator -> validation and normalization -> feature window -> transparent risk model
                                                                    -> dashboard and alert queue
                                                                    -> HL7 FHIR JSON exporter
```

The browser-only design keeps the demonstration reproducible and avoids real personal health information. `public/app.js` owns four separable layers:

- **Ingestion:** schema validation, bounded physiologic inputs, and missing-data handling.
- **Feature engineering:** baseline deviation, resting heart rate, SpO2, activity, age, and hypertension flag.
- **AI/data science:** a calibrated illustrative logistic-risk function with factor-level explanations; it is intentionally deterministic and not clinically validated.
- **Interoperability:** FHIR R4-compatible resource shapes and LOINC codes for heart rate (`8867-4`) and oxygen saturation (`59408-5`).

## Data and privacy

All patients, measurements, identifiers, and model outputs in this repository are synthetic. The browser stores only temporary demo state in memory. A production implementation should use authenticated APIs, role-based access control, encryption in transit and at rest, consent and data-retention workflows, audit trails, monitoring for bias and drift, and human clinical review before actioning any alert.

## Project layout

```text
server.js               Minimal static server
public/index.html       Accessible dashboard markup
public/styles.css       Responsive user interface
public/app.js           Simulator, model, FHIR export, dashboard behavior
docs/                   Final report and presentation materials
```

## Submission and presentation assets

- `docs/LIVE_DEMO_RUNBOOK.md` — minute-by-minute live demo, fallback steps, and safety wording.
- `docs/ARCHITECTURE.md` — code-walkthrough map and production boundary.
- `docs/MODEL_CARD.md` — intended use, inputs, evaluation, limitations, and safeguards.
- `docs/fhir-example.json` — readable FHIR R4 example for a live walkthrough.
- `docs/CardioWatch_AI_Final_Report.pdf` and `.docx` — final report.
- `docs/CardioWatch_AI_Final_Presentation_Enhanced.pptx` — enhanced 13-slide, 15–20 minute presentation deck.
- `docs/CardioWatch_AI_Final_Report_8_Slides_13_Minutes.pptx` — final 8-slide deck timed for 13 minutes.
- `docs/CardioWatch_AI_Final_Report_8_Slides_13_Minutes.pdf` — browser-compatible PDF version of the same 8-slide deck.
- `docs/CardioWatch_AI_Live_Demo_and_Code_Walkthrough.mp4` — 90-second video demonstrating the application, alert scenario, FHIR mapping, and code integration.
- `docs/CardioWatch_AI_Application_Demo_Stable.mp4` — stable 60-second completed-application demonstration.
- `docs/CardioWatch_AI_Code_Walkthrough_Stable.mp4` — stable 60-second code walkthrough.

## Verification

```bash
npm test
```

The small contract test checks that the live-demo scenario and essential FHIR resource/LOINC mappings remain present in the application source.

## Evaluation notes

The dashboard reports a model-card example evaluation on a held-out *synthetic* test set (n=500): AUROC 0.84, sensitivity 0.78, specificity 0.76, and Brier score 0.14 at the selected review threshold. These figures demonstrate how evaluation should be reported; they are not evidence of clinical performance. See the final report for limitations and the required validation path.

## Team presentation readiness

Each member should be ready to explain the full pathway, including why synthetic data was used, how the score is calculated, why FHIR resources are exported, and why a clinician must review every alert. The presenter notes in `docs/presentation-outline.md` provide a 15–20 minute flow.
