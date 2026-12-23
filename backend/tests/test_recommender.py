from app.config import load_recommendations
from app.recommender import select_recommendations


def test_low_stress_returns_tips():
    lib = load_recommendations()
    shap_items = [
        {"factor": "PP", "label": "PayLater dan pinjol", "value": -0.4, "raw_score": 1.0},
        {"factor": "MK", "label": "Manajemen keuangan", "value": -0.2, "raw_score": 4.5},
    ]
    intro, recs = select_recommendations("rendah", shap_items, lib)
    assert "terjaga" in intro.lower()
    assert 1 <= len(recs) <= 2


def test_high_stress_selects_top_positive_factors():
    lib = load_recommendations()
    shap_items = [
        {"factor": "PP", "label": "PayLater dan pinjol", "value": 0.55, "raw_score": 4.5},
        {"factor": "GF", "label": "Gaya hidup dan FoMO", "value": 0.25, "raw_score": 4.0},
        {"factor": "MK", "label": "Manajemen keuangan", "value": -0.1, "raw_score": 3.0},
        {"factor": "LK", "label": "Literasi keuangan", "value": -0.05, "raw_score": 3.5},
    ]
    explanation, recs = select_recommendations("tinggi", shap_items, lib)
    assert "paylater" in explanation.lower()
    assert 3 <= len(recs) <= 4
    titles = [r["title"] for r in recs]
    assert "Catat semua cicilan aktif" in titles
    assert "Terapkan aturan tunda 24 jam" in titles
