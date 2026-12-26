"use client";

import { useEffect, useState } from "react";
import { useTranslations, useLocale } from "next-intl";
import { useRouter, Link } from "@/i18n/routing";
import { LineBullet } from "@/components/course/LineBullet";
import { getLine } from "@/components/course/lines";
import {
  LEVEL_SEQUENCE,
  getAllUnits,
  getNextUnit,
  getUnitsByLevel,
  isLevelUnlocked,
  isUnitAccessible,
  isUnitComplete,
} from "@/domain/lessons/registry";
import { getLevelReadiness } from "@/domain/learning/readiness";
import { getStoredProfile } from "@/application/learner-store";
import type { LearnerProfile } from "@/domain/types";
import type { Locale } from "@/i18n/config";
import { cn } from "@/lib/utils";
import { Icon } from "@/components/ui/Icon";
import { getCurrentStreak } from "@/application/motivation-store";

const READY_LABEL: Record<
  string,
  Record<"start" | "building" | "ready_practice" | "ready_exam", string>
> = {
  ar: {
    start: "لسه في البداية",
    building: "بتبني الأساس",
    ready_practice: "جاهز لممارسة مكثفة",
    ready_exam: "جاهز لمحاكاة الامتحان",
  },
  en: {
    start: "Just starting",
    building: "Building the base",
    ready_practice: "Ready for intensive practice",
    ready_exam: "Ready for mock exam",
  },
  fr: {
    start: "Début",
    building: "Bases en cours",
    ready_practice: "Prêt pour la pratique intensive",
    ready_exam: "Prêt pour l'examen blanc",
  },
};

