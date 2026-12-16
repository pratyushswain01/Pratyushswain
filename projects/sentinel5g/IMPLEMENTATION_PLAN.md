# Sentinel5G — Implementation Plan

## Phase 0 — Setup
- [ ] Create a dedicated private implementation repository for source code and restricted research notes.
- [ ] Keep this portfolio folder limited to approved public material.
- [ ] Add environment template and secret-safe ignore rules in the implementation repository.
- [ ] Define milestones and supervisor review dates.

## Phase 1 — Research and datasets
- [ ] Review research on 5G intrusion detection and federated learning.
- [ ] Verify official source, version and license for each dataset.
- [ ] Document schema, labels, imbalance and limitations.
- [ ] Download data locally; never commit raw datasets.
- [ ] Create checksums and exploratory data analysis.

## Phase 2 — Data engineering
- [ ] Define canonical flow schema.
- [ ] Validate types, malformed rows and missing values.
- [ ] Audit identifiers and leakage-prone features.
- [ ] Create deterministic train/validation/test splits.
- [ ] Fit transforms on training data only.
- [ ] Add preprocessing and leakage tests.

## Phase 3 — Machine learning
- [ ] Train majority-class and Logistic Regression baselines.
- [ ] Train Random Forest.
- [ ] Evaluate optional gradient boosting.
- [ ] Train Isolation Forest anomaly detector.
- [ ] Report precision, recall, macro-F1, PR-AUC, FPR and latency.
- [ ] Tune threshold on validation data only.
- [ ] Save model card, seed, parameters and measured results.

## Phase 4 — Federated learning
- [ ] Define simulated client partitions.
- [ ] Establish centralized benchmark.
- [ ] Implement local client training.
- [ ] Implement and document aggregation (e.g. FedAvg where model-compatible).
- [ ] Compare performance, convergence, runtime and communication.
- [ ] Document non-IID and privacy limitations.

## Phase 5 — API and dashboard
- [ ] Implement FastAPI health, model metadata, prediction, metrics and alerts.
- [ ] Validate requests and limit payload sizes.
- [ ] Add safe logs without raw sensitive payloads.
- [ ] Build dashboard with clear demo/simulation labels.
- [ ] Display model version, confusion matrix and experiment comparisons.
- [ ] Add API, UI and invalid-input tests.

## Phase 6 — Safe response demo
- [ ] Start with recommendations only.
- [ ] Add mock quarantine for synthetic test records.
- [ ] Require human confirmation for state-changing demonstrations.
- [ ] Audit action, timestamp, reason and model version.
- [ ] Never act on networks not owned or administered by the project team.

## Phase 7 — Review and release
- [ ] Run unit, integration and end-to-end tests.
- [ ] Scan dependencies and repository history for secrets.
- [ ] Rebuild from a clean clone.
- [ ] Capture genuine screenshots and measured results.
- [ ] Prepare final report and viva demonstration.
- [ ] Update public status only when evidence supports it.
