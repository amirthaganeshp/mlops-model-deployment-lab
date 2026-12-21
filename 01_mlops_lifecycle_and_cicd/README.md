# 01 · MLOps Lifecycle, CI/CD/CT & Safe Rollouts

## 1. The Continuous MLOps Loop
```text
Code & Data ──► Experiment Tracking (MLflow) ──► Model Registry (v1, v2, v3)
     ▲                                                     │
     │                                             CI/CD Promotion Gate
     │                                         (Tests + AUC + Latency SLA)
     │                                                     ▼
Auto-Retrain (CT) ◄── Drift Monitor (PSI / Perf) ◄── FastAPI Serving (Canary / Shadow)
```

## 2. CI / CD / CT for Machine Learning
- **CI (Continuous Integration):** Unit-test preprocessing code, validate data schemas, check ruff/linting.
- **CD (Continuous Delivery):** Package model + FastAPI in Docker, deploy behind automated promotion gate.
- **CT (Continuous Training):** Automatically retrain when scheduled or when **Data Drift (`PSI > 0.2`)** fires!

## 3. Safe Deployment Strategies
| Strategy | How It Works | Risk |
|---|---|---|
| **Shadow Mode** | New model scores live traffic silently (user still sees old model) | **Lowest** — compare outputs safely with zero user impact |
| **Canary Rollout** | Route `5% → 25% → 100%` of traffic to new model, monitoring errors/latency | Low — instant rollback if metrics dip |
| **Blue–Green** | Keep old (`Blue`) and new (`Green`) running identically; flip router instantly | Fast rollback, requires 2× compute temporarily |
