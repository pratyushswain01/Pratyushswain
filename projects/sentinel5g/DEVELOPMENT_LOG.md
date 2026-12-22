# Sentinel5G — Development Journal

**Project 02 · PratyushSwain.in**  
**Project status:** Planned / implementation in progress  
**Last updated:** 22 December 2026

This journal records the actual development process. A phase is marked complete only after its implementation and evidence have been checked. Planned work is not presented as completed work.

## Project objective

Build and evaluate a controlled research prototype for suspicious network-traffic detection across multiple simulated 5G-inspired clients/slices, then compare centralized and federated training and present measured results through a monitoring dashboard.

## End-to-end workflow

1. Research and dataset provenance review.
2. Dataset ingestion, schema validation and exploratory analysis.
3. Preprocessing, feature engineering and leakage-safe data splitting.
4. Baseline and supervised ML model training.
5. Model evaluation using per-class metrics and error analysis.
6. Simulated network-slice/client partitioning.
7. Federated client training and coordinator aggregation.
8. Centralized-versus-federated comparison.
9. Backend API, persistence and audit logging.
10. Dashboard integration and alert presentation.
11. Safe response-recommendation simulation.
12. Testing, reproducibility review, documentation and final demonstration.

## Phase tracker

| Phase | Work package | Status | Evidence required to close |
|---|---|---|---|
| 0 | Scope, repository and environment setup | Planned | Reproducible setup guide and clean environment check |
| 1 | Dataset research and validation | Planned | Source/license notes, schema report, checksums and EDA |
| 2 | Data engineering | Planned | Reproducible pipeline, split manifest and tests |
| 3 | ML detection engine | Planned | Saved model, model card, confusion matrix and measured metrics |
| 4 | Federated learning | Planned | Client/coordinator runs and comparison report |
| 5 | API and dashboard | Planned | Working endpoints, integrated UI and tests |
| 6 | Safe response demonstration | Planned | Mock action workflow and audit evidence |
| 7 | Final validation and release | Planned | Clean rebuild, test report, final report and demo |

## Initial technical direction

- **Data:** Python, pandas and NumPy.
- **Machine learning:** scikit-learn and XGBoost where justified.
- **Federated learning:** Flower simulation with FedAvg as the initial candidate.
- **Network environment:** simulated logical clients/slices first; Mininet or free5GC only if feasible and useful.
- **Backend:** FastAPI with validated REST endpoints.
- **Frontend:** React or Next.js.
- **Storage:** PostgreSQL for the integrated deployment; lightweight local storage may be used during early experiments.
- **Reproducibility:** pinned dependencies, recorded dataset versions, random seeds and experiment logs.

## Research and evaluation rules

- Verify dataset provenance, version, label definitions and license before use.
- Do not commit raw datasets, credentials, private captures or personal information.
- Split by source/time where appropriate and prevent train/test leakage.
- Fit preprocessing only on training data.
- Keep a separate untouched test set.
- Report precision, recall, macro/weighted F1, confusion matrix, false-positive rate, PR-AUC/ROC-AUC where appropriate, inference latency and communication overhead.
- Do not rely on accuracy alone for imbalanced data.
- Compare centralized and federated approaches using equivalent data splits.
- Report only measured results. Do not invent metrics or claim zero-day detection.

## Safety boundary

All experiments use authorized public/synthetic datasets and isolated lab traffic. Threat response remains recommendation-only or simulated unless explicitly authorized in a test environment. This is a research prototype, not production telecom protection.

## Development entries

### 22 December 2026 — Project process established
- Reviewed the Sentinel5G concept and proposed architecture.
- Confirmed the intended workflow: traffic ingestion → preprocessing → local training → federated aggregation → evaluation/inference → dashboard alerts.
- Established this journal as the source of truth for implementation progress.
- No model training, federated experiment, live 5G integration or performance result is claimed as completed in this entry.

## Update protocol

For every work session, add:
- Date and phase.
- What was implemented.
- Files/modules changed.
- Commands and tests run.
- Actual outputs or measured results.
- Issues and decisions.
- Next tasks.

Update the phase tracker only when the evidence required for that phase exists.
