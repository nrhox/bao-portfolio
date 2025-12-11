export function FormatCounter(counter: number, offset: number): string {
  return counter.toString().padStart(offset, "0");
}
