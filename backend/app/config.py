from __future__ import annotations

import json
import os
from pathlib import Path
from typing import Any

from pydantic_settings import BaseSettings

BASE_DIR = Path(__file__).resolve().parent.parent


class Settings(BaseSettings):
    model_path: str = os.getenv("MODEL_PATH", str(BASE_DIR / "models" / "xgboost_cekstres.joblib"))
    thresholds_path: str = os.getenv("THRESHOLDS_PATH", str(BASE_DIR / "config" / "thresholds.json"))
    recommendations_path: str = os.getenv("RECOMMENDATIONS_PATH", str(BASE_DIR / "config" / "recommendations.json"))
    cors_origins: str = os.getenv("CORS_ORIGINS", "*")


settings = Settings()


def load_thresholds(path: str | Path | None = None) -> dict[str, Any]:
    target = Path(path or settings.thresholds_path)
    with target.open("r", encoding="utf-8") as f:
        return json.load(f)


def load_recommendations(path: str | Path | None = None) -> dict[str, Any]:
    target = Path(path or settings.recommendations_path)
    with target.open("r", encoding="utf-8") as f:
        return json.load(f)
