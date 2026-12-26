import { cn } from "@/lib/utils";

/** Round line number, as on a métro sign. */
export function LineBullet({ level, className }: { level: string; className?: string }) {
  return (
    <span
      dir="ltr"
      className={cn(
        "inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 border-[#0b2265] bg-white text-sm font-bold text-[#0b2265]",
        className
      )}
    >
      {level}
    </span>
  );
}
