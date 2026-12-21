# MLOps & Model Deployment Visual Lab

Interactive, beginner-friendly visual lab bridging **Jupyter notebooks → reliable production ML systems**.

- **Live Visual Lab:** https://amirthaganeshp.github.io/mlops-model-deployment-lab/

## The Three Pillars of MLOps (vs Traditional DevOps)
- **DevOps** tracks **Code**. **MLOps** synchronizes **Code + Data + Model Artifacts** together:
  - **Code:** Training scripts, feature transformations, model architecture definitions.
  - **Data:** Raw datasets, validation schemas, feature definitions.
  - **Model Artifacts:** Serialized weights (`ONNX`, `SavedModel`, `safetensors`), hyperparameters & environment dependencies.

## Modules

| Folder | What You Learn |
|---|---|
| [`00_start_here_plain_english_glossary/`](00_start_here_plain_english_glossary/README.md) | **Start Here!** Zero-jargon glossary of MLOps terms with everyday analogies |
| [`01_mlops_lifecycle_and_cicd/`](01_mlops_lifecycle_and_cicd/README.md) | CI/CD/CT for ML, Promotion Gates, Canary vs Shadow vs Blue-Green |
| [`02_experiment_tracking_and_registry/`](02_experiment_tracking_and_registry/README.md) | MLflow tracking (params, metrics, artifacts), Model Registry & Rollback |
| [`03_model_serving_fastapi_and_docker/`](03_model_serving_fastapi_and_docker/README.md) | Batch vs Online serving, FastAPI + Pydantic endpoint & Docker packaging |
| [`04_feature_stores_and_drift_monitoring/`](04_feature_stores_and_drift_monitoring/README.md) | Online vs Offline Feature Stores, Training-Serving Skew & PSI Drift Monitoring |
| [`src/mlops_lab/core.py`](src/mlops_lab/core.py) | Pure-Python PSI drift, promotion gate, skew & latency helpers |
| [`tests/test_mlops_lab.py`](tests/test_mlops_lab.py) | Unit tests verifying every helper |

## Quickstart

```bash
uv sync --dev
uv run ruff check .
uv run pytest -v
```
