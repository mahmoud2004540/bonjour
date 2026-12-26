"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/routing";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { SectionArt, type ArtKey } from "@/components/illustrations/SectionArt";
import { getAllTeacherSessions, type TeacherTrack } from "@/domain/teacher/sessions";

const TRACKS: { track: TeacherTrack; art: ArtKey; color: string }[] = [
  { track: "reading", art: "reading", color: "#6eca97" },
  { track: "listening", art: "listening", color: "#6ec4e8" },
  { track: "writing", art: "writing", color: "#e2a3df" },
  { track: "vocab", art: "vocabulary", color: "#ffcd1c" },
];

export default function TeacherHubPage() {
  const t = useTranslations("teacher");
  const sessions = getAllTeacherSessions();

  return (
    <div className="max-w-content mx-auto px-6 py-16">
      <h1 className="text-title font-serif text-ink-950 mb-3">{t("title")}</h1>
      <p className="text-body text-ink-600 mb-2 text-pretty max-w-2xl">{t("subtitle")}</p>
      <p className="text-body-sm text-ink-500 mb-6 text-pretty max-w-2xl">{t("coachNote")}</p>

      <Card className="mb-8 border-accent-200">
        <h2 className="text-title-sm font-serif mb-2">
          {t("speechTitle")}
        </h2>
        <p className="text-body-sm text-ink-600 mb-4 text-pretty">
          {t("speechBody")}
        </p>
        <Link href="/speech">
          <Button variant="accent" size="sm">
            {t("openSpeech")}
          </Button>
        </Link>
      </Card>

      <ul className="grid grid-cols-2 gap-3 sm:gap-4 mb-12">
        {TRACKS.map(({ track, art, color }) => (
          <li key={track}>
            <Link
              href={`/teacher/${track}`}
              className="group flex h-full min-h-[16rem] flex-col overflow-hidden rounded-2xl p-4 sm:p-5 text-[#0b1533]"
              style={{ background: color }}
            >
              <h2 className="text-body-lg sm:text-title-sm font-bold">{t(`track_${track}`)}</h2>
              <p className="text-caption sm:text-body-sm">{t(`trackBody_${track}`)}</p>
              <p className="text-caption">
                {t("sessionCount", { count: sessions.filter((s) => s.track === track).length })}
              </p>
              <SectionArt
                name={art}
                className="mt-auto -mb-8 w-full max-w-[13rem] self-center pt-3 transition-transform duration-200 group-hover:-translate-y-1.5"
              />
            </Link>
          </li>
        ))}
      </ul>

      <div className="flex flex-wrap gap-3">
        <Link href="/path">
          <Button variant="secondary">{t("toPath")}</Button>
        </Link>
        <Link href="/dashboard">
          <Button variant="ghost">{t("toDashboard")}</Button>
        </Link>
      </div>
    </div>
  );
}
