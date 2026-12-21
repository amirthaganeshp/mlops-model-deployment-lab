# 02 · Experiment Tracking & Model Registry (MLflow)

## 1. What MLflow Logs Per Run
- **Parameters:** `learning_rate=0.05`, `max_depth=6`, `n_estimators=200`.
- **Metrics:** `val_auc=0.892`, `f1=0.78`, `p95_latency_ms=42`.
- **Artifacts:** Trained model binary, confusion matrix plot, feature scaler, `requirements.txt`.
- **Tags & Lineage:** Git commit SHA, dataset snapshot ID, author.

## 2. Model Registry Lifecycle
```text
Experiment Run ──► Register v3 ──► Staging (CI Gate Tests) ──► Production (Active Champion)
                                                                       │
                                                         Previous v2 ──┘ (Archived / 1-Click Rollback)
```

## 3. Minimal MLflow Pattern
```python
import mlflow

with mlflow.start_run(run_name="xgb_v3"):
    mlflow.log_params({"max_depth": 6, "lr": 0.05})
    mlflow.log_metric("val_auc", 0.892)
    mlflow.sklearn.log_model(model, "model", registered_model_name="churn_classifier")
```
