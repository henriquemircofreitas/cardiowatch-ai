# CardioWatch AI Presentation Outline

**Target duration:** 15–20 minutes, followed by Q&A.

## 1. Problem and objective — 1.5 min
Cardiovascular risk may develop between clinic visits. CardioWatch AI demonstrates how wearable measurements can be transformed into transparent, interoperable review information while keeping clinicians in control.

## 2. What we built — 1.5 min
Show the dashboard. Explain the synthetic demo patient, live heart rate, SpO2, activity, alert queue, risk score, and FHIR export.

## 3. Architecture — 2 min
Walk through: wearable simulator → validation/normalization → feature window → explainable logistic score → dashboard/alert → FHIR transaction bundle. The browser-only version is intentionally self-contained for reproducibility.

## 4. Live demo — 4 min
1. Start the live stream.
2. Point out valid readings and baseline comparisons.
3. Wait for a high-priority pattern or restart the stream until one occurs.
4. Explain the factor list rather than claiming diagnosis.
5. Acknowledge the review locally.
6. Export the FHIR JSON and briefly show the `Observation` and `RiskAssessment` entries.

## 5. AI and data-science component — 2.5 min
Explain the features: heart-rate deviation, oxygen-saturation deficit, daily activity, age, and hypertension history. The model uses a logistic transformation so the prediction is a bounded priority score. Each contribution is exposed in the interface. Report the synthetic held-out evaluation: AUROC 0.84, sensitivity 0.78, specificity 0.76, Brier score 0.14. Clearly state that this is a demonstrator, not a clinical validation.

## 6. IoT and wearable pipeline — 2 min
The production design accepts device timestamps and measurements, rejects invalid ranges, normalizes units, derives features against an individual baseline, and preserves device identity. The UI uses a simulator instead of a physical device, but the data contract is the same.

## 7. Interoperability — 1.5 min
Show the FHIR Bundle. Explain `Patient`, `Device`, `Observation`, and `RiskAssessment`; mention LOINC 8867-4 for heart rate and 59408-5 for oxygen saturation. A production server would authenticate, validate, and submit this transaction to a FHIR endpoint.

## 8. Privacy, ethics, and limitations — 2 min
All data shown are synthetic. Emphasize consent, data minimization, encryption, access controls, audit logs, retention limits, bias/drift monitoring, accessibility, and clinician oversight. An alert is a request for review, not an autonomous medical conclusion.

## 9. Closing and Q&A — 1 min
CardioWatch AI demonstrates the integration of wearable data, transparent analytics, and FHIR exchange. Invite questions about data quality, validation, integration, and governance.

## Likely questions

**Why not deploy this model clinically?** It has only illustrative synthetic evaluation; it requires representative data, prospective validation, calibration, workflow testing, safety analysis, and regulatory review.

**What happens if data are missing or implausible?** The ingestion layer flags/rejects invalid range values and the model should abstain or degrade gracefully rather than infer from unsafe input.

**How is privacy protected?** The demo holds no real PHI. A production system uses consent, minimum necessary collection, encrypted storage/transit, RBAC, auditing, and governed retention.
