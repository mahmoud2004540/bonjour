/**
 * The curriculum is drawn as a métro network: a level is a line, a lesson is a
 * station, and the end of the line is that level's official exam.
 */
export type Line = { color: string; ink: string; terminus: string };

const DARK = "#0b1533";

const LINES: Record<string, Line> = {
  A1: { color: "#ffcd1c", ink: DARK, terminus: "DELF A1" },
  A2: { color: "#6ec4e8", ink: DARK, terminus: "DELF A2" },
  B1: { color: "#f5934a", ink: DARK, terminus: "DELF B1" },
  B2: { color: "#6eca97", ink: DARK, terminus: "DELF B2" },
  C1: { color: "#e2a3df", ink: DARK, terminus: "DALF C1" },
  C2: { color: "#8d5bd0", ink: "#ffffff", terminus: "DALF C2" },
};

export function getLine(level: string): Line {
  return LINES[level] ?? LINES.A1;
}

/** "Bilan A1 — préparation au DELF A1" → "Bilan A1" on the line map. */
export function shortTitle(title: string): string {
  return title.split(" — ")[0];
}
