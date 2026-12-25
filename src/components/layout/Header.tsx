"use client";

import { useEffect, useState } from "react";
import { useTranslations, useLocale } from "next-intl";
import { Link, usePathname, useRouter } from "@/i18n/routing";
import { locales, localeShortNames, type Locale } from "@/i18n/config";
import { LOCALE_KEY } from "@/lib/site";
import { cn } from "@/lib/utils";
import { useAuth } from "@/components/auth/AuthGate";
import { Icon } from "@/components/ui/Icon";
import { isPublicPath } from "@/lib/routes";
import { getStoredProfile } from "@/application/learner-store";
import { ALL_SECTIONS, SECTION_GROUPS, TOP_SECTIONS } from "./sections";

const MARKETING_LINKS: {
  href: string;
  labelKey: "about" | "scenarios";
}[] = [
  { href: "/about", labelKey: "about" },
  { href: "/scenarios", labelKey: "scenarios" },
];

export function Header() {
  const t = useTranslations("nav");
  const tSections = useTranslations("sections");
  const locale = useLocale() as Locale;
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const { configured, session, signOut } = useAuth();
  // With accounts on, a visitor who is not signed in is sent to sign-in first.
  const needsSignIn = configured && !session;

  // Someone who already has a profile must never be offered "Start now":
  // onboarding is only for new learners.
  const [hasProfile, setHasProfile] = useState(false);

  const isSetup =
    pathname === "/" || pathname.startsWith("/onboarding") || pathname.startsWith("/placement");
  const inApp = !isSetup && !isPublicPath(pathname) && (hasProfile || pathname !== "/scenarios");

  // On every page change: close the menu and look again for a profile
  useEffect(() => {
    setOpen(false);
    setHasProfile(Boolean(getStoredProfile()?.placementCompleted));
  }, [pathname]);

  // Escape key
  useEffect(() => {
    if (!open) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  function switchLocale(nextLocale: string) {
    try {
      localStorage.setItem(LOCALE_KEY, nextLocale);
    } catch {
      /* storage unavailable: the choice lasts for this visit */
    }
    router.replace(pathname, { locale: nextLocale });
    setOpen(false);
  }

  const menuLabel = t("menu");
  const closeLabel = t("close");

  return (
    <header className="sticky top-0 z-50 bg-surface/95 backdrop-blur-xl shadow-[0_1px_0_rgb(var(--ink-100))]">
      <div className="tricolore" aria-hidden="true" />
      <div className="max-w-wide mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
        {/* Burger — mobile */}
        <button
          type="button"
          className={cn(inApp ? "lg:hidden" : "md:hidden", "flex h-11 w-11 items-center justify-center rounded-xl border-2 border-ink-200 bg-surface-elevated text-ink-950")}
          aria-expanded={open}
          aria-controls="site-menu"
          aria-label={open ? closeLabel : menuLabel}
          onClick={() => setOpen((v) => !v)}
        >
          <span className="sr-only">{open ? closeLabel : menuLabel}</span>
          <span className="flex flex-col gap-1.5 w-5" aria-hidden>
            <span
              className={cn(
                "block h-0.5 w-full bg-ink-950 rounded transition-transform origin-center",
                open && "translate-y-2 rotate-45"
              )}
            />
            <span
              className={cn(
                "block h-0.5 w-full bg-ink-950 rounded transition-opacity",
                open && "opacity-0"
              )}
            />
            <span
              className={cn(
                "block h-0.5 w-full bg-ink-950 rounded transition-transform origin-center",
                open && "-translate-y-2 -rotate-45"
              )}
            />
          </span>
        </button>

        <Link
          href={inApp || hasProfile ? "/dashboard" : "/"}
          className="group flex items-center gap-2.5 text-ink-950 hover:text-ink-800 transition-colors shrink-0"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-brand text-white font-serif text-lg group-hover:bg-accent-600 transition-colors duration-200" lang="fr">
            B
          </span>
          <span className="font-serif text-[1.35rem]" lang="fr">
            Bonjour
          </span>
        </Link>

        {/* Desktop nav */}
        {inApp ? (
          <nav
            className="hidden lg:flex items-center gap-1 rounded-2xl bg-ink-50 p-1 border border-ink-100"
            aria-label={t("learnSections")}
          >
            {ALL_SECTIONS.filter((l) => TOP_SECTIONS.includes(l.key)).map((link) => {
              const active =
                pathname === link.href || pathname.startsWith(link.href + "/");
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "px-3.5 py-2 text-sm font-semibold rounded-xl transition-all",
                    active
                      ? "bg-brand text-white shadow-md"
                      : "text-ink-600 hover:text-ink-950 hover:bg-surface-elevated"
                  )}
                >
                  {tSections(`${link.key}.title`)}
                </Link>
              );
            })}
          </nav>
        ) : (
          <nav className="hidden md:flex items-center gap-5" aria-label={t("menu")}>
            {MARKETING_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-semibold text-ink-500 hover:text-ink-900"
              >
                {t(link.labelKey)}
              </Link>
            ))}
          </nav>
        )}

        <div className="flex items-center gap-2 sm:gap-3">
          <div
            className="hidden sm:flex items-center gap-0.5 rounded-xl bg-ink-50 p-1 border border-ink-100"
            role="group"
            aria-label={t("interfaceLanguage")}
          >
            {locales.map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => switchLocale(code)}
                className={cn(
                  "px-2.5 py-1.5 text-[0.7rem] font-bold rounded-lg transition-all",
                  locale === code
                    ? "bg-brand text-white shadow-sm"
                    : "text-ink-500 hover:text-ink-900"
                )}
              >
                {localeShortNames[code]}
              </button>
            ))}
          </div>

          {session && (
            <button
              type="button"
              onClick={() => void signOut()}
              className="hidden lg:inline-flex items-center h-11 px-3 rounded-xl text-sm font-semibold text-ink-600 hover:text-ink-950"
              title={t("signedInAs", { email: session.user.email ?? "" })}
            >
              {t("signOut")}
            </button>
          )}
          <Link
            href={needsSignIn ? "/sign-in" : inApp || hasProfile ? "/dashboard" : "/onboarding"}
            className="hidden sm:inline-flex items-center h-11 px-4 sm:px-5 rounded-xl bg-accent-600 text-white text-sm font-bold hover:brightness-95 transition-all"
          >
            {needsSignIn ? t("signIn") : inApp || hasProfile ? t("myDashboard") : t("getStarted")}
          </Link>
        </div>
      </div>

      {/* Mobile drawer */}
      {open && (
        <>
          <button
            type="button"
            className={cn("fixed inset-0 z-40 bg-ink-950/40", inApp ? "lg:hidden" : "md:hidden")}
            aria-label={closeLabel}
            onClick={() => setOpen(false)}
          />
          <div
            id="site-menu"
            className={cn("absolute inset-x-0 top-full z-50 max-h-[calc(100dvh-4.25rem)] overflow-y-auto border-b border-ink-200 bg-surface-elevated shadow-2xl", inApp ? "lg:hidden" : "md:hidden")}
            role="dialog"
            aria-modal="true"
            aria-label={menuLabel}
          >
            <div className="max-w-wide mx-auto px-4 py-4 space-y-1">
              {inApp ? (
                <>
                  <MenuLink href="/dashboard" active={pathname === "/dashboard"} onClick={() => setOpen(false)}>
                    <Icon name="home" className="h-5 w-5 shrink-0" />
                    {t("myDashboard")}
                  </MenuLink>
                  {SECTION_GROUPS.map((group) => (
                    <div key={group.key}>
                      <p className="text-caption font-bold text-ink-400 px-3 pt-3 pb-1">
                        {tSections(`groups.${group.key}`)}
                      </p>
                      <div className="grid grid-cols-2 gap-1">
                        {group.items.map((item) => (
                          <MenuLink
                            key={item.key}
                            href={item.href}
                            active={pathname === item.href || pathname.startsWith(`${item.href}/`)}
                            onClick={() => setOpen(false)}
                          >
                            <Icon name={item.icon} className="h-5 w-5 shrink-0" />
                            {tSections(`${item.key}.title`)}
                          </MenuLink>
                        ))}
                      </div>
                    </div>
                  ))}
                </>
              ) : (
                MARKETING_LINKS.map((m) => (
                  <MenuLink key={m.href} href={m.href} active={pathname === m.href} onClick={() => setOpen(false)}>
                    {t(m.labelKey)}
                  </MenuLink>
                ))
              )}

              {!inApp && (
                <Link
                  href={needsSignIn ? "/sign-in" : hasProfile ? "/dashboard" : "/onboarding"}
                  onClick={() => setOpen(false)}
                  className="block rounded-2xl px-4 py-3.5 text-body font-bold bg-accent-600 text-white text-center mt-2"
                >
                  {needsSignIn ? t("signIn") : hasProfile ? t("myDashboard") : t("getStarted")}
                </Link>
              )}

              {session && (
                <div className="pt-3 mt-2 border-t border-ink-100 px-3">
                  <p className="text-caption text-ink-500 mb-2 break-all">
                    {t("signedInAs", { email: session.user.email ?? "" })}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setOpen(false);
                      void signOut();
                    }}
                    className="w-full min-h-11 rounded-xl border-2 border-ink-200 text-body-sm font-bold text-ink-800"
                  >
                    {t("signOut")}
                  </button>
                </div>
              )}

              <div className="pt-3 mt-2 border-t border-ink-100">
                <p className="text-caption font-bold text-ink-400 px-3 mb-2">
                  {t("interfaceLanguage")}
                </p>
                <div className="flex gap-2 px-2">
                  {locales.map((code) => (
                    <button
                      key={code}
                      type="button"
                      onClick={() => switchLocale(code)}
                      className={cn(
                        "flex-1 py-3 rounded-xl text-sm font-bold border-2",
                        locale === code
                          ? "bg-brand text-white border-brand"
                          : "bg-surface-elevated text-ink-700 border-ink-200"
                      )}
                    >
                      {localeShortNames[code]}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </header>
  );
}

function MenuLink({
  href,
  active,
  onClick,
  children,
}: {
  href: string;
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      onClick={onClick}
      aria-current={active ? "page" : undefined}
      className={cn(
        "flex items-center gap-2.5 min-h-12 rounded-xl px-3 py-2 text-body-sm font-semibold transition-colors",
        active ? "bg-brand text-white" : "text-ink-800 hover:bg-ink-50"
      )}
    >
      {children}
    </Link>
  );
}
