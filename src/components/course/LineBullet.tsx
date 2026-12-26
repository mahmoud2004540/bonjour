import { cn } from "@/lib/utils";
import { getLine } from "./lines";

/** Round line number, as on a métro sign. */
export function LineBullet({ level, className }: { level: string; className?: string }) {
  const line = getLine(level);
  return (
    <span
      dir="ltr"
      className={cn("inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-sm font-bold", className)}
      style={{ background: line.color, color: line.ink }}
    >
      {level}
    </span>
  );
}
