import { useState } from "react";
import { HomeScreen } from "./components/HomeScreen";
import { LayoutShell } from "./components/LayoutShell";
import { QuestionnaireScreen } from "./components/QuestionnaireScreen";
import { ResultScreen } from "./components/ResultScreen";
import { StepsScreen } from "./components/StepsScreen";
import { QUESTIONS } from "./config/questionnaire";
import { predictFinancialStress } from "./lib/api";
import { saveAnonymousScreening } from "./lib/supabase";
import type { DemographicsData, PredictResponse, ScreenId } from "./types";

const INITIAL_ANSWERS: (number | null)[] = Array(QUESTIONS.length).fill(null);

export function App() {
  const [screen, setScreen] = useState<ScreenId>("home");
  const [consent, setConsent] = useState<boolean>(false);
  const [answers, setAnswers] = useState<(number | null)[]>(INITIAL_ANSWERS);
  const [demographics, setDemographics] = useState<DemographicsData>({});
  const [result, setResult] = useState<PredictResponse | null>(null);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleSelectAnswer = (questionIndex: number, value: number) => {
    setAnswers((prev) => {
      const next = [...prev];
      next[questionIndex] = value;
      return next;
    });
  };

  const handleSubmit = async () => {
    if (answers.some((a) => a === null)) {
      setErrorMessage("Mohon lengkapi seluruh 16 pertanyaan terlebih dahulu.");
      return;
    }

    const numericAnswers = answers as number[];
    setIsSubmitting(true);
    setErrorMessage(null);

    try {
      const prediction = await predictFinancialStress(numericAnswers);
      setResult(prediction);
      setScreen("result");

      // Simpan anonim ke Supabase hanya jika pengguna menyetujui dan env tersedia
      void saveAnonymousScreening({
        consent,
        answers: numericAnswers,
        prediction,
        demographics,
      });
    } catch (err) {
      setErrorMessage(
        err instanceof Error
          ? err.message
          : "Terjadi kendala saat menghitung hasil. Coba lagi sebentar."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleRestart = () => {
    setAnswers(INITIAL_ANSWERS);
    setDemographics({});
    setResult(null);
    setErrorMessage(null);
    setScreen("home");
  };

  return (
    <LayoutShell variant={screen === "home" ? "landing" : "focused"}>
      {screen === "home" && (
        <HomeScreen
          consent={consent}
          onConsentChange={setConsent}
          onStart={() => setScreen("questionnaire")}
        />
      )}

      {screen === "questionnaire" && (
        <QuestionnaireScreen
          answers={answers}
          demographics={demographics}
          isSubmitting={isSubmitting}
          errorMessage={errorMessage}
          onSelectAnswer={handleSelectAnswer}
          onUpdateDemographics={setDemographics}
          onBackToHome={() => setScreen("home")}
          onSubmit={handleSubmit}
        />
      )}

      {screen === "result" && result && (
        <ResultScreen
          result={result}
          onGoToSteps={() => setScreen("steps")}
        />
      )}

      {screen === "steps" && result && (
        <StepsScreen
          result={result}
          onRestart={handleRestart}
          onBackToResult={() => setScreen("result")}
        />
      )}
    </LayoutShell>
  );
}

export default App;
