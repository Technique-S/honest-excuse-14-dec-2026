// The one line this entry prints: the honest excuse a person gives their boss
// for missing a deadline. Funny, specific, and just honest enough to be believable.
export const LINE =
  "The honest version: I opened the report at 9am, rewrote the introduction three times, and by 3pm I had a beautiful opening to a document nobody will read.";

export function isValid(text: string): boolean {
  if (typeof text !== "string") return false;
  if (text.length < 1 || text.length > 280) return false;
  if (text.trim().length === 0) return false;
  if (text.includes("\n") || text.includes("\r")) return false;
  return true;
}
