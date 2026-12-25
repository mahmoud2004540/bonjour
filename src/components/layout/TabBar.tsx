"use client";

import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/routing";
import { Icon } from "@/components/ui/Icon";
import { cn } from "@/lib/utils";
import { isPublicPath } from "@/lib/routes";
import { ALL_SECTIONS, TAB_SECTIONS } from "./sections";

/** Pages where the learner is mid-task (or not set up yet): no tab bar. */
const FOCUS = ["/onboarding", "/placement", "/lesson/", "/learn/", "/practice-lab", "/exam/", "/teacher/session/", "/scenarios"];

/** Phone navigation: the main sections one tap away. */
export function TabBar() {
  const pathname = usePathname();
  const t = useTranslations("nav");
  const tSections = useTranslations("sections");

  if (pathname === "/" || isPublicPath(pathname) || FOCUS.some((p) => pathname.startsWith(p))) return null;

  const tabs = [
    { key: "home", href: "/dashboard", icon: "home" as const, label: t("home") },
    ...TAB_SECTIONS.map((key) => {
      const s = ALL_SECTIONS.find((x) => x.key === key)!;
      return { key: s.key, href: s.href, icon: s.icon, label: tSections(`${s.key}.title`) };
    }),
  ];

  return (
    <>
      {/* Keeps the end of the page clear of the fixed bar */}
      <div className="h-20 md:hidden" aria-hidden="true" />
      <nav
        aria-label={t("tabs")}
        className="md:hidden fixed inset-x-0 bottom-0 z-40 border-t border-ink-100 bg-surface/95 backdrop-blur pb-[env(safe-area-inset-bottom)]"
      >
        <ul className="grid grid-cols-5">
          {tabs.map((tab) => {
            const active = pathname === tab.href || pathname.startsWith(`${tab.href}/`);
            return (
              <li key={tab.key}>
                <Link
                  href={tab.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "flex h-16 flex-col items-center justify-center gap-1 px-0.5 text-center text-[0.6875rem] leading-tight font-semibold",
                    active ? "text-brand-text" : "text-ink-500"
                  )}
                >
                  <Icon name={tab.icon} className="h-[1.375rem] w-[1.375rem]" />
                  {tab.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </>
  );
}
