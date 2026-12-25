"use client";

import { useEffect, useState } from "react";
import { useTranslations, useLocale } from "next-intl";
import { useRouter, Link } from "@/i18n/routing";
import { Icon, type IconName } from "@/components/ui/Icon";
import { ProgressRing } from "@/components/ui/ProgressRing";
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

export default function DashboardPage() {
  const t = useTranslations("dashboard");
  const tSections = useTranslations("sections");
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
  const percent = Math.round((doneCount / allUnits.length) * 100);
  const studiedToday = hasStudiedToday(profile);
  const dailyMinutes = profile.preferences.dailyMinutes;

  const stats: { label: string; value: string | number; icon: IconName; tone: string }[] = [
    { label: t("statStudyDays"), value: getCurrentStreak(profile), icon: "flame", tone: "bg-accent-50 text-accent-700" },
    { label: t("statUnits"), value: `${doneCount}/${allUnits.length}`, icon: "path", tone: "bg-brand-soft text-brand-text" },
    { label: t("statGoals"), value: profile.completedGoals.length, icon: "check", tone: "bg-success-50 text-success-700" },
  ];

  return (
    <div className="max-w-wide mx-auto px-4 sm:px-6 py-6 sm:py-10">
      <section className="brand-panel rounded-3xl p-6 sm:p-9 mb-5">
        <div className="flex items-start justify-between gap-6">
          <div className="min-w-0">
            <p className="text-body-sm text-white/80 mb-1">{t("greeting", { name: profile.displayName })}</p>
            <h1 className="text-title font-serif text-white mb-3">{t("title")}</h1>
            <p className="flex flex-wrap gap-2 text-caption">
              <span className="rounded-full bg-white/15 px-3 py-1">
                {studiedToday ? t("studiedToday") : t("notStudiedToday")}
              </span>
              {dailyMinutes ? (
                <span className="rounded-full bg-white/15 px-3 py-1">
                  {t("dailyTarget", { minutes: dailyMinutes })}
                </span>
              ) : null}
            </p>
          </div>
          <div className="hidden sm:block">
            <ProgressRing percent={percent} label={t("statReady")} />
          </div>
        </div>

        <div className="mt-6 rounded-2xl bg-surface-elevated text-ink-950 p-5 flex flex-col sm:flex-row sm:items-center gap-4">
          {nextUnit ? (
            <>
              <div className="flex-1 min-w-0">
                <p className="text-overline text-accent-700 mb-1">
                  {t("todayLesson")} · {nextUnit.level}
                </p>
                <h2 className="text-title-sm font-serif">{nextUnit.title[locale]}</h2>
                {locale !== "fr" && (
                  <p className="text-body-sm text-ink-500" lang="fr">
                    {nextUnit.title.fr}
                  </p>
                )}
              </div>
              <Link href={`/lesson/${nextUnit.id}`} className="btn-accent h-12 px-8 shrink-0">
                {t("startLesson")}
              </Link>
            </>
          ) : (
            <>
              <div className="flex-1 min-w-0">
                <h2 className="text-title-sm font-serif">{t("allUnitsDone")}</h2>
                <p className="text-body-sm text-ink-600">{t("allUnitsDoneBody")}</p>
              </div>
              <Link href="/exam" className="btn-accent h-12 px-8 shrink-0">
                {tSections("exam.title")}
              </Link>
            </>
          )}
        </div>
      </section>

      <div className="grid grid-cols-3 gap-3 sm:gap-4 mb-10">
        {stats.map((s) => (
          <div key={s.label} className="card p-4 sm:p-5 sm:ps-20">
            <span
              className={`inline-flex h-10 w-10 items-center justify-center rounded-xl mb-3 sm:mb-0 sm:absolute sm:start-5 sm:top-1/2 sm:-translate-y-1/2 ${s.tone}`}
            >
              <Icon name={s.icon} />
            </span>
            <p className="text-title-sm font-bold text-ink-950 tabular-nums">
              <span dir="ltr">{s.value}</span>
            </p>
            <p className="text-caption text-ink-500">{s.label}</p>
          </div>
        ))}
      </div>

      {SECTION_GROUPS.map((group) => (
        <section key={group.key} aria-labelledby={`group-${group.key}`} className="mb-9">
          <h2 id={`group-${group.key}`} className="text-title-sm font-serif text-ink-950 mb-4">
            {tSections(`groups.${group.key}`)}
          </h2>
          <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
            {group.items.map((item) => (
              <li key={item.key}>
                <Link href={item.href} className="card card-link flex h-full items-center gap-4 p-4 sm:p-5">
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-soft text-brand-text">
                    <Icon name={item.icon} />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-body font-bold text-ink-950">{tSections(`${item.key}.title`)}</span>
                    <span className="block text-body-sm text-ink-500">
                      {item.key === "vocabulary" && dueCount > 0
                        ? tSections("vocabulary.due", { count: dueCount })
                        : tSections(`${item.key}.body`)}
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}

      <button
        type="button"
        onClick={() => {
          if (!window.confirm(t("resetConfirm"))) return;
          clearLearner();
          router.push("/onboarding");
        }}
        className="min-h-11 text-caption text-ink-500 hover:text-ink-700"
      >
        {t("reset")}
      </button>
    </div>
  );
}
