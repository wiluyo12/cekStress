from __future__ import annotations

from typing import Any


def select_recommendations(
    level: str,
    shap_items: list[dict[str, Any]],
    library: dict[str, Any],
) -> tuple[str, list[dict[str, str]]]:
    """
    Mesin rekomendasi berbasis aturan (rule-based, tanpa LLM).
    - Tingkat 'rendah': tampilkan apresiasi & 1-2 tips menjaga kebiasaan.
    - Tingkat 'sedang' / 'tinggi': ambil 1-2 faktor SHAP positif terbesar, lalu
      ambil 3-4 langkah dari pustaka rekomendasi sesuai urutan faktor.
    """
    general_intro = str(library.get(f"{level}_stress_intro", "")).strip()

    if level == "rendah":
        intro = general_intro or str(library.get("low_stress_intro", ""))
        tips = library.get("low_stress_tips", [])[:2]
        return intro, [{"title": t["title"], "text": t["text"]} for t in tips]

    positive_factors = sorted(
        [item for item in shap_items if float(item["value"]) > 0],
        key=lambda item: float(item["value"]),
        reverse=True,
    )

    if not positive_factors:
        # Fallback jika tidak ada nilai SHAP positif: ambil faktor dengan nilai tertinggi
        positive_factors = sorted(
            shap_items,
            key=lambda item: float(item["value"]),
            reverse=True,
        )

    selected_factors = positive_factors[:2]
    factors_cfg = library.get("factors", {})

    primary_code = selected_factors[0]["factor"]
    primary_cfg = factors_cfg.get(primary_code, {})
    explanation = str(
        primary_cfg.get(
            "explanation",
            "Beberapa faktor kebiasaan keuangan saat ini mendorong kenaikan perkiraan stresmu.",
        )
    )

    steps: list[dict[str, str]] = []
    if len(selected_factors) == 1:
        for step in primary_cfg.get("steps", [])[:4]:
            steps.append({"title": step["title"], "text": step["text"]})
    else:
        secondary_code = selected_factors[1]["factor"]
        secondary_cfg = factors_cfg.get(secondary_code, {})
        # Ambil 2 langkah dari faktor pendorong utama + 2 langkah dari faktor kedua
        for step in primary_cfg.get("steps", [])[:2]:
            steps.append({"title": step["title"], "text": step["text"]})
        for step in secondary_cfg.get("steps", [])[:2]:
            steps.append({"title": step["title"], "text": step["text"]})

    if general_intro:
        explanation = f"{general_intro} {explanation}"

    return explanation, steps[:4]
