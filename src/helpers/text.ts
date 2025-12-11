export function SplitParagraph(text: string): string[] {
  return text
    .trim()
    .split(/\n\s*\n/)
    .filter(Boolean);
}
