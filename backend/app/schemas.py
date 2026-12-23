from __future__ import annotations

from typing import Annotated, Literal

from pydantic import BaseModel, Field, StrictInt

AnswerItem = Annotated[StrictInt, Field(ge=1, le=5)]


class PredictRequest(BaseModel):
    answers: list[AnswerItem] = Field(
        ...,
        min_length=16,
        max_length=16,
        description="16 jawaban skala Likert 1-5 (4 butir per faktor: LK, GF, PP, MK).",
    )


class ShapFactorItem(BaseModel):
    factor: Literal["LK", "GF", "PP", "MK"]
    label: str
    value: float
    raw_score: float


class RecommendationItem(BaseModel):
    title: str
    text: str


class PredictResponse(BaseModel):
    score: float
    level: Literal["rendah", "sedang", "tinggi"]
    level_label: str
    base_value: float
    shap: list[ShapFactorItem]
    factor_explanation: str
    recommendations: list[RecommendationItem]
    is_dummy_model: bool = False
