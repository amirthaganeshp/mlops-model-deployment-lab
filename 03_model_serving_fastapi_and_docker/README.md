# 03 · Model Serving: FastAPI, Pydantic & Docker

## 1. Model Deployment Patterns
| Pattern | How It Works | Best For | Common Tools |
|---|---|---|---|
| **Real-Time (Online)** | REST or gRPC API endpoint for immediate predictions | Fraud detection, recs, interactive apps | `FastAPI`, `Triton`, `TorchServe`, `TF Serving` |
| **Batch (Offline)** | Scheduled inference on large datasets → DB/warehouse | Churn scoring, demand forecasting, nightly reports | `Spark`, `BigQuery ML`, `AWS Batch`, `Airflow` |
| **Streaming** | Continuous event streams in near real time | IoT telemetry, clickstreams, dynamic pricing | `Kafka`, `Flink`, `Google Cloud Dataflow` |
| **Edge Deployment** | Lightweight models directly on local hardware | Mobile apps, autonomous vehicles, sensors | `TFLite`, `Core ML`, `ONNX Runtime` |

## 2. Essential Deployment Concepts
- **Model Serialization:** Portable weight formats (`ONNX`, `SavedModel`, `safetensors`).
- **Inference Optimization:** **Quantization** (`FP32 → INT8`, ~4× smaller & faster) and **Pruning** (removing redundant parameters).
- **Stateless Serving & Autoscaling:** Docker containers behind a load balancer scaling replicas automatically with traffic.

## 3. Minimal FastAPI Prediction Service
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
