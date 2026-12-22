export function splitLines(text: string): string[] {
  return text.split("\n").map(text => text.trim());
}
