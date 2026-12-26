/**
 * The curriculum is drawn as a métro network: a level is a line, a lesson is a
 * station, and the end of the line is that level's official exam.
 */
const TERMINUS: Record<string, string> = {
  A1: "DELF A1",
  A2: "DELF A2",
  B1: "DELF B1",
  B2: "DELF B2",
  C1: "DALF C1",
  C2: "DALF C2",
};

export function getTerminus(level: string): string {
  return TERMINUS[level] ?? TERMINUS.A1;
}

/** "Bilan A1 — préparation au DELF A1" → "Bilan A1" on the line map. */
export function shortTitle(title: string): string {
  return title.split(" — ")[0];
}
