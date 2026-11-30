# Model Card

## Intended use

CardioWatch AI is an educational demonstration of transparent short-term cardiovascular review prioritization from synthetic wearable observations. It is not intended for diagnosis, treatment, triage, emergency use, or deployment with real patients.

## Inputs and output

| Input | Purpose | Quality expectation |
| --- | --- | --- |
| Heart rate | Difference from an illustrative resting baseline | Plausible numeric range and timestamp |
| SpO2 | Difference from baseline oxygen saturation | Valid sensor placement and unit (%) |
| Daily steps | Contextual inactivity feature | Non-negative integer |
| Age and hypertension history | Illustrative contextual variables | Verified patient record in production |

The model computes a logistic score that is presented as a 0–100 review priority. The interface ranks the contributing factors so a reviewer can inspect why the score changed.

## Illustrative evaluation

Evaluation uses a held-out synthetic set of 500 observations: AUROC 0.84, sensitivity 0.78, specificity 0.76, and Brier score 0.14. These metrics demonstrate reporting practice only. They are not evidence of clinical validity, calibration, fairness, or patient benefit.

## Known limitations and safeguards

- Synthetic inputs cannot capture device artifact, comorbidity, medication, or real population variability.
- Optical wearable measurements may perform differently across devices, movement conditions, and patient groups.
- A clinician must evaluate symptoms, device quality, and context before any action.
- A production model requires governance, representative labels, external and temporal validation, subgroup analysis, calibration monitoring, drift monitoring, and an approved clinical workflow.
