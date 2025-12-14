export const quotes = [
  "Yang pedes karetnya 2...",
  "Capek...",
  "Otak loading...",
  "Niat doang...",
  "Kepikiran lagi...",
  "Besok senin...",
  "Mending tidur...",
  "Kewarung beli beras...",
  "Bakso...",
  "Tetap menyerah...",
  "Selamat berjuang...",
  "Sukses...",
  "Pagi pagi minum kopi...",
  "Hijau seperti marjan...",
  "Yo ndak tau...",
  "Kok tanya saya...",
];

export function GetQuotes(): string {
  const idx = Math.floor(Math.random() * quotes.length);
  return quotes.at(idx) ?? "Asalole, Tak dung dung...";
}
