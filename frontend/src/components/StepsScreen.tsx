import { formatCommaDecimal } from "../lib/format";
import type { PredictResponse } from "../types";

interface StepsScreenProps {
  result: PredictResponse;
  onRestart: () => void;
  onBackToResult: () => void;
}

export function StepsScreen({
  result,
  onRestart,
  onBackToResult,
}: StepsScreenProps) {
  const isHigh = result.level === "tinggi";
  const showSupportBox = result.level === "sedang" || result.level === "tinggi";

  const handleSavePdf = () => {
    window.print();
  };

  return (
    <section
      aria-labelledby="steps-heading"
      className="flex-1 flex flex-col justify-between gap-8"
    >
      <div className="space-y-6">
        {/* Tombol kembali ke hasil (disembunyikan saat print) */}
        <div className="no-print">
          <button
            type="button"
            onClick={onBackToResult}
            aria-label="Kembali ke layar hasil"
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
            <span>Lihat hasil</span>
          </button>
        </div>

        {/* Ringkasan untuk versi cetak/PDF */}
        <div className="hidden print:block border-b border-[#E5E7EB] pb-4">
          <p className="text-sm font-bold text-[#0F766E]">CekStres</p>
          <p className="text-lg font-bold text-[#111827] mt-1">
            Skor: {formatCommaDecimal(result.score, 1)} dari 5 —{" "}
            {result.level_label}
          </p>
        </div>

        {/* Judul & Penjelasan Faktor */}
        <div
          className="animate-stagger space-y-2.5"
          style={{ animationDelay: "0ms" }}
        >
          <h1
            id="steps-heading"
            className="text-2xl sm:text-[26px] font-bold leading-tight text-[#111827]"
          >
            Langkah yang bisa kamu mulai
          </h1>
          <p className="text-sm sm:text-base leading-relaxed text-[#5B6472]">
            {result.factor_explanation}
          </p>
        </div>

        {/* Daftar langkah bernomor */}
        <ol className="space-y-3 border-t border-[#E5E7EB] pt-5">
          {result.recommendations.map((rec, index) => (
            <li
              key={rec.title}
              className="animate-stagger flex items-start gap-3.5 pb-4 border-b border-[#E5E7EB] last:border-b-0"
              style={{ animationDelay: `${(index + 1) * 80}ms` }}
            >
              <span
                aria-hidden="true"
                className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full teal-gradient-bg text-xs font-bold text-white mt-0.5"
              >
                {index + 1}
              </span>
              <div className="space-y-1">
                <h2 className="text-base font-semibold text-[#111827]">
                  {rec.title}
                </h2>
                <p className="text-sm leading-relaxed text-[#5B6472]">
                  {rec.text}
                </p>
              </div>
            </li>
          ))}
        </ol>

        {/* Kotak "Butuh teman bicara?" */}
        {showSupportBox && (
          <div
            className={`animate-stagger rounded-[12px] border p-4 space-y-1.5 ${
              isHigh
                ? "border-[#B42318]/40 bg-[#B42318]/[0.03]"
                : "border-[#E5E7EB] bg-white"
            }`}
            style={{
              animationDelay: `${(result.recommendations.length + 1) * 80}ms`,
            }}
          >
            <h2
              className={`text-sm font-semibold ${
                isHigh ? "text-[#B42318]" : "text-[#111827]"
              }`}
            >
              Butuh teman bicara?
            </h2>
            <p className="text-sm leading-relaxed text-[#5B6472]">
              Kalau pikiran soal uang mulai mengganggu tidur atau fokusmu,
              ceritakan ke orang tepercaya atau konselor kampus.
            </p>
          </div>
        )}
      </div>

      {/* Tombol Aksi */}
      <div className="no-print space-y-3 pt-2">
        <div className="grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={onRestart}
            className="btn-press h-[56px] rounded-[12px] border border-[#8A94A3] bg-white text-base font-semibold text-[#111827] hover:bg-black/[0.02] focus:outline-none focus:ring-2 focus:ring-[#0F766E]"
          >
            Ulangi tes
          </button>
          <button
            type="button"
            onClick={handleSavePdf}
            className="btn-press h-[56px] rounded-[12px] text-base font-semibold text-white teal-gradient-bg focus:outline-none focus:ring-2 focus:ring-[#0F766E] focus:ring-offset-2"
          >
            Simpan hasil
          </button>
        </div>

        <p className="text-xs text-[#5B6472] text-center">
          Alat ini bersifat skrining dan edukasi, bukan diagnosis medis atau
          psikologis.
        </p>
      </div>
    </section>
  );
}
