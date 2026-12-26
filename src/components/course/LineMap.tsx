"use client";

import { useEffect, useRef } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/routing";
import { cn } from "@/lib/utils";
import { getUnitsByLevel, isUnitAccessible, isUnitComplete } from "@/domain/lessons/registry";
import type { LearnerProfile } from "@/domain/types";
import { getLine, shortTitle } from "./lines";

/** The strip map above the métro doors: every station of the current line. */
export function LineMap({ level, currentId, profile }: { level: string; currentId: string; profile: LearnerProfile }) {
  const t = useTranslations("line");
  const line = getLine(level);
  const units = getUnitsByLevel(level);
  const scroller = useRef<HTMLDivElement>(null);
  const current = useRef<HTMLLIElement>(null);

  // Phones show part of the line: bring the current station into view.
  useEffect(() => {
    const box = scroller.current;
    const el = current.current;
    if (!box || !el) return;
    const delta = el.getBoundingClientRect().left - box.getBoundingClientRect().left - box.clientWidth / 2;
    box.scrollLeft += delta;
  }, [currentId]);

  return (
    <div ref={scroller} className="overflow-x-auto [scrollbar-width:none]">
      <ol
        aria-label={t("mapLabel", { level })}
        className="flex min-w-[58rem] pt-36 pb-3 pr-28"
      >
        {units.map((u, i) => {
          const done = isUnitComplete(u, profile);
          const isCurrent = u.id === currentId;
          const open = done || isUnitAccessible(u, profile);
          const station = (
            <>
              <span
                lang="fr"
                dir="ltr"
                className={cn(
                  "absolute bottom-[calc(100%+0.35rem)] left-1/2 origin-bottom-left -rotate-[38deg] whitespace-nowrap text-sm",
                  isCurrent ? "font-bold text-white" : open ? "text-white" : "text-white/75"
                )}
              >
                {shortTitle(u.title.fr)}
              </span>
              <span
                aria-hidden="true"
                className={cn(
                  "relative block rounded-full border-[3px]",
                  isCurrent ? "h-8 w-8 border-white" : "h-5 w-5 border-white"
                )}
                style={{ background: isCurrent ? "#d21e30" : done ? line.color : "#001a70" }}
              />
              <span className="sr-only">
                {done ? t("stationDone") : isCurrent ? t("stationCurrent") : open ? "" : t("stationLocked")}
              </span>
            </>
          );
          return (
            <li key={u.id} ref={isCurrent ? current : undefined} className="relative flex h-10 flex-1 items-center justify-center">
              {/* Track: half before the station, half after it */}
              {i > 0 && (
                <span aria-hidden="true" className="absolute start-0 w-1/2 h-2.5" style={{ background: line.color }} />
              )}
              {i < units.length - 1 && (
                <span aria-hidden="true" className="absolute end-0 w-1/2 h-2.5" style={{ background: line.color }} />
              )}
              {open ? (
                <Link href={`/lesson/${u.id}`} className="relative flex h-10 w-10 items-center justify-center rounded-full focus-visible:outline-white">
                  {station}
                </Link>
              ) : (
                <span className="relative flex h-10 w-10 items-center justify-center">{station}</span>
              )}
            </li>
          );
        })}
      </ol>
    </div>
  );
}