export default function PathPage() {
  const t = useTranslations("path");
  const tLine = useTranslations("line");
  const locale = useLocale() as Locale;
  const router = useRouter();
  const [profile, setProfile] = useState<LearnerProfile | null>(null);
  const [openLevel, setOpenLevel] = useState<string | null>(null);

  useEffect(() => {
    const p = getStoredProfile();
    if (!p) {
      router.replace("/onboarding");
      return;
    }
    setProfile(p);
    const next = getNextUnit(p);
    if (next) setOpenLevel(next.level);
    else setOpenLevel("A1");
  }, [router]);

  if (!profile) {
    return (
      <div className="max-w-2xl mx-auto px-6 py-20">
        <div className="h-10 w-48 bg-ink-100 rounded-xl animate-pulse" />
      </div>
    );
  }

  const next = getNextUnit(profile);
  const allUnits = getAllUnits();
  const unitsDone = allUnits.filter((u) => isUnitComplete(u, profile)).length;
  const labels = READY_LABEL[locale] ?? READY_LABEL.en;

  return (
    <>
      <header className="line-band">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8 sm:py-11">
          <h1 className="text-display-sm sm:text-display">{t("title")}</h1>
          <p className="mt-2 text-body text-white/85 max-w-xl">{t("subtitle")}</p>
          <div className="mt-6 flex flex-wrap items-center gap-x-7 gap-y-4">
            {next && (
              <Link href={`/lesson/${next.id}`} className="btn-accent">
                {t("continueHere")}
              </Link>
            )}
            <p className="text-body-sm text-white/85">
              {t("lessonsDone")}: <strong className="text-white" dir="ltr">{unitsDone}/{allUnits.length}</strong>
            </p>
            <p className="text-body-sm text-white/85">
              {t("studyDays")}: <strong className="text-white">{getCurrentStreak(profile)}</strong>
            </p>
          </div>
        </div>
      </header>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-6">
        {LEVEL_SEQUENCE.map((level, levelIdx) => {
          const units = getUnitsByLevel(level);
          if (units.length === 0) return null;

          const unlocked = isLevelUnlocked(level, profile);
          const doneCount = units.filter((u) => isUnitComplete(u, profile)).length;
          const levelDone = doneCount === units.length;
          const nextLevel = LEVEL_SEQUENCE[levelIdx + 1];
          const readiness = getLevelReadiness(profile, level);
          const isOpen = unlocked && openLevel === level;
          const line = getLine(level);

          return (
            <section key={level} className="border-b border-ink-150">
              <button
                type="button"
                disabled={!unlocked}
                aria-expanded={unlocked ? isOpen : undefined}
                onClick={() => setOpenLevel((cur) => (cur === level ? null : level))}
                className="w-full text-start py-5 flex items-center gap-4 disabled:cursor-not-allowed"
              >
                <LineBullet level={level} className="h-14 w-14 text-lg" />
                <span className="flex-1 min-w-0">
                  <span className="block text-title-sm font-bold text-ink-950">
                    {tLine("direction", { terminus: line.terminus })}
                  </span>
                  <span className="block text-body-sm text-ink-500">
                    {unlocked
                      ? `${t("levelProgress", { done: doneCount, total: units.length })} · ${labels[readiness.label]}`
                      : t("finishPrevLevel", { level: LEVEL_SEQUENCE[levelIdx - 1] ?? "A1" })}
                  </span>
                </span>
                {unlocked ? (
                  <svg
                    viewBox="0 0 24 24"
                    className={cn("h-6 w-6 shrink-0 text-ink-500 transition-transform", isOpen && "rotate-180")}
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M6 9l6 6 6-6" />
                  </svg>
                ) : (
                  <Icon name="lock" className="h-5 w-5 shrink-0 text-ink-400" />
                )}
              </button>

              {isOpen && (
                <>
                  <ol className="pb-8">
                    {units.map((u, i) => {
                      const done = isUnitComplete(u, profile);
                      const isCurrent = next?.id === u.id;
                      const locked = !done && !isUnitAccessible(u, profile);
                      const isExam = u.id.includes("-exam-");

                      const names = (
                        <>
                          <span className={cn("block font-semibold", isCurrent ? "text-title-sm" : "text-body")} lang="fr">
                            {u.title.fr}
                          </span>
                          {locale !== "fr" && (
                            <span className={cn("block text-body-sm", isCurrent ? "text-white/85" : "text-ink-500")}>
                              {u.title[locale]}
                            </span>
                          )}
                          {isExam && (
                            <span className={cn("block text-caption", isCurrent ? "text-white/85" : "text-ink-500")}>
                              {t("endOfLevel")}
                            </span>
                          )}
                        </>
                      );

                      const row = (
                        <span className="flex items-center gap-4">
                          <span className="relative flex w-14 shrink-0 self-stretch items-center justify-center" aria-hidden="true">
                            <span
                              className={cn(
                                "absolute w-3",
                                i === 0 ? "top-1/2" : "top-0",
                                i === units.length - 1 ? "bottom-1/2" : "bottom-0"
                              )}
                              style={{ background: line.color }}
                            />
                            <span
                              className={cn(
                                "relative flex items-center justify-center rounded-full border-[3px] border-[#0b1533]",
                                isCurrent ? "h-9 w-9 bg-accent-600 text-white" : "h-6 w-6 text-[#0b1533]"
                              )}
                              style={isCurrent ? undefined : { background: done ? line.color : "#fff" }}
                            >
                              {done && <Icon name="check" className="h-3.5 w-3.5" />}
                            </span>
                          </span>
                          {isCurrent ? (
                            <span className="station-plate my-3 flex-1 min-w-0 rounded-md px-6 py-5 flex flex-wrap items-center justify-between gap-3">
                              <span className="min-w-0">{names}</span>
                              <span className="rounded-full bg-white px-3 py-1 text-caption font-bold text-[#002395]">
                                {t("now")}
                              </span>
                            </span>
                          ) : (
                            <span className={cn("flex-1 min-w-0 py-3.5", locked ? "text-ink-500" : "text-ink-950")}>
                              {names}
                              <span className="sr-only">{done ? tLine("stationDone") : locked ? tLine("stationLocked") : ""}</span>
                            </span>
                          )}
                        </span>
                      );

                      return (
                        <li key={u.id}>
                          {locked ? (
                            row
                          ) : (
                            <Link href={`/lesson/${u.id}`} className="block rounded-xl hover:bg-ink-50">
                              {row}
                            </Link>
                          )}
                        </li>
                      );
                    })}
                  </ol>
                  {levelDone && nextLevel && (
                    <p className="pb-6 text-body text-success-800">{t("levelCompleteNext", { next: nextLevel })}</p>
                  )}
                </>
              )}
            </section>
          );
        })}

        <footer className="py-8 flex flex-wrap gap-3">
          <Link href="/practice-lab" className="btn-primary">
            {t("practiceLab")}
          </Link>
          <Link href="/exam" className="btn-secondary">
            {t("mockExam")}
          </Link>
        </footer>
      </div>
    </>
  );
}
