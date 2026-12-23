import { formatCommaDecimal, formatSignedComma } from "../lib/format";
import type { PredictResponse, StressLevel } from "../types";

interface ResultScreenProps {
  result: PredictResponse;
  onGoToSteps: () => void;
}

const SEGMENTS: { id: StressLevel; label: string }[] = [
  { id: "rendah", label: "Rendah" },
  { id: "sedang", label: "Sedang" },
  { id: "tinggi", label: "Tinggi" },
];

export function ResultScreen({ result, onGoToSteps }: ResultScreenProps) {
  const maxAbsShap = Math.max(
    0.1,
    ...result.shap.map((item) => Math.abs(item.value))
  );

  return (
    <section
      aria-labelledby="result-heading"
      className="flex-1 flex flex-col justify-between gap-8"
    >
      <div className="space-y-7">
        {/* Header & Skor Utama */}
        <div
          className="animate-stagger space-y-3"
          style={{ animationDelay: "0ms" }}
        >
          <div className="flex items-center justify-between gap-2">
            <p
              id="result-heading"
              className="text-sm font-medium text-[#5B6472]"
            >
              Hasil kamu
            </p>
            {result.is_dummy_model && (
              <span className="text-[11px] font-medium px-2.5 py-0.5 rounded-full border border-[#E5E7EB] text-[#5B6472] bg-white">
                Model dummy (dev)
              </span>
            )}
          </div>

          <div className="flex items-baseline gap-2">
            <span className="text-6xl font-bold tracking-tight score-text-gradient">
              {formatCommaDecimal(result.score, 1)}
            </span>
            <span className="text-lg font-medium text-[#5B6472]">dari 5</span>
          </div>

          <p className="text-lg font-semibold text-[#111827]">
            {result.level_label}
          </p>
        </div>

        {/* Skala 3 segmen Rendah / Sedang / Tinggi */}
        <div
          className="animate-stagger space-y-2"
          style={{ animationDelay: "80ms" }}
          aria-label={`Tingkat stres: ${result.level_label}`}
        >
          <div className="grid grid-cols-3 gap-2">
            {SEGMENTS.map((seg) => {
              const isActive = seg.id === result.level;
              return (
                <div key={seg.id} className="space-y-1.5">
                  <div
                    className={`h-2.5 w-full rounded-full transition-all ${
                      isActive ? "teal-gradient-bg" : "bg-[#E5E7EB]"
                    }`}
                  />
                  <p
                    className={`text-xs text-center ${
                      isActive
                        ? "font-semibold text-[#0F766E]"
                        : "font-normal text-[#5B6472]"
                    }`}
                  >
                    {seg.label}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Diagram batang diverging SHAP */}
        <div
          className="animate-stagger space-y-4 border-t border-[#E5E7EB] pt-6"
          style={{ animationDelay: "160ms" }}
        >
          <div className="space-y-1">
            <h2 className="text-base font-semibold text-[#111827]">
              Yang paling mempengaruhi skormu
            </h2>
            <p className="text-xs text-[#5B6472]">
              Arah kanan menaikkan perkiraan stres, arah kiri menurunkannya.
            </p>
          </div>

          <div className="space-y-4" role="list">
            {result.shap.map((item) => {
              const isPositive = item.value > 0;
              const widthPercent = Math.min(
                100,
                (Math.abs(item.value) / maxAbsShap) * 100
              );

              return (
                <div key={item.factor} role="listitem" className="space-y-1.5">
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-medium text-[#111827]">
                      {item.label}
                    </span>
                    <span
                      className={`font-semibold tabular-nums ${
                        isPositive ? "text-[#B42318]" : "text-[#0F766E]"
                      }`}
                    >
                      {formatSignedComma(item.value, 1)}
                    </span>
                  </div>

                  {/* Diverging bar: kiri (menurunkan) | titik tengah | kanan (menaikkan) */}
                  <div className="grid grid-cols-2 items-center h-3 bg-[#F3F4F6] rounded-full overflow-hidden relative">
                    {/* Sisi kiri (negatif / menurunkan stres) */}
                    <div className="flex justify-end h-full pr-[1px]">
                      {!isPositive && Math.abs(item.value) > 0.0001 && (
                        <div
                          className="h-full rounded-l-full teal-gradient-bg shap-bar-left"
                          style={{ width: `${widthPercent}%` }}
                        />
                      )}
                    </div>

                    {/* Garis tengah */}
                    <div
                      aria-hidden="true"
                      className="absolute left-1/2 top-0 bottom-0 w-[1.5px] -translate-x-1/2 bg-[#8A94A3]"
                    />

                    {/* Sisi kanan (positif / menaikkan stres) */}
                    <div className="flex justify-start h-full pl-[1px]">
                      {isPositive && (
                        <div
                          className="h-full rounded-r-full bg-[#B42318] shap-bar-right"
                          style={{ width: `${widthPercent}%` }}
                        />
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Tombol CTA & Disclaimer */}
      <div
        className="animate-stagger space-y-3 pt-2"
        style={{ animationDelay: "240ms" }}
      >
        <button
          type="button"
          onClick={onGoToSteps}
          className="btn-press w-full h-[56px] rounded-[12px] text-base font-semibold text-white teal-gradient-bg focus:outline-none focus:ring-2 focus:ring-[#0F766E] focus:ring-offset-2"
        >
          Lihat langkah yang disarankan
        </button>

        <p className="text-xs text-[#5B6472] text-center">
          Skor adalah perkiraan model, bukan diagnosis.
        </p>
      </div>
    </section>
  );
}
