"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { Link, useRouter } from "@/i18n/routing";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { LineBullet } from "@/components/course/LineBullet";
import { getLine } from "@/components/course/lines";
import { getAllExamBlueprints } from "@/domain/exam/catalog";
import {
  getUnitsByLevel,
  isUnitComplete,
} from "@/domain/lessons/registry";
import { getStoredProfile } from "@/application/learner-store";
import type { LearnerProfile } from "@/domain/types";

export default function ExamHubPage() {
  const t = useTranslations("exam");
  const router = useRouter();
  const [profile, setProfile] = useState<LearnerProfile | null>(null);

  useEffect(() => {
    const p = getStoredProfile();
    if (!p) {
      router.replace("/onboarding");
      return;
    }
    setProfile(p);
  }, [router]);

  if (!profile) {
    return (
      <div className="max-w-content mx-auto px-6 py-20">
        <div className="h-8 w-48 bg-ink-100 rounded animate-pulse" />
      </div>
    );
  }

  const levels = getAllExamBlueprints();

  return (
    <div className="max-w-content mx-auto px-6 py-16">
      <h1 className="text-title font-serif text-ink-950 mb-3">{t("title")}</h1>
      <p className="text-body text-ink-600 mb-4 text-pretty max-w-2xl">{t("subtitle")}</p>

      <Card className="mb-8 border-accent-200 bg-accent-50/40">
        <p className="text-body-sm text-ink-800 text-pretty mb-2">{t("honestTitle")}</p>
        <p className="text-body-sm text-ink-600 text-pretty">{t("honestBody")}</p>
      </Card>

      <ul className="mb-10 border-t border-ink-150">
        {levels.map((bp) => {
          const units = getUnitsByLevel(bp.level);
          const doneCount = units.filter((u) => isUnitComplete(u, profile)).length;
          const done = units.length > 0 && doneCount === units.length;
          const progress = units.length === 0 ? 0 : Math.round((doneCount / units.length) * 100);

          return (
            <li key={bp.level} className="border-b border-ink-150">
              <Link
                href={`/exam/${bp.level}`}
                aria-label={`${t("openLevel")} — ${bp.officialName}`}
                className="group flex items-center gap-4 sm:gap-5 py-5"
              >
                <LineBullet level={bp.level} className="h-14 w-14 text-lg" />
                <span className="flex-1 min-w-0">
                  <span className="flex flex-wrap items-baseline justify-between gap-x-4">
                    <span className="text-title-sm font-bold text-ink-950 group-hover:underline underline-offset-4" dir="ltr">
                      {bp.officialName}
                    </span>
                    <span className="text-body-sm text-ink-500">{t("duration", { min: bp.durationMinutes })}</span>
                  </span>
                  <span className="mt-2 block h-2 rounded-full bg-ink-100 overflow-hidden" aria-hidden="true">
                    <span
                      className="block h-full rounded-full"
                      style={{ width: `${progress}%`, background: getLine(bp.level).color }}
                    />
                  </span>
                  <span className="mt-1.5 block text-caption text-ink-500">
                    {done ? t("readyBadge") : t("prepBadge", { pct: progress })}
                  </span>
                </span>
              </Link>
            </li>
          );
        })}
      </ul>

      <div className="flex flex-wrap gap-3">
        <Link href="/path">
          <Button variant="secondary">{t("toPath")}</Button>
        </Link>
        <Link href="/teacher">
          <Button variant="ghost">{t("toTeacher")}</Button>
        </Link>
      </div>
    </div>
  );
}
