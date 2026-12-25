"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/routing";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Icon } from "@/components/ui/Icon";
import { getAchievements } from "@/application/achievements";

export default function AchievementsPage() {
  const t = useTranslations("achievements");
  const [items, setItems] = useState<{ id: string; unlocked: boolean }[]>([]);

  useEffect(() => {
    setItems(getAchievements());
  }, []);

  return (
    <div className="max-w-content mx-auto px-6 py-10 md:py-14">
      <h1 className="text-title font-serif text-ink-950 mb-2">{t("title")}</h1>
      <p className="text-body text-ink-600 mb-8 text-pretty">{t("subtitle")}</p>

      <ul className="space-y-3 mb-10">
        {items.map((a) => (
          <li key={a.id}>
            <Card className={a.unlocked ? "border-success-300" : ""}>
              <div className="flex items-center gap-4">
                <span
                  className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${
                    a.unlocked ? "bg-success-100 text-success-700" : "bg-ink-50 text-ink-400"
                  }`}
                >
                  <Icon name={a.unlocked ? "trophy" : "lock"} />
                </span>
                <p className={`flex-1 text-body font-semibold ${a.unlocked ? "text-ink-900" : "text-ink-500"}`}>
                  {t(`label_${a.id}`)}
                </p>
                <span className="text-caption text-ink-500">
                  {a.unlocked ? t("unlocked") : t("locked")}
                </span>
              </div>
            </Card>
          </li>
        ))}
      </ul>

      <Link href="/dashboard">
        <Button variant="ghost">{t("back")}</Button>
      </Link>
    </div>
  );
}
