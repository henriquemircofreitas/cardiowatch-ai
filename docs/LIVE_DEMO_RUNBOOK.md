# Live Demo Runbook

This guide turns the application into a reliable 4–5 minute live demonstration. All displayed data are synthetic. Say that clearly before starting.

## Before class

1. Run `npm start` from the repository root.
2. Open `http://localhost:3000` and confirm the dashboard loads.
3. Keep this runbook and the presentation open in separate tabs.
4. Use the **Trigger high-priority scenario** button during the demo. Do not depend on random values to generate an alert.

## Suggested live sequence

1. **Start with the safety boundary (20 seconds).** “This is an educational prototype. It does not diagnose disease or make treatment decisions.”
2. **Show ingestion (30 seconds).** Start the live stream. Point out heart rate, SpO2, activity, timestamp, device ID, and the valid-data indicator.
3. **Show the IoT pipeline (35 seconds).** Explain: wearable event → quality gate → normalized feature window → score → dashboard/FHIR exchange.
4. **Show a predictable alert (60 seconds).** Select **Trigger high-priority scenario**. Read the factor list: heart-rate deviation, lower SpO2, activity, and hypertension history. State that this is a request for clinician review, not an autonomous diagnosis.
5. **Show human oversight (20 seconds).** Select **Acknowledge review**. Explain that the demo keeps this acknowledgement locally; production would create an authenticated, auditable event.
6. **Show FHIR interoperability (60 seconds).** Scroll to the FHIR preview, then select **Export FHIR bundle**. Identify `Patient`, `Device`, `Observation`, and `RiskAssessment`; point out LOINC `8867-4` (heart rate) and `59408-5` (oxygen saturation).
7. **Show the code (60 seconds).** Open `public/app.js`. Walk through `simulate`, `highPriorityScenario`, `risk`, `render`, and `fhirBundle` in that order.

## Failure recovery

- If the stream is paused, select **Start live stream**.
- If the risk is low, select **Trigger high-priority scenario**.
- If the browser is unavailable, show the FHIR JSON example in `docs/fhir-example.json` and continue with the architecture slide.
- Never describe a risk score as a diagnosis, emergency instruction, or validated clinical prediction.
