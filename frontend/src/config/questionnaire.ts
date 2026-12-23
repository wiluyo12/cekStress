import type { FactorCode } from "../types";

export interface QuestionItem {
  id: number;
  sectionIndex: number;
  factor: FactorCode;
  sectionTitle: string;
  text: string;
}

export const SECTIONS: { index: number; factor: FactorCode; title: string }[] = [
  { index: 1, factor: "LK", title: "Seberapa paham kamu soal uang?" },
  { index: 2, factor: "GF", title: "Gaya hidup dan FoMO" },
  { index: 3, factor: "PP", title: "Penggunaan PayLater dan pinjol" },
  { index: 4, factor: "MK", title: "Cara kamu ngatur uang" },
];

export const QUESTIONS: QuestionItem[] = [
  // Bagian 1 - LK
  {
    id: 1,
    sectionIndex: 1,
    factor: "LK",
    sectionTitle: "Seberapa paham kamu soal uang?",
    text: "Aku cukup paham apa bedanya sistem bunga tetap (flat) dan bunga menurun (efektif) kalau lagi minjem uang.",
  },
  {
    id: 2,
    sectionIndex: 1,
    factor: "LK",
    sectionTitle: "Seberapa paham kamu soal uang?",
    text: "Aku sadar kalau nilai uang yang aku pegang sekarang bisa menurun di masa depan gara-gara inflasi.",
  },
  {
    id: 3,
    sectionIndex: 1,
    factor: "LK",
    sectionTitle: "Seberapa paham kamu soal uang?",
    text: "Sebelum mutusin pakai fitur PayLater atau Pinjol, aku selalu baca detail syarat, ketentuan, dan risiko denda telat bayarnya.",
  },
  {
    id: 4,
    sectionIndex: 1,
    factor: "LK",
    sectionTitle: "Seberapa paham kamu soal uang?",
    text: "Aku tahu persis gimana cara ngitung batas aman utang yang sesuai sama pemasukan bulananku.",
  },
  // Bagian 2 - GF
  {
    id: 5,
    sectionIndex: 2,
    factor: "GF",
    sectionTitle: "Gaya hidup dan FoMO",
    text: "Kadang aku ngerasa insecure atau cemas kalau ketinggalan tren terbaru di sosmed (kayak gadget, fashion, atau kafe hits).",
  },
  {
    id: 6,
    sectionIndex: 2,
    factor: "GF",
    sectionTitle: "Gaya hidup dan FoMO",
    text: "Aku lumayan sering jajan atau checkout barang secara tiba-tiba (impulsif) cuma buat naikin mood (retail therapy).",
  },
  {
    id: 7,
    sectionIndex: 2,
    factor: "GF",
    sectionTitle: "Gaya hidup dan FoMO",
    text: "Aku ngerasa harus pakai barang branded atau nongkrong di tempat mahal biar lebih diterima di circle pertemananku.",
  },
  {
    id: 8,
    sectionIndex: 2,
    factor: "GF",
    sectionTitle: "Gaya hidup dan FoMO",
    text: "Aku gampang banget tergoda beli barang yang sebenernya nggak butuh-butuh amat, apalagi kalau lagi ada flash sale atau promo gede.",
  },
  // Bagian 3 - PP
  {
    id: 9,
    sectionIndex: 3,
    factor: "PP",
    sectionTitle: "Penggunaan PayLater dan pinjol",
    text: "Kalau uang saku/gaji udah menipis, PayLater atau Pinjol sering jadi solusi andalanku.",
  },
  {
    id: 10,
    sectionIndex: 3,
    factor: "PP",
    sectionTitle: "Penggunaan PayLater dan pinjol",
    text: "Dalam sebulan, aku bisa pakai fasilitas PayLater lebih dari tiga kali buat belanja hobi atau jajanan.",
  },
  {
    id: 11,
    sectionIndex: 3,
    factor: "PP",
    sectionTitle: "Penggunaan PayLater dan pinjol",
    text: "Sepertiga (sekitar 30%) dari pemasukan bulananku habis cuma buat bayar cicilan atau tagihan digital.",
  },
  {
    id: 12,
    sectionIndex: 3,
    factor: "PP",
    sectionTitle: "Penggunaan PayLater dan pinjol",
    text: "Aku pernah (atau lagi ngalamin) pinjam uang di tempat baru buat nutupin utang/cicilan yang lama (gali lubang tutup lubang).",
  },
  // Bagian 4 - MK
  {
    id: 13,
    sectionIndex: 4,
    factor: "MK",
    sectionTitle: "Cara kamu ngatur uang",
    text: "Aku tipe orang yang rajin nyatet setiap uang yang masuk dan keluar, entah harian atau bulanan.",
  },
  {
    id: 14,
    sectionIndex: 4,
    factor: "MK",
    sectionTitle: "Cara kamu ngatur uang",
    text: "Sebelum mulai belanja atau jajan, aku selalu bikin rincian budget dulu.",
  },
  {
    id: 15,
    sectionIndex: 4,
    factor: "MK",
    sectionTitle: "Cara kamu ngatur uang",
    text: "Pas baru dapet uang saku/gaji, aku selalu biasain nyisihin minimal 10% di awal buat ditabung.",
  },
  {
    id: 16,
    sectionIndex: 4,
    factor: "MK",
    sectionTitle: "Cara kamu ngatur uang",
    text: "Kalau tiba-tiba aku nggak ada pemasukan sama sekali, aku masih punya \"dana darurat\" buat hidup 1-3 bulan ke depan.",
  },
];

export const DEMOGRAPHICS_OPTIONS = {
  birthYear: ["1997-2000", "2001-2004", "2005-2008", "2009-2012", "Lainnya"],
  gender: ["Perempuan", "Laki-laki", "Memilih tidak menjawab"],
  activity: [
    "Pelajar/mahasiswa",
    "Mahasiswa atau pekerja paruh waktu",
    "Karyawan penuh waktu",
    "Sedang mencari pekerjaan",
  ],
  monthlyIncome: ["< 1 juta", "1 - 3 juta", "3 - 5 juta", "> 5 juta"],
};
