# Architecture and Code Walkthrough

```text
Synthetic wearable event
  └─ timestamp, heart rate, SpO2, steps, device ID
      └─ range/quality handling and baseline comparison
          └─ feature engineering
              └─ explainable logistic review-priority score
                  ├─ dashboard and local acknowledgement
                  └─ HL7 FHIR R4 transaction Bundle
```

## Code map

| File | Role | What to explain in class |
| --- | --- | --- |
| `server.js` | Minimal static Node server | Reproducible, dependency-free local launch |
| `public/index.html` | Accessible dashboard layout | Metrics, alert, model-card summary, FHIR preview |
| `public/app.js` | Ingestion simulation, scoring, UI, FHIR export | The end-to-end integration point |
| `public/styles.css` | Responsive visual design | Information hierarchy and readable status labels |
| `test/contract.test.js` | Regression checks | Prevent accidental removal of FHIR codes or demo scenario |

## Production boundary

The in-browser simulator is intentionally substituted for a production ingestion gateway. A production architecture would add authenticated device APIs, schema validation, durable storage, role-based access control, consent/retention management, audit logs, observability, and a governed FHIR server integration.
