"use client";

import { useEffect, useState } from "react";
import { useTranslations, useLocale } from "next-intl";
import { useRouter, Link } from "@/i18n/routing";
import { Icon } from "@/components/ui/Icon";
import { SectionArt, type ArtKey } from "@/components/illustrations/SectionArt";
import { LineBullet } from "@/components/course/LineBullet";
import { LineMap } from "@/components/course/LineMap";
import { getLine, shortTitle } from "@/components/course/lines";
import { SECTION_GROUPS } from "@/components/layout/sections";
import { getCurrentStreak, hasStudiedToday } from "@/application/motivation-store";
import { getStoredProfile, clearLearner } from "@/application/learner-store";
import { trackEvent } from "@/application/local-events";
import { countDueReviews } from "@/application/vocab-store";
import {
  getAllUnits,
  getNextUnit,
  isUnitComplete,
} from "@/domain/lessons/registry";
import type { LearnerProfile } from "@/domain/types";
import type { Locale } from "@/i18n/config";

/** The four things to practise most, as posters. */
const FEATURED: { key: ArtKey; href: string; color: string }[] = [
  { key: "vocabulary", href: "/vocabulary", color: "#ffcd1c" },
  { key: "listening", href: "/listening", color: "#6ec4e8" },
  { key: "speech", href: "/speech", color: "#f5934a" },
  { key: "exam", href: "/exam", color: "#6eca97" },
];

