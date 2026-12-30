import { useRef, useState } from "react";

interface HomeScreenProps {
  consent: boolean;
  onConsentChange: (checked: boolean) => void;
  onStart: () => void;
}

const MEASURED_FACTORS = [
  {
    code: "LK",
    title: "Literasi Keuangan",
    desc: "Pemahaman tentang bunga pinjaman, inflasi, syarat & denda layanan keuangan, serta batas aman utang bulanan.",
  },
  {
    code: "GF",
    title: "Gaya Hidup dan FoMO",
    desc: "Kecenderungan belanja impulsif, tekanan mengikuti tren media sosial, dan respons terhadap promo atau flash sale.",
  },
  {
    code: "PP",
    title: "PayLater dan Pinjol",
    desc: "Frekuensi penggunaan cicilan digital untuk kebutuhan harian, porsi cicilan terhadap pemasukan, serta risiko gali lubang tutup lubang.",
  },
  {
    code: "MK",
    title: "Manajemen Keuangan",
    desc: "Kebiasaan mencatat arus kas, membuat rincian anggaran sebelum belanja, menabung di awal bulan, dan menyiapkan dana darurat.",
  },
];

const HOW_IT_WORKS = [
  {
    step: "1",
    title: "Jawab 16 pernyataan singkat",
    desc: "Satu pertanyaan per layar dengan skala 1 sampai 5. Tanpa login, tanpa nama, dan tanpa email.",
  },
  {
    step: "2",
    title: "Analisis model XGBoost + SHAP",
    desc: "Sistem menghitung perkiraan tingkat stres keuanganmu dan memetakan faktor mana yang paling menaikkan atau menurunkan skor.",
  },
  {
    step: "3",
    title: "Dapatkan langkah yang bisa dimulai",
    desc: "Terima 3–4 langkah praktis yang disusun langsung berdasarkan faktor dominanmu, bukan saran acak.",
  },
];

const SCALE_PREVIEW = [
  {
    label: "Rendah",
    range: "1,0 – 2,3",
    desc: "Kebiasaan keuangan relatif terjaga dengan tekanan minimal.",
  },
  {
    label: "Sedang",
    range: "2,4 – 3,7",
    desc: "Ada beberapa pemicu stres yang perlu mulai ditata kembali.",
  },
  {
    label: "Tinggi",
    range: "3,8 – 5,0",
    desc: "Tekanan keuangan cukup berat; perlu langkah prioritas dan dukungan.",
  },
];

const FAQ_ITEMS = [
  {
    q: "Apakah tes ini merupakan diagnosis medis atau psikologis?",
    a: "Bukan. CekStres adalah alat skrining dan edukasi berbasis penelitian skripsi untuk membantu kamu memahami kondisi keuanganmu. Jika beban pikiran sudah mengganggu tidur atau fokus, bicaralah dengan orang tepercaya atau konselor.",
  },
  {
    q: "Apakah jawaban dan dataku disimpan secara rahasia?",
    a: "Kami tidak meminta nama, email, akun, maupun alamat IP. Jawaban hanya diproses sementara untuk menghitung hasil dan tidak disimpan ke database.",
  },
  {
    q: "Bagaimana skor dan faktor penyebabnya dihitung?",
    a: "Jawabanmu diringkas menjadi 4 skor faktor (LK, GF, PP, MK) lalu diproses oleh model regresi XGBoost dan dijelaskan dengan metode Explainable AI (SHAP) untuk melihat kontribusi tiap faktor.",
  },
  {
    q: "Berapa lama waktu yang dibutuhkan untuk menyelesaikan tes?",
    a: "Sekitar 4 menit untuk menjawab 16 pertanyaan singkat, ditambah bagian info demografi opsional yang boleh kamu lewati.",
  },
];

