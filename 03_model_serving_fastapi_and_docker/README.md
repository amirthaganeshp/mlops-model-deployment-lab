# 03 · Model Serving: FastAPI, Pydantic & Docker

## 1. Batch vs Online Serving
- **Batch Serving:** Run nightly in BigQuery/Spark/Airflow and write scores to a table (`churn_scores`). Cheap & simple when instant scoring isn't needed.
- **Online (Real-Time) Serving:** Expose a lightweight **FastAPI** HTTP endpoint inside **Docker** (deployed on Cloud Run, GKE, or Kubernetes) answering predictions in `< 50 ms`.

## 2. Minimal FastAPI Prediction Service
```python
from fastapi import FastAPI
from pydantic import BaseModel, Field

app = FastAPI(title="Churn Scoring API")

class PredictRequest(BaseModel):
    tenure_months: int = Field(ge=0)
    monthly_spend: float = Field(ge=0.0)

@app.post("/predict")
def predict(req: PredictRequest):
    score = min(0.99, max(0.01, 0.7 - 0.01 * req.tenure_months))
    return {"churn_prob": round(score, 3), "model_version": "v3"}
```
*(Always pin exact dependency versions in Docker, expose `/healthz` for Kubernetes probes, and load the model **once at startup** — never inside `/predict`!)*
