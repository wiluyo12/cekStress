import { createClient } from "@supabase/supabase-js";
import type { DemographicsData, PredictResponse } from "../types";

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;

export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey);

const supabase =
  supabaseUrl && supabaseAnonKey
    ? createClient(supabaseUrl, supabaseAnonKey, {
        auth: { persistSession: false },
      })
    : null;

/**
 * Menyimpan hasil skrining secara anonim ke Supabase hanya jika pengguna menyetujui.
 * Tidak menyimpan nama, email, ataupun IP.
 */
export async function saveAnonymousScreening(params: {
  consent: boolean;
  answers: number[];
  prediction: PredictResponse;
  demographics?: DemographicsData;
}): Promise<{ saved: boolean; reason?: string }> {
  if (!params.consent) {
    return { saved: false, reason: "no_consent" };
  }
  if (!supabase) {
    return { saved: false, reason: "supabase_not_configured" };
  }

  const featureScores = params.prediction.shap.reduce<Record<string, number>>(
    (acc, item) => {
      acc[item.factor] = item.raw_score;
      return acc;
    },
    {}
  );

  const cleanDemographics =
    params.demographics &&
    Object.values(params.demographics).some((v) => Boolean(v))
      ? params.demographics
      : null;

  const { error } = await supabase.from("anonymous_screenings").insert({
    consent_research: true,
    answers: params.answers,
    feature_scores: featureScores,
    predicted_score: params.prediction.score,
    stress_level: params.prediction.level,
    base_value: params.prediction.base_value,
    shap_values: params.prediction.shap,
    demographics: cleanDemographics,
    is_dummy_model: params.prediction.is_dummy_model,
  });

  if (error) {
    console.warn("Gagal menyimpan ke Supabase:", error.message);
    return { saved: false, reason: error.message };
  }

  return { saved: true };
}
