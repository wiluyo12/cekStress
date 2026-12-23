# CekStres

Web app skrining dan edukasi stres keuangan Generasi Z (17–29 tahun) berbasis model **XGBoost Regressor** dan **Explainable AI (`shap.TreeExplainer`)**, dengan rekomendasi *rule-based*.

> **Catatan:** CekStres adalah alat skrining dan edukasi, **bukan** alat diagnosis medis atau psikologis.

## Arsitektur

- **Frontend**: React + TypeScript + Vite + Tailwind CSS (`frontend/`) — responsif untuk ponsel dan desktop.
- **Backend ML**: FastAPI Python (`backend/`) — memuat model XGBoost dan `shap.TreeExplainer` sekali saat startup (`POST /api/predict`).
- **Database (Opsional)**: Supabase PostgreSQL (`supabase/schema.sql`) — menyimpan jawaban anonim, skor, SHAP, dan demografi opsional **hanya jika pengguna mencentang persetujuan**. Peneliti dapat melihat dan mengekspor data CSV langsung melalui Supabase Dashboard.

## Cara Menjalankan Secara Lokal

### 1. Backend (FastAPI)

```powershell
cd backend
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```

Jika file model belum ada di `MODEL_PATH`, backend otomatis memakai **model dummy terkalibrasi** dan menandainya di log serta respons API (`"is_dummy_model": true`).

### 2. Frontend (React + Tailwind)

```powershell
cd frontend
npm install
npm run dev
```

Buka `http://localhost:5173`.

### 3. Mengaktifkan Supabase (Opsional)

1. Buat proyek di [Supabase](https://supabase.com).
2. Buka **SQL Editor** dan jalankan isi file `supabase/schema.sql`.
3. Salin `.env.example` menjadi `frontend/.env` dan isi `VITE_SUPABASE_URL` serta `VITE_SUPABASE_ANON_KEY`.

### 4. Menjalankan dengan Docker

```powershell
docker compose up --build
```

## Cara Mengganti File Model Skripsi

1. Ekspor model XGBoost Regressor dari notebook skripsi dalam format `.joblib` atau `.json` (urutan fitur wajib: `["LK", "GF", "PP", "MK"]`).
2. Letakkan file model di `backend/models/xgboost_cekstres.joblib` (atau sesuaikan environment variable `MODEL_PATH`).
3. Restart backend FastAPI.

## Cara Mengubah Ambang Kategori & Pustaka Rekomendasi

Tanpa mengubah kode Python/React:
- **Ambang kategori (`Rendah`, `Sedang`, `Tinggi`)**: edit `backend/config/thresholds.json`.
- **Pustaka langkah rekomendasi**: edit `backend/config/recommendations.json`.

## Menjalankan Unit Test

```powershell
cd backend
pytest tests -v
```
