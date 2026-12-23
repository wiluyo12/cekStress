from __future__ import annotations

import logging
from contextlib import asynccontextmanager
from typing import Any

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from .config import load_recommendations, load_thresholds, settings
from .ml_engine import load_model_and_explainer, predict_stress
from .recommender import select_recommendations
from .schemas import PredictRequest, PredictResponse

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger("cekstres.api")

app_state: dict[str, Any] = {}


@asynccontextmanager
async def lifespan(_: FastAPI):
    model, explainer, is_dummy = load_model_and_explainer(settings.model_path)
    app_state["model"] = model
    app_state["explainer"] = explainer
    app_state["is_dummy_model"] = is_dummy
    app_state["thresholds"] = load_thresholds()
    app_state["recommendations"] = load_recommendations()
    yield
    app_state.clear()


app = FastAPI(
    title="CekStres ML API",
    description="API prediksi tingkat stres keuangan Generasi Z dengan XGBoost dan SHAP.",
    version="1.0.0",
    lifespan=lifespan,
)

origins = [o.strip() for o in settings.cors_origins.split(",") if o.strip()]
app.add_middleware(
    CORSMiddleware,
    allow_origins=origins or ["*"],
    allow_credentials=False,
    allow_methods=["GET", "POST", "OPTIONS"],
    allow_headers=["*"],
)


@app.get("/api/health")
def health_check() -> dict[str, Any]:
    return {
        "status": "ok",
        "model_loaded": "model" in app_state,
        "is_dummy_model": app_state.get("is_dummy_model", True),
    }


@app.post("/api/predict", response_model=PredictResponse)
def predict(payload: PredictRequest) -> PredictResponse:
    if "model" not in app_state:
        model, explainer, is_dummy = load_model_and_explainer(settings.model_path)
        app_state["model"] = model
        app_state["explainer"] = explainer
        app_state["is_dummy_model"] = is_dummy
        app_state["thresholds"] = load_thresholds()
        app_state["recommendations"] = load_recommendations()

    thresholds = app_state["thresholds"]
    rec_library = app_state["recommendations"]

    prediction = predict_stress(
        answers=payload.answers,
        model=app_state["model"],
        explainer=app_state["explainer"],
        thresholds=thresholds,
    )

    explanation, recommendations = select_recommendations(
        level=prediction["level"],
        shap_items=prediction["shap"],
        library=rec_library,
    )

    return PredictResponse(
        score=prediction["score"],
        level=prediction["level"],
        level_label=prediction["level_label"],
        base_value=prediction["base_value"],
        shap=prediction["shap"],
        factor_explanation=explanation,
        recommendations=recommendations,
        is_dummy_model=app_state["is_dummy_model"],
    )
