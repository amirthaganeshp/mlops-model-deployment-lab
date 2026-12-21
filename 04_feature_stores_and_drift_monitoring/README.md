# 04 · Feature Stores & Model Drift Monitoring (Complete Visual Guide)

## 1. Feature Store: Offline vs Online
| Layer | Backing Tech | Speed | Used By |
|---|---|---|---|
| **Offline Store** | BigQuery, Parquet / Iceberg, Snowflake | Seconds–Minutes | Model training with **point-in-time joins** (no leakage!) |
| **Online Store** | Redis, Bigtable, DynamoDB, Feast | **< 10 ms** | Real-time FastAPI inference endpoints |

- **Training–Serving Skew vs Drift:** Skew is a **mismatch at launch** (different code/data paths between training and serving). **Drift** measures changes **over time in production**.

## 2. Primary Types of Drift (By *What* Changes)
| Drift Type | Mathematical Shift | What It Means | Example |
|---|---|---|---|
| **Data Drift (Covariate Shift)** | `P(X)` changes, `P(Y\|X)` same | Input distribution shifts; underlying rules stay valid | App trained on young users suddenly gains older users |
| **Concept Drift** | `P(Y\|X)` changes | Relationship between inputs & target shifts | Buying behavior shifts drastically in an economic shock |
| **Label Drift (Prior Shift)** | `P(Y)` changes, `P(X\|Y)` same | Baseline rate of the target variable shifts | Sudden surge in fraud rate vs training data |
| **Prediction Drift** | `P(Ŷ)` changes | Model's own output distribution shifts (early proxy!) | Credit model starts approving 40% fewer loans |
| **Upstream Data Drift** | Pipeline / Schema shift | Engineering bug corrupts incoming data | Pipeline switches `°F → °C` or API logs nulls |

## 3. Temporal Patterns of Drift (By *How Fast* It Evolves)
1. **Sudden (Abrupt):** Sharp step change from a major event or bug.
2. **Gradual:** Smooth transition where a new distribution replaces the old over time.
3. **Incremental:** Tiny continuous steps compounding into major error (e.g., sensor wear).
4. **Recurring (Seasonal):** Predictable cyclical shifts (holidays, winter demand, Olympics).

## 4. Detection Methods & PSI Thresholds
- **Statistical Distance:** **PSI** (buckets), **Kolmogorov–Smirnov (KS)** (numerical), **Chi-Squared** (categorical).
- **Performance Monitoring:** Track precision, recall, F1, or RMSE against delayed ground-truth labels.

$$\text{PSI} = \sum_{i=1}^{B} (A_i - E_i) \cdot \ln\left(\frac{A_i}{E_i}\right)$$

| PSI Score | Meaning | Action |
|---|---|---|
| **`< 0.10`** | No significant shift | Keep serving |
| **`0.10 – 0.20`** | Moderate drift | Monitor closely, inspect feature skew |
| **`> 0.20`** | **Major drift!** | Alert & trigger **Continuous Training (CT)** |
