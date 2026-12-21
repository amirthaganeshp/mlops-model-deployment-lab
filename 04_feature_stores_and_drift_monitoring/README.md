# 04 · Feature Stores & Drift Monitoring (PSI)

## 1. Feature Store: Offline vs Online
| Layer | Backing Tech | Speed | Used By |
|---|---|---|---|
| **Offline Store** | BigQuery, Parquet / Iceberg, Snowflake | Seconds–Minutes | Model training with **point-in-time joins** (no leakage!) |
| **Online Store** | Redis, Bigtable, DynamoDB, Feast | **< 10 ms** | Real-time FastAPI inference endpoints |

- **Why you need it:** Eliminates **Training–Serving Skew** — both training and live API read the *exact same feature definition*!

## 2. Data Drift Monitoring (PSI — Population Stability Index)
Compares the **Expected** (training) bucket proportions `Eᵢ` vs **Actual** (production) proportions `Aᵢ`:

$$\text{PSI} = \sum_{i=1}^{B} (A_i - E_i) \cdot \ln\left(\frac{A_i}{E_i}\right)$$

| PSI Score | Meaning | Action |
|---|---|---|
| **`< 0.10`** | No significant shift | All good — keep serving |
| **`0.10 – 0.20`** | Moderate drift | Monitor closely, inspect feature skew |
| **`> 0.20`** | **Major drift!** | Alert team & trigger **retraining (CT)** |

*(Also monitor **prediction drift**, **delayed ground-truth accuracy**, and **missing/null rate spikes**!)*
