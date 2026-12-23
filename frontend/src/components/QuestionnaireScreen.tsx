import { useState } from "react";
import { DEMOGRAPHICS_OPTIONS, QUESTIONS, SECTIONS } from "../config/questionnaire";
import type { DemographicsData } from "../types";

interface QuestionnaireScreenProps {
  answers: (number | null)[];
  demographics: DemographicsData;
  isSubmitting: boolean;
  errorMessage: string | null;
  onSelectAnswer: (questionIndex: number, value: number) => void;
  onUpdateDemographics: (next: DemographicsData) => void;
  onBackToHome: () => void;
  onSubmit: () => void;
}

export function QuestionnaireScreen({
  answers,
  demographics,
  isSubmitting,
  errorMessage,
  onSelectAnswer,
  onUpdateDemographics,
  onBackToHome,
  onSubmit,
}: QuestionnaireScreenProps) {
  // 0..15 = pertanyaan 1..16; 16 = demografi opsional
  const [step, setStep] = useState<number>(0);

  const isDemographicsStep = step === QUESTIONS.length;
  const currentQuestion = !isDemographicsStep ? QUESTIONS[step] : null;
  const currentAnswer = !isDemographicsStep ? answers[step] : null;

  const currentSectionIndex = isDemographicsStep
    ? 4
    : currentQuestion!.sectionIndex;

  const handleBack = () => {
    if (step === 0) {
      onBackToHome();
    } else {
      setStep((prev) => prev - 1);
    }
  };

  const handleNext = () => {
    if (step < QUESTIONS.length) {
      setStep((prev) => prev + 1);
    }
  };

  return (
    <section
      aria-label="Kuesioner CekStres"
      className="flex-1 flex flex-col justify-between gap-6"
    >
      <div className="space-y-6">
        {/* Header navigasi & indikator bagian */}
        <div className="flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={handleBack}
            disabled={isSubmitting}
            aria-label="Kembali ke langkah sebelumnya"
            className="btn-press inline-flex items-center gap-1.5 min-h-[44px] min-w-[44px] px-2 -ml-2 text-sm font-medium text-[#111827] rounded-[12px] hover:bg-black/5 focus:outline-none focus:ring-2 focus:ring-[#0F766E]"
          >
            <svg
              aria-hidden="true"
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M15 18l-6-6 6-6" />
            </svg>
            <span>Kembali</span>
          </button>

          <span className="text-xs font-medium text-[#5B6472]">
            {isDemographicsStep
              ? "Tambahan (Opsional)"
              : `Bagian ${currentSectionIndex} dari 4`}
          </span>
        </div>

        {/* Progress bar 4 segmen */}
        <div
          className="grid grid-cols-4 gap-2"
          role="progressbar"
          aria-valuemin={1}
          aria-valuemax={16}
          aria-valuenow={isDemographicsStep ? 16 : step + 1}
          aria-label="Progres pengisian kuesioner"
        >
          {SECTIONS.map((sec) => {
            const sectionStart = (sec.index - 1) * 4;
            const answeredInSection = answers
              .slice(sectionStart, sectionStart + 4)
              .filter((v) => v !== null).length;
            const fillPercent = isDemographicsStep
              ? 100
              : Math.min(100, (answeredInSection / 4) * 100);

            return (
              <div
                key={sec.index}
                className="h-1.5 w-full rounded-full bg-[#E5E7EB] overflow-hidden"
              >
                <div
                  className="h-full teal-gradient-bg transition-all duration-300 ease-out"
                  style={{ width: `${fillPercent}%` }}
                />
              </div>
            );
          })}
        </div>

        {!isDemographicsStep && currentQuestion ? (
          <div key={currentQuestion.id} className="space-y-6">
            <div
              className="animate-stagger space-y-2"
              style={{ animationDelay: "0ms" }}
            >
              <p className="text-sm font-semibold text-[#0F766E]">
                {currentQuestion.sectionTitle}
              </p>
              <p className="text-xs font-medium text-[#5B6472]">
                Pertanyaan {currentQuestion.id} dari 16
              </p>
            </div>

            <h2
              className="animate-stagger text-xl sm:text-2xl font-semibold leading-snug text-[#111827]"
              style={{ animationDelay: "80ms" }}
            >
              {currentQuestion.text}
            </h2>

            <div
              className="animate-stagger space-y-3 pt-2"
              style={{ animationDelay: "160ms" }}
            >
              <p className="text-sm font-medium text-[#5B6472]">
                Seberapa setuju kamu?
              </p>

              <div
                className="grid grid-cols-5 gap-2.5"
                role="group"
                aria-label="Skala persetujuan 1 sampai 5"
              >
                {[1, 2, 3, 4, 5].map((num) => {
                  const selected = currentAnswer === num;
                  return (
                    <button
                      key={num}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => onSelectAnswer(step, num)}
                      className={`btn-press h-14 min-h-[44px] rounded-[12px] text-lg font-semibold border transition-all focus:outline-none focus:ring-2 focus:ring-[#0F766E] focus:ring-offset-2 ${
                        selected
                          ? "teal-gradient-bg text-white border-transparent animate-pop"
                          : "bg-white text-[#111827] border-[#8A94A3] hover:border-[#0F766E]"
                      }`}
                    >
                      {num}
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center justify-between text-xs text-[#5B6472]">
                <span>Sangat tidak setuju</span>
                <span>Sangat setuju</span>
              </div>

              <p className="pt-2 text-xs text-[#5B6472]">
                Tidak ada jawaban benar atau salah.
              </p>
            </div>
          </div>
        ) : (
          /* Langkah Demografi Opsional sebelum hasil */
          <div className="animate-stagger space-y-5">
            <div className="space-y-1.5">
              <h2 className="text-xl sm:text-2xl font-bold text-[#111827]">
                Sedikit info tambahan (opsional)
              </h2>
              <p className="text-sm leading-relaxed text-[#5B6472]">
                Membantu penelitian memetakan konteks responden. Data ini anonim,
                tidak masuk ke perhitungan skor, dan boleh kamu lewati.
              </p>
            </div>

            <div className="space-y-4">
              <div>
                <label
                  htmlFor="demo-birth"
                  className="block text-sm font-medium text-[#111827] mb-1.5"
                >
                  Tahun lahir
                </label>
                <select
                  id="demo-birth"
                  value={demographics.birthYear || ""}
                  onChange={(e) =>
                    onUpdateDemographics({
                      ...demographics,
                      birthYear: e.target.value || undefined,
                    })
                  }
                  className="w-full h-12 rounded-[12px] border border-[#8A94A3] bg-white px-3 text-sm text-[#111827] focus:outline-none focus:ring-2 focus:ring-[#0F766E]"
                >
                  <option value="">Pilih rentang tahun lahir</option>
                  {DEMOGRAPHICS_OPTIONS.birthYear.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="demo-gender"
                  className="block text-sm font-medium text-[#111827] mb-1.5"
                >
                  Jenis kelamin
                </label>
                <select
                  id="demo-gender"
                  value={demographics.gender || ""}
                  onChange={(e) =>
                    onUpdateDemographics({
                      ...demographics,
                      gender: e.target.value || undefined,
                    })
                  }
                  className="w-full h-12 rounded-[12px] border border-[#8A94A3] bg-white px-3 text-sm text-[#111827] focus:outline-none focus:ring-2 focus:ring-[#0F766E]"
                >
                  <option value="">Pilih jenis kelamin</option>
                  {DEMOGRAPHICS_OPTIONS.gender.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="demo-activity"
                  className="block text-sm font-medium text-[#111827] mb-1.5"
                >
                  Kesibukan saat ini
                </label>
                <select
                  id="demo-activity"
                  value={demographics.activity || ""}
                  onChange={(e) =>
                    onUpdateDemographics({
                      ...demographics,
                      activity: e.target.value || undefined,
                    })
                  }
                  className="w-full h-12 rounded-[12px] border border-[#8A94A3] bg-white px-3 text-sm text-[#111827] focus:outline-none focus:ring-2 focus:ring-[#0F766E]"
                >
                  <option value="">Pilih kesibukan</option>
                  {DEMOGRAPHICS_OPTIONS.activity.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="demo-income"
                  className="block text-sm font-medium text-[#111827] mb-1.5"
                >
                  Uang saku atau pendapatan per bulan
                </label>
                <select
                  id="demo-income"
                  value={demographics.monthlyIncome || ""}
                  onChange={(e) =>
                    onUpdateDemographics({
                      ...demographics,
                      monthlyIncome: e.target.value || undefined,
                    })
                  }
                  className="w-full h-12 rounded-[12px] border border-[#8A94A3] bg-white px-3 text-sm text-[#111827] focus:outline-none focus:ring-2 focus:ring-[#0F766E]"
                >
                  <option value="">Pilih rentang per bulan</option>
                  {DEMOGRAPHICS_OPTIONS.monthlyIncome.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Footer tombol aksi */}
      <div className="space-y-3 pt-4">
        {errorMessage && (
          <p
            role="alert"
            className="text-sm text-[#B42318] bg-[#B42318]/5 border border-[#B42318]/20 rounded-[12px] px-4 py-3"
          >
            {errorMessage}
          </p>
        )}

        {!isDemographicsStep ? (
          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={handleBack}
              className="btn-press h-[56px] rounded-[12px] border border-[#8A94A3] bg-white text-base font-semibold text-[#111827] hover:bg-black/[0.02] focus:outline-none focus:ring-2 focus:ring-[#0F766E]"
            >
              Sebelumnya
            </button>
            <button
              type="button"
              onClick={handleNext}
              disabled={currentAnswer === null}
              className="btn-press h-[56px] rounded-[12px] text-base font-semibold text-white teal-gradient-bg transition-opacity disabled:opacity-40 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-[#0F766E] focus:ring-offset-2"
            >
              Lanjut
            </button>
          </div>
        ) : (
          <div className="space-y-2.5">
            <button
              type="button"
              onClick={onSubmit}
              disabled={isSubmitting}
              className="btn-press w-full h-[56px] rounded-[12px] text-base font-semibold text-white teal-gradient-bg transition-opacity disabled:opacity-60 focus:outline-none focus:ring-2 focus:ring-[#0F766E] focus:ring-offset-2"
            >
              {isSubmitting ? "Menghitung hasil..." : "Lihat Hasil"}
            </button>
            <button
              type="button"
              onClick={onSubmit}
              disabled={isSubmitting}
              className="btn-press w-full h-12 min-h-[44px] rounded-[12px] text-sm font-medium text-[#5B6472] hover:text-[#111827] focus:outline-none focus:ring-2 focus:ring-[#0F766E]"
            >
              Lewati &amp; Lihat Hasil
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
