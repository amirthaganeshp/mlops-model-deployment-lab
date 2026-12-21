"""Core pure-Python MLOps utilities."""

from __future__ import annotations

import math


def compute_psi(expected_probs: list[float], actual_probs: list[float], eps: float = 1e-6) -> float:
    """Compute Population Stability Index (PSI) between training and production buckets."""
    if len(expected_probs) != len(actual_probs) or not expected_probs:
        raise ValueError("expected_probs and actual_probs must be non-empty and equal length")
    psi = 0.0
    for e_raw, a_raw in zip(expected_probs, actual_probs):
        e = max(e_raw, eps)
        a = max(a_raw, eps)
        psi += (a - e) * math.log(a / e)
    return psi


def check_promotion_gate(
    prod_auc: float,
    challenger_auc: float,
    challenger_latency_ms: float,
    min_auc_gain: float = 0.005,
    max_latency_ms: float = 80.0,
) -> str:
    """Return PROMOTE or REJECT based on quality & latency SLA gates."""
    if challenger_latency_ms > max_latency_ms:
        return "REJECT_LATENCY"
    if challenger_auc < prod_auc + min_auc_gain:
        return "REJECT_QUALITY"
    return "PROMOTE"


def detect_training_serving_skew(
    train_mean: float,
    serving_mean: float,
    train_std: float,
    z_threshold: float = 0.5,
) -> dict[str, float | bool]:
    """Flag training-serving skew when live feature mean deviates beyond z_threshold * std."""
    if train_std <= 0.0:
        raise ValueError("train_std must be positive")
    z_shift = abs(serving_mean - train_mean) / train_std
    return {"z_shift": z_shift, "skew_detected": z_shift > z_threshold}


def estimate_serving_latency_ms(
    feature_fetch_ms: float,
    inference_ms: float,
    network_ms: float = 8.0,
) -> float:
    """Estimate end-to-end online prediction latency in milliseconds."""
    if min(feature_fetch_ms, inference_ms, network_ms) < 0.0:
        raise ValueError("Latency components must be non-negative")
    return feature_fetch_ms + inference_ms + network_ms
