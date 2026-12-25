"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { BASE_PATH } from "@/lib/site";
import { defaultLocale, isRtl, isValidLocale, type Locale } from "@/i18n/config";

/** Served as 404.html for every unknown address, so it carries its own three-language text. */
const COPY: Record<Locale, { title: string; body: string; cta: string }> = {
  en: {
    title: "Page not found",
    body: "This link does not lead anywhere. Let’s get you back to your lessons.",
    cta: "Back to Bonjour",
  },
  fr: {
    title: "Page introuvable",
    body: "Ce lien ne mène nulle part. Revenons à vos leçons.",
    cta: "Retour à Bonjour",
  },
  ar: {
    title: "الصفحة مش موجودة",
    body: "الرابط ده مش بيوصّل لحاجة. يلا نرجع لدروسك.",
    cta: "ارجع لبونجور",
  },
};

export default function RootNotFound() {
  const [locale, setLocale] = useState<Locale>(defaultLocale);

  useEffect(() => {
    const first = window.location.pathname.replace(BASE_PATH, "").split("/")[1] ?? "";
    if (!isValidLocale(first)) return;
    setLocale(first);
    document.documentElement.lang = first;
    document.documentElement.dir = isRtl(first) ? "rtl" : "ltr";
  }, []);

  const c = COPY[locale];
  return (
    <main className="min-h-screen flex items-center justify-center p-6">
      <div className="max-w-md text-center">
        <p className="font-serif text-display-xl text-brand-text" lang="fr" dir="ltr">
          404
        </p>
        <h1 className="text-title font-serif text-ink-950 mt-2 mb-3">{c.title}</h1>
        <p className="text-body text-ink-600 mb-8 text-pretty">{c.body}</p>
        <Link href={`/${locale}/`} className="btn-accent h-12 px-8">
          {c.cta}
        </Link>
      </div>
    </main>
  );
}