export default function DashboardPage() {
  const t = useTranslations("dashboard");
  const tSections = useTranslations("sections");
  const tLine = useTranslations("line");
  const locale = useLocale() as Locale;
  const router = useRouter();
  const [profile, setProfile] = useState<LearnerProfile | null>(null);
  const [dueCount, setDueCount] = useState(0);

  useEffect(() => {
    const p = getStoredProfile();
    if (!p) {
      router.replace("/onboarding");
      return;
    }
    if (!p.placementCompleted) {
      router.replace("/placement");
      return;
    }
    setProfile(p);
    setDueCount(countDueReviews());
    trackEvent("dashboard_view");
  }, [router]);

  if (!profile) {
    return (
      <div className="max-w-content mx-auto px-5 py-20 text-center">
        <p className="text-body text-ink-600 mb-4">
          {t("preparing")}
        </p>
        <div className="h-10 w-48 mx-auto bg-ink-100 rounded-2xl animate-pulse" />
      </div>
    );
  }

  const nextUnit = getNextUnit(profile);
  const allUnits = getAllUnits();
  const doneCount = allUnits.filter((u) => isUnitComplete(u, profile)).length;
  const studiedToday = hasStudiedToday(profile);
  const dailyMinutes = profile.preferences.dailyMinutes;
  const line = nextUnit ? getLine(nextUnit.level) : null;

  const stats = [
    { label: t("statUnits"), value: `${doneCount}/${allUnits.length}` },
    { label: t("statStudyDays"), value: getCurrentStreak(profile) },
    { label: t("statGoals"), value: profile.completedGoals.length },
  ];

  return (
    <>
      <section className="line-band">
        <div className="max-w-wide mx-auto px-4 sm:px-6 pt-7 sm:pt-10 pb-6">
          <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
            <h1 className="text-title sm:text-display-sm">{t("greeting", { name: profile.displayName })}</h1>
            <p className="text-body-sm text-white/80">
              {studiedToday ? t("studiedToday") : t("notStudiedToday")}
              {dailyMinutes ? ` · ${t("dailyTarget", { minutes: dailyMinutes })}` : ""}
            </p>
          </div>

          {nextUnit && line ? (
            <>
              <div className="station-plate mt-6 rounded-md px-6 py-7 sm:px-10 sm:py-9 flex flex-col sm:flex-row sm:items-center gap-6">
                <div className="flex-1 min-w-0">
                  <p className="flex items-center gap-3 text-body-sm text-white/85">
                    <LineBullet level={nextUnit.level} />
                    {tLine("direction", { terminus: line.terminus })}
                  </p>
                  <h2 className="mt-4 text-display-sm sm:text-display text-balance" lang="fr">
                    {shortTitle(nextUnit.title.fr)}
                  </h2>
                  {locale !== "fr" && <p className="mt-1 text-body-lg text-white/85">{nextUnit.title[locale]}</p>}
                </div>
                <Link href={`/lesson/${nextUnit.id}`} className="btn-accent h-14 px-9 text-body-lg shrink-0">
                  {t("startLesson")}
                </Link>
              </div>
              <LineMap level={nextUnit.level} currentId={nextUnit.id} profile={profile} />
            </>
          ) : (
            <div className="station-plate mt-6 rounded-md px-6 py-9 sm:px-10">
              <h2 className="text-display-sm">{t("allUnitsDone")}</h2>
              <p className="mt-1 mb-6 text-body-lg text-white/85">{t("allUnitsDoneBody")}</p>
              <Link href="/exam" className="btn-accent">
                {tSections("exam.title")}
              </Link>
            </div>
          )}
        </div>
      </section>

      <div className="max-w-wide mx-auto px-4 sm:px-6">
        <dl className="grid grid-cols-3 divide-x rtl:divide-x-reverse divide-ink-150 border-b border-ink-150 py-7">
          {stats.map((s) => (
            <div key={s.label} className="flex flex-col-reverse px-3 sm:px-8 first:ps-0">
              <dt className="text-caption sm:text-body-sm text-ink-500">{s.label}</dt>
              <dd className="text-title sm:text-display-sm text-ink-950 tabular-nums">
                <span dir="ltr">{s.value}</span>
              </dd>
            </div>
          ))}
        </dl>

        <section aria-labelledby="practise" className="pt-10">
          <h2 id="practise" className="text-title text-ink-950 mb-5">
            {t("practiseTitle")}
          </h2>
          <ul className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            {FEATURED.map((f) => (
              <li key={f.key}>
                <Link
                  href={f.href}
                  className="group flex h-full min-h-[15rem] sm:min-h-[18rem] flex-col overflow-hidden rounded-2xl p-4 sm:p-5 text-[#0b1533]"
                  style={{ background: f.color }}
                >
                  <span className="text-body-lg sm:text-title-sm font-bold">{tSections(`${f.key}.title`)}</span>
                  <span className="text-caption sm:text-body-sm">
                    {f.key === "vocabulary" && dueCount > 0
                      ? tSections("vocabulary.due", { count: dueCount })
                      : tSections(`${f.key}.body`)}
                  </span>
                  <SectionArt
                    name={f.key}
                    className="mt-auto -mb-8 w-full max-w-[13rem] self-center pt-3 transition-transform duration-200 group-hover:-translate-y-1.5"
                  />
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <div className="grid md:grid-cols-3 gap-x-10 gap-y-8 pt-12 pb-10">
          {SECTION_GROUPS.map((group) => (
            <section key={group.key} aria-labelledby={`group-${group.key}`}>
              <h2 id={`group-${group.key}`} className="text-title-sm text-ink-950 pb-3 border-b-4 border-ink-950">
                {tSections(`groups.${group.key}`)}
              </h2>
              <ul>
                {group.items
                  .filter((item) => !FEATURED.some((f) => f.key === item.key))
                  .map((item) => (
                    <li key={item.key} className="border-b border-ink-150">
                      <Link href={item.href} className="group flex items-center gap-4 py-3.5">
                        <Icon name={item.icon} className="h-6 w-6 shrink-0 text-brand-text" />
                        <span className="min-w-0 flex-1">
                          <span className="block text-body font-semibold text-ink-950 group-hover:text-brand-text group-hover:underline underline-offset-4">
                            {tSections(`${item.key}.title`)}
                          </span>
                          <span className="block text-caption text-ink-500">{tSections(`${item.key}.body`)}</span>
                        </span>
                      </Link>
                    </li>
                  ))}
              </ul>
            </section>
          ))}
        </div>

        <button
          type="button"
          onClick={() => {
            if (!window.confirm(t("resetConfirm"))) return;
            clearLearner();
            router.push("/onboarding");
          }}
          className="min-h-11 mb-8 text-caption text-ink-500 underline underline-offset-4 hover:text-ink-800"
        >
          {t("reset")}
        </button>
      </div>
    </>
  );
}
