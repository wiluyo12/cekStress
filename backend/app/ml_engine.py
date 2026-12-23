from __future__ import annotations

import logging
from pathlib import Path
from typing import Any

import joblib
import numpy as np
import shap
import xgboost as xgb

logger = logging.getLogger("cekstres.ml")

FACTOR_ORDER = ["LK", "GF", "PP", "MK"]

FACTOR_LABELS = {
    "LK": "Literasi keuangan",
    "GF": "Gaya hidup dan FoMO",
    "PP": "PayLater dan pinjol",
    "MK": "Manajemen keuangan",
}


def compute_feature_scores(answers: list[int]) -> dict[str, float]:
    """Hitung rata-rata tiap faktor (4 butir per faktor, tanpa reverse scoring)."""
    if len(answers) != 16:
        raise ValueError("Jawaban harus berjumlah tepat 16 butir.")
    return {
        "LK": float(np.mean(answers[0:4])),
        "GF": float(np.mean(answers[4:8])),
        "PP": float(np.mean(answers[8:12])),
        "MK": float(np.mean(answers[12:16])),
    }


def build_dummy_model() -> xgb.XGBRegressor:
    """Bangun model XGBoost dummy terkalibrasi untuk pengembangan lokal."""
    rng = np.random.default_rng(42)
    n_samples = 400
    X = rng.uniform(1.0, 5.0, size=(n_samples, 4))
    lk, gf, pp, mk = X[:, 0], X[:, 1], X[:, 2], X[:, 3]

    # Mencerminkan pola kontribusi skripsi: PP (0.36) > MK (0.21) > GF (0.11) > LK (0.09)
    # PP dan GF menaikkan stres; MK dan LK menurunkan stres.
    noise = rng.normal(0.0, 0.12, size=n_samples)
    y = 2.85 + 0.48 * (pp - 3.0) - 0.32 * (mk - 3.0) + 0.22 * (gf - 3.0) - 0.14 * (lk - 3.0) + noise
    y = np.clip(y, 1.0, 5.0)

    model = xgb.XGBRegressor(
        n_estimators=80,
        max_depth=3,
        learning_rate=0.08,
        subsample=0.9,
        random_state=42,
    )
    model.fit(X, y)
    return model


def load_model_and_explainer(model_path: str) -> tuple[Any, shap.TreeExplainer, bool]:
    """Muat model XGBoost dari file ekspor atau fallback ke dummy model."""
    path = Path(model_path)
    is_dummy = False

    if path.exists() and path.is_file():
        logger.info("Memuat model XGBoost dari %s", path)
        if path.suffix.lower() == ".json":
            model = xgb.XGBRegressor()
            model.load_model(str(path))
        else:
            model = joblib.load(path)
    else:
        logger.warning(
            "File model di '%s' tidak ditemukan. Menggunakan MODEL DUMMY untuk pengembangan.",
            path,
        )
        model = build_dummy_model()
        is_dummy = True

    explainer = shap.TreeExplainer(model)
    return model, explainer, is_dummy


def classify_level(score: float, thresholds: dict[str, Any]) -> tuple[str, str]:
    """Petakan skor ke kategori tingkat stres berdasarkan thresholds.json."""
    levels = thresholds["levels"]
    for idx, item in enumerate(levels):
        is_last = idx == len(levels) - 1
        if is_last or score <= float(item["max"]) + 0.005:
            return str(item["id"]), str(item["label"])
    last = levels[-1]
    return str(last["id"]), str(last["label"])


def predict_stress(
    answers: list[int],
    model: Any,
    explainer: shap.TreeExplainer,
    thresholds: dict[str, Any],
) -> dict[str, Any]:
    """Jalankan prediksi skor stres keuangan dan hitung kontribusi SHAP per faktor."""
    features = compute_feature_scores(answers)
    X = np.array([[features[f] for f in FACTOR_ORDER]], dtype=float)

    raw_score = float(model.predict(X)[0])
    scale_min = float(thresholds.get("scale", {}).get("min", 1.0))
    scale_max = float(thresholds.get("scale", {}).get("max", 5.0))
    score = float(np.clip(raw_score, scale_min, scale_max))

    base_value = float(np.asarray(explainer.expected_value).reshape(-1)[0])
    shap_values = np.asarray(explainer.shap_values(X)).reshape(-1)

    shap_items = []
    for idx, factor in enumerate(FACTOR_ORDER):
        shap_items.append(
            {
                "factor": factor,
                "label": FACTOR_LABELS[factor],
                "value": round(float(shap_values[idx]), 4),
                "raw_score": round(float(features[factor]), 4),
            }
        )

    shap_items.sort(key=lambda item: abs(item["value"]), reverse=True)
    level_id, level_label = classify_level(score, thresholds)

    return {
        "score": round(score, 4),
        "level": level_id,
        "level_label": level_label,
        "base_value": round(base_value, 4),
        "shap": shap_items,
    }