export function HomeScreen({
  consent,
  onConsentChange,
  onStart,
}: HomeScreenProps) {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const consentRef = useRef<HTMLInputElement>(null);

  const handleQuickStart = () => {
    if (consent) {
      onStart();
      return;
    }
    consentRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
    consentRef.current?.focus();
  };

  return (
    <div className="flex flex-col gap-16 sm:gap-20 pb-8">
      {/* Top Navigation Bar */}
      <header
        className="sticky top-0 z-10 animate-stagger flex items-center justify-between gap-4 border-b border-[#E5E7EB] pb-4"
        style={{ animationDelay: "0ms" }}
      >
        <span className="text-xl font-bold tracking-tight text-[#0F766E]">
          CekStres
        </span>

        <nav
          aria-label="Navigasi halaman utama"
          className="hidden sm:flex items-center gap-6 text-sm font-medium text-[#5B6472]"
        >
          <a
            href="#tentang-tes"
            className="hover:text-[#111827] transition-colors"
          >
            Tentang Tes
          </a>
          <a
            href="#cara-kerja"
            className="hover:text-[#111827] transition-colors"
          >
            Cara Kerja
          </a>
          <a href="#faq" className="hover:text-[#111827] transition-colors">
            FAQ
          </a>
        </nav>

        <button
          type="button"
          onClick={handleQuickStart}
          className="btn-press min-h-[44px] px-4 rounded-[12px] text-sm font-semibold text-white teal-gradient-bg focus:outline-none focus:ring-2 focus:ring-[#0F766E] focus:ring-offset-2"
        >
          Mulai Tes
        </button>
      </header>

      {/* Hero Section */}
      <section
        aria-labelledby="home-title"
        className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start"
      >
        <div className="lg:col-span-7 space-y-6">
          <div
            className="animate-stagger inline-flex items-center rounded-full border border-[#0F766E]/25 bg-white px-3 py-1 text-xs font-semibold text-[#0F766E]"
            style={{ animationDelay: "80ms" }}
          >
            Skrining Stres Keuangan • Generasi Z
          </div>

          <div
            className="animate-stagger space-y-3"
            style={{ animationDelay: "160ms" }}
          >
            <h1
              id="home-title"
              className="text-3xl sm:text-4xl font-bold leading-tight tracking-tight text-[#111827]"
            >
              Seberapa tertekan keuanganmu belakangan ini?
            </h1>
            <p className="text-base sm:text-lg leading-relaxed text-[#5B6472]">
              Jawab 16 pertanyaan singkat. Kamu akan dapat perkiraan tingkat
              stres keuangan, penjelasan faktor yang paling mempengaruhinya, dan
              langkah nyata yang bisa dimulai hari ini.
            </p>
          </div>

          <dl
            className="animate-stagger grid grid-cols-3 gap-3 border-y border-[#E5E7EB] py-4"
            style={{ animationDelay: "240ms" }}
          >
            <div>
              <dt className="text-xs font-medium text-[#5B6472]">Waktu</dt>
              <dd className="mt-1 text-sm font-semibold text-[#111827]">
                ± 4 menit
              </dd>
            </div>
            <div className="border-l border-[#E5E7EB] pl-3">
              <dt className="text-xs font-medium text-[#5B6472]">Data diri</dt>
              <dd className="mt-1 text-sm font-semibold text-[#111827]">
                Tanpa nama &amp; email
              </dd>
            </div>
            <div className="border-l border-[#E5E7EB] pl-3">
              <dt className="text-xs font-medium text-[#5B6472]">Hasil</dt>
              <dd className="mt-1 text-sm font-semibold text-[#111827]">
                Langsung di layar
              </dd>
            </div>
          </dl>
        </div>

        {/* Kartu Mulai Tes & Persetujuan */}
        <div
          className="animate-stagger lg:col-span-5 rounded-[12px] border border-[#E5E7EB] bg-white p-5 sm:p-6 space-y-5"
          style={{ animationDelay: "240ms" }}
        >
          <div className="space-y-1">
            <h2 className="text-base font-semibold text-[#111827]">
              Siap mulai skrining?
            </h2>
            <p className="text-xs leading-relaxed text-[#5B6472]">
              Berbasis model Machine Learning &amp; Explainable AI dari
              penelitian skripsi Generasi Z.
            </p>
          </div>

          <label className="flex items-start gap-3 min-h-[44px] py-1 cursor-pointer select-none">
            <input
              ref={consentRef}
              type="checkbox"
              checked={consent}
              onChange={(e) => onConsentChange(e.target.checked)}
              className="mt-0.5 h-5 w-5 shrink-0 rounded border-[#8A94A3] text-[#0F766E] focus:ring-2 focus:ring-[#0F766E] focus:ring-offset-2 accent-[#0F766E] cursor-pointer"
            />
            <span className="text-sm leading-snug text-[#111827]">
              Saya memahami bahwa jawaban hanya dipakai sementara untuk menghitung hasil dan tidak disimpan.
            </span>
          </label>

          <button
            type="button"
            onClick={onStart}
            disabled={!consent}
            className="btn-press w-full h-[56px] rounded-[12px] text-base font-semibold text-white teal-gradient-bg transition-opacity disabled:opacity-40 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-[#0F766E] focus:ring-offset-2"
          >
            Mulai
          </button>

          <p className="text-xs leading-relaxed text-[#5B6472]">
            Ini alat skrining dan edukasi, bukan diagnosis. Kalau kamu merasa
            sangat tertekan, bicaralah dengan orang tepercaya atau konselor.
          </p>
        </div>
      </section>

      {/* Bagian 1: Apa yang diukur */}
      <section id="tentang-tes" className="space-y-6 border-t border-[#E5E7EB] pt-10">
        <div className="space-y-2 max-w-2xl">
          <h2 className="text-xl sm:text-2xl font-bold text-[#111827]">
            Apa yang diukur dalam tes ini?
          </h2>
          <p className="text-sm sm:text-base text-[#5B6472]">
            Kuesioner ini merangkum 16 pernyataan menjadi 4 faktor utama yang
            memengaruhi tekanan keuangan Generasi Z.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {MEASURED_FACTORS.map((item) => (
            <div
              key={item.code}
              className="rounded-[12px] border border-[#E5E7EB] bg-white p-5 space-y-2"
            >
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-base font-semibold text-[#111827]">
                  {item.title}
                </h3>
                <span className="text-xs font-semibold text-[#0F766E]">
                  {item.code}
                </span>
              </div>
              <p className="text-sm leading-relaxed text-[#5B6472]">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Bagian 2: Cara Kerja & Interpretasi Skala */}
      <section id="cara-kerja" className="space-y-8 border-t border-[#E5E7EB] pt-10">
        <div className="space-y-2 max-w-2xl">
          <h2 className="text-xl sm:text-2xl font-bold text-[#111827]">
            Bagaimana cara kerjanya?
          </h2>
          <p className="text-sm sm:text-base text-[#5B6472]">
            Hasilmu langsung dihitung dan dijelaskan di layar dalam tiga langkah
            sederhana.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {HOW_IT_WORKS.map((item) => (
            <div
              key={item.step}
              className="rounded-[12px] border border-[#E5E7EB] bg-white p-5 space-y-2.5"
            >
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-full teal-gradient-bg text-xs font-bold text-white">
                {item.step}
              </span>
              <h3 className="text-base font-semibold text-[#111827]">
                {item.title}
              </h3>
              <p className="text-sm leading-relaxed text-[#5B6472]">
                {item.desc}
              </p>
            </div>
          ))}
        </div>

        <div className="rounded-[12px] border border-[#E5E7EB] bg-white p-5 sm:p-6 space-y-4">
          <h3 className="text-sm font-semibold text-[#111827]">
            Gambaran kategori tingkat stres (skala 1,0 – 5,0)
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {SCALE_PREVIEW.map((lvl) => (
              <div
                key={lvl.label}
                className="border-t sm:border-t-0 sm:border-l first:border-0 border-[#E5E7EB] pt-3 sm:pt-0 sm:pl-4 first:pl-0 first:pt-0 space-y-1"
              >
                <div className="flex items-baseline justify-between">
                  <span className="text-sm font-semibold text-[#0F766E]">
                    {lvl.label}
                  </span>
                  <span className="text-xs font-medium text-[#5B6472]">
                    {lvl.range}
                  </span>
                </div>
                <p className="text-xs leading-relaxed text-[#5B6472]">
                  {lvl.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bagian 3: FAQ */}
      <section id="faq" className="space-y-5 border-t border-[#E5E7EB] pt-10">
        <h2 className="text-xl sm:text-2xl font-bold text-[#111827]">
          Pertanyaan yang sering diajukan
        </h2>

        <div className="divide-y divide-[#E5E7EB] border-y border-[#E5E7EB]">
          {FAQ_ITEMS.map((faq, idx) => {
            const isOpen = openFaqIndex === idx;
            return (
              <div key={faq.q} className="py-2">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                  className="w-full min-h-[44px] py-2 flex items-center justify-between gap-4 text-left text-sm sm:text-base font-semibold text-[#111827] focus:outline-none focus:ring-2 focus:ring-[#0F766E] rounded-[8px]"
                >
                  <span>{faq.q}</span>
                  <span
                    aria-hidden="true"
                    className="text-lg font-medium text-[#5B6472] shrink-0"
                  >
                    {isOpen ? "−" : "+"}
                  </span>
                </button>
                {isOpen && (
                  <p className="pb-3 pr-6 text-sm leading-relaxed text-[#5B6472]">
                    {faq.a}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Footer CTA */}
      <footer className="rounded-[12px] border border-[#E5E7EB] bg-white p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <p className="text-base font-semibold text-[#111827]">
            Ingin tahu kondisi stres keuanganmu sekarang?
          </p>
          <p className="text-xs text-[#5B6472]">
            Gratis, anonim, dan hanya butuh sekitar 4 menit.
          </p>
        </div>
        <button
          type="button"
          onClick={handleQuickStart}
          className="btn-press w-full sm:w-auto min-w-[160px] h-[48px] px-6 rounded-[12px] text-sm font-semibold text-white teal-gradient-bg focus:outline-none focus:ring-2 focus:ring-[#0F766E] focus:ring-offset-2"
        >
          {consent ? "Mulai Sekarang" : "Setujui & Mulai"}
        </button>
      </footer>
    </div>
  );
}
