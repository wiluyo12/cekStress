import math

from app.config import load_thresholds
from app.ml_engine import (
    classify_level,
    compute_feature_scores,
    load_model_and_explainer,
    predict_stress,
)


def test_compute_feature_scores():
    # LK=[1,2,3,4]->2.5, GF=[5,5,5,5]->5.0, PP=[1,1,1,1]->1.0, MK=[2,4,2,4]->3.0
    answers = [1, 2, 3, 4, 5, 5, 5, 5, 1, 1, 1, 1, 2, 4, 2, 4]
    scores = compute_feature_scores(answers)
    assert scores["LK"] == 2.5
    assert scores["GF"] == 5.0
    assert scores["PP"] == 1.0
    assert scores["MK"] == 3.0


def test_classify_level_from_thresholds():
    thresholds = load_thresholds()
    assert classify_level(1.5, thresholds)[0] == "rendah"
    assert classify_level(2.33, thresholds)[0] == "rendah"
    assert classify_level(2.34, thresholds)[0] == "sedang"
    assert classify_level(3.67, thresholds)[0] == "sedang"
    assert classify_level(3.68, thresholds)[0] == "tinggi"
    assert classify_level(4.9, thresholds)[0] == "tinggi"


def test_shap_sum_matches_score():
    thresholds = load_thresholds()
    model, explainer, is_dummy = load_model_and_explainer("non_existent_model.joblib")
    assert is_dummy is True

    answers = [2, 2, 2, 2, 4, 4, 4, 4, 5, 5, 5, 5, 1, 1, 1, 1]
    res = predict_stress(answers, model, explainer, thresholds)

    shap_sum = sum(item["value"] for item in res["shap"])
    reconstructed = res["base_value"] + shap_sum
    assert math.isclose(reconstructed, res["score"], abs_tol=0.02)
    assert 1.0 <= res["score"] <= 5.0
