const DAYS_FULL = [
  "Minggu",
  "Senin",
  "Selasa",
  "Rabu",
  "Kamis",
  "Jumat",
  "Sabtu",
];
const DAYS_SHORT = ["Min", "Sen", "Sel", "Rab", "Kam", "Jum", "Sab"];
const MONTHS_FULL = [
  "Januari",
  "Februari",
  "Maret",
  "April",
  "Mei",
  "Juni",
  "Juli",
  "Agustus",
  "September",
  "Oktober",
  "November",
  "Desember",
];
const MONTHS_SHORT = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "Mei",
  "Jun",
  "Jul",
  "Agu",
  "Sep",
  "Okt",
  "Nov",
  "Des",
];

export function FormatDate(
  date: number | string | Date,
  variant: "short" | "normal",
  day: boolean,
): string {
  let [curDate, curDay, curMonth, curYear] = [0, 0, 0, 0];
  let stringDate = "";

  const d = new Date(date);
  [curDate, curDay, curMonth, curYear] = [
    d.getDate(),
    d.getDay(),
    d.getMonth(),
    d.getFullYear(),
  ];

  if (day) {
    stringDate += (
      variant === "short" ? DAYS_SHORT[curDay] : DAYS_FULL[curDay]
    ).toString();
    stringDate += ", ";
  }

  stringDate += curDate.toString() + " ";
  stringDate +=
    (variant === "short"
      ? MONTHS_SHORT[curMonth]
      : MONTHS_FULL[curMonth]
    ).toString() + " ";
  stringDate += curYear.toString();

  return stringDate;
}
