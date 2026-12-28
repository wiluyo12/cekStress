import type { PredictResponse } from "../types";

const API_BASE_URL = (
  import.meta.env.VITE_API_URL || import.meta.env.VITE_API_BASE_URL || ""
).replace(/\/+$/, "");

export async function predictFinancialStress(
  answers: number[]
): Promise<PredictResponse> {
  const endpoint = `${API_BASE_URL}/api/predict`;

  let response: Response;
  try {
    response = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ answers }),
    });
  } catch {
    throw new Error(
      "Tidak dapat terhubung ke server prediksi. Pastikan backend FastAPI sudah dijalankan di port 8000."
    );
  }

  if (!response.ok) {
    const errorText = await response.text().catch(() => "");
    throw new Error(
      errorText || `Gagal memproses prediksi (status ${response.status}).`
    );
  }

  return response.json() as Promise<PredictResponse>;
}
