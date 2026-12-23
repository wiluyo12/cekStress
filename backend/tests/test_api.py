from fastapi.testclient import TestClient

from app.main import app

client = TestClient(app)


def test_health_endpoint():
    with TestClient(app) as c:
        resp = c.get("/api/health")
        assert resp.status_code == 200
        data = resp.json()
        assert data["status"] == "ok"
        assert data["model_loaded"] is True


def test_predict_valid_payload():
    with TestClient(app) as c:
        payload = {"answers": [3] * 16}
        resp = c.post("/api/predict", json=payload)
        assert resp.status_code == 200
        data = resp.json()
        assert 1.0 <= data["score"] <= 5.0
        assert data["level"] in {"rendah", "sedang", "tinggi"}
        assert len(data["shap"]) == 4
        assert len(data["recommendations"]) >= 1


def test_predict_rejects_invalid_length_and_range():
    with TestClient(app) as c:
        # Kurang dari 16
        resp_short = c.post("/api/predict", json={"answers": [3] * 15})
        assert resp_short.status_code == 422

        # Nilai di luar 1-5
        resp_out_of_range = c.post("/api/predict", json={"answers": [6] + [3] * 15})
        assert resp_out_of_range.status_code == 422

        # Tipe boolean harus ditolak
        resp_bool = c.post("/api/predict", json={"answers": [True] + [3] * 15})
        assert resp_bool.status_code == 422
