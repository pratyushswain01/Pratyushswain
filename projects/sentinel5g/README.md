# Sentinel5G
**Project 02 · Designed & documented by PratyushSwain.in**  
Website: https://pratyushswain.in · Contact: email@pratyushswain.in

**Status:** In Development — this folder describes the project plan and intended prototype, not completed experimental results.

## Abstract
Sentinel5G is a student-scale research prototype for ML-assisted suspicious network-flow detection in a simulated 5G-inspired environment. It will use public or synthetic traffic-flow records, compare supervised classification with anomaly detection, and evaluate centralized learning against a federated-learning experiment across simulated clients.

## Objectives
- Reproducible data ingestion and preprocessing.
- Leakage-aware training and evaluation.
- Baseline classifier and anomaly detector.
- Simulated federated-learning comparison.
- FastAPI inference and metrics service.
- Dashboard for alerts, model versions and experiment metrics.
- Safe response recommendations and mock actions only.

## Architecture
Data sources → validation/preprocessing → feature pipeline → ML models → federated experiment → FastAPI → dashboard → audit log.

## Free-first stack
Python, pandas, NumPy, scikit-learn, optional XGBoost/PyTorch, Flower, FastAPI, React/Next.js, SQLite and Docker. Start with public datasets and synthetic flows. Actual 5G core/radio emulation is optional advanced work.

## Candidate datasets
5G-NIDD, CIC-IDS2017 and UNSW-NB15. Verify each official source, version, feature definitions and license before use. Record provenance and checksum. Do not redistribute datasets unless their terms allow it.

## Evaluation
Report per-class precision/recall, macro-F1, PR-AUC where appropriate, false-positive rate, confusion matrix and inference latency. Fit transformations on training data only; tune thresholds on validation data; keep test data untouched. Never invent results.

## Files
- IMPLEMENTATION_PLAN.md — phased task checklist.
- SECURITY_PRIVACY.md — public/private boundary and safety requirements.
- DATA_EXPERIMENT_LOG.md — provenance and reproducibility template.

The prototype is not a carrier-grade security product, does not monitor subscribers, and does not claim live telecom integration. Response actions must remain simulated or human-approved in an authorized lab.
