from mlops_lab import (
    check_promotion_gate,
    compute_psi,
    detect_training_serving_skew,
    estimate_serving_latency_ms,
)


def test_compute_psi_stable_vs_drifted():
    stable = compute_psi([0.25, 0.25, 0.25, 0.25], [0.24, 0.26, 0.25, 0.25])
    drifted = compute_psi([0.50, 0.30, 0.15, 0.05], [0.10, 0.15, 0.30, 0.45])
    assert stable < 0.01
    assert drifted > 0.20


def test_check_promotion_gate_decisions():
    assert check_promotion_gate(0.85, 0.87, 45.0) == "PROMOTE"
    assert check_promotion_gate(0.85, 0.87, 120.0) == "REJECT_LATENCY"
    assert check_promotion_gate(0.85, 0.851, 45.0) == "REJECT_QUALITY"


def test_skew_and_latency_helpers():
    ok = detect_training_serving_skew(100.0, 102.0, 10.0, z_threshold=0.5)
    bad = detect_training_serving_skew(100.0, 118.0, 10.0, z_threshold=0.5)
    assert ok["skew_detected"] is False
    assert bad["skew_detected"] is True
    assert estimate_serving_latency_ms(6.0, 18.0, 8.0) == 32.0
