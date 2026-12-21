# 00 · Start Here: Plain-English MLOps Glossary (Zero Jargon!)

Every core **MLOps & Model Deployment** term explained simply with an everyday analogy.

| Term | Plain-English Meaning | Everyday Example |
|---|---|---|
| **MLOps** | DevOps for Machine Learning — automating testing, deploying, monitoring & retraining models. | Turning a home-cooked recipe (notebook) into a reliable restaurant kitchen! |
| **Experiment Tracking (MLflow)** | Automatic notebook log saving every run's parameters, metrics, code version & model file. | Never naming files `model_final_v3_REAL.pkl` again! |
| **Model Registry** | Central vault tracking model versions & lifecycle stages (`Staging → Production → Archived`). | Like Git tags/releases, but for trained ML models. |
| **Promotion Gate** | Automated rule blocking a new model from going live unless it beats the current champion. | "Ship only if `AUC >= Prod + 0.01` AND `p95 latency <= 80ms`!" |
| **CI / CD / CT** | **CI:** test code/data. **CD:** deploy API. **CT:** Continuous Training when fresh data or drift triggers. | Auto-retraining a fraud model every week when new scams appear. |
| **Batch vs Online Serving** | **Batch:** pre-score everyone nightly. **Online:** FastAPI returns a live score in milliseconds! | Nightly email recommendations (batch) vs instant credit-card fraud check (online). |
| **Canary vs Shadow Mode** | **Canary:** send 5–10% real users to new model. **Shadow:** run new model silently alongside old one (0 risk!). | Soft-opening a restaurant for 10% of guests before grand opening. |
| **Data Drift (PSI)** | Input data in production shifts away from what the model trained on. | Training a coat model on winter photos, then serving summer beach photos! |
| **Concept Drift** | Relationship between inputs & target changes over time. | Spam words evolve every month even if email lengths look identical. |
| **Feature Store** | Central hub storing reusable features for BOTH training (**Offline**) and live serving (**Online**). | Guarantees both training & production compute `avg_spend_7d` identically! |
| **Training–Serving Skew** | Bug where features are computed differently during training vs live prediction. | Training divided by `30` days, production accidentally divided by `7` days! |
