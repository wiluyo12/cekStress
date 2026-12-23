export type StressLevel = "rendah" | "sedang" | "tinggi";

export type FactorCode = "LK" | "GF" | "PP" | "MK";

export interface ShapFactor {
  factor: FactorCode;
  label: string;
  value: number;
  raw_score: number;
}

export interface Recommendation {
  title: string;
  text: string;
}

export interface PredictResponse {
  score: number;
  level: StressLevel;
  level_label: string;
  base_value: number;
  shap: ShapFactor[];
  factor_explanation: string;
  recommendations: Recommendation[];
  is_dummy_model: boolean;
}

export interface DemographicsData {
  birthYear?: string;
  gender?: string;
  activity?: string;
  monthlyIncome?: string;
}

export type ScreenId = "home" | "questionnaire" | "result" | "steps";
