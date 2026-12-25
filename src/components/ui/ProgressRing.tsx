/** Circular progress with the value in the middle. */
export function ProgressRing({ percent, label }: { percent: number; label: string }) {
  const r = 42;
  const length = 2 * Math.PI * r;
  const value = Math.max(0, Math.min(100, percent));
  return (
    <div className="relative h-28 w-28 shrink-0" role="img" aria-label={`${label}: ${value}%`}>
      <svg viewBox="0 0 100 100" className="h-full w-full -rotate-90" aria-hidden="true">
        <circle cx="50" cy="50" r={r} fill="none" stroke="rgb(255 255 255 / 0.18)" strokeWidth="8" />
        {value > 0 && (
          <circle
            cx="50"
            cy="50"
            r={r}
            fill="none"
            stroke="#fff"
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray={`${(value / 100) * length} ${length}`}
          />
        )}
      </svg>
      <span className="absolute inset-0 flex items-center justify-center text-title-sm font-bold tabular-nums" dir="ltr" aria-hidden="true">
        {value}%
      </span>
    </div>
  );
}
