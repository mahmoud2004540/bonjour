"use client";

import { useTranslations } from "next-intl";
import { Card } from "@/components/ui/Card";
import { Icon } from "@/components/ui/Icon";
import type { AuthErrorCode } from "@/application/auth";

export function AuthShell({
  title,
  subtitle,
  children,
  footer,
}: {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
}) {
  return (
    <div className="max-w-wide mx-auto px-4 sm:px-6 py-8 md:py-14 grid lg:grid-cols-2 gap-8 lg:gap-14 items-center">
      <div className="w-full max-w-md mx-auto">
        <h1 className="text-title font-serif text-ink-950 mb-2">{title}</h1>
        {subtitle && <p className="text-body text-ink-600 mb-6 text-pretty">{subtitle}</p>}
        <Card>{children}</Card>
        {footer && <div className="mt-6 space-y-2 text-body-sm text-ink-600">{footer}</div>}
      </div>
      <BrandPanel />
    </div>
  );
}

export function Field({
  id,
  label,
  type = "text",
  value,
  onChange,
  autoComplete,
  hint,
  disabled,
}: {
  id: string;
  label: string;
  type?: string;
  value: string;
  onChange: (v: string) => void;
  autoComplete?: string;
  hint?: string;
  disabled?: boolean;
}) {
  return (
    <div className="mb-4">
      <label htmlFor={id} className="block text-sm font-semibold text-ink-800 mb-1.5">
        {label}
      </label>
      <input
        id={id}
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        autoComplete={autoComplete}
        disabled={disabled}
        aria-describedby={hint ? `${id}-hint` : undefined}
        className="input-field"
        dir={type === "email" || type === "password" ? "ltr" : undefined}
        required
      />
      {hint && (
        <p id={`${id}-hint`} className="mt-1 text-caption text-ink-500">
          {hint}
        </p>
      )}
    </div>
  );
}

export function AuthError({ code }: { code: AuthErrorCode | "mismatch" | null }) {
  const t = useTranslations("auth");
  if (!code) return null;
  return (
    <p role="alert" className="mb-4 rounded-xl border border-accent-300 bg-accent-50 px-4 py-3 text-body-sm text-accent-800">
      {t(`error_${code}`)}
    </p>
  );
}

/** What Bonjour is, beside the form: the sign-in screen is the first page visitors see. */
function BrandPanel() {
  const t = useTranslations("brand");
  return (
    <aside className="brand-panel rounded-3xl p-7 sm:p-10 lg:order-first">
      <p className="bonjour-animate font-serif text-display md:text-display-xl text-white" lang="fr">
        Bonjour !
      </p>
      <p className="mt-2 text-title-sm font-bold text-white">{t("tagline")}</p>
      <p className="mt-2 text-body text-white/80 text-pretty">{t("lead")}</p>

      <div className="mt-7 rounded-2xl bg-white/10 border border-white/15 p-4">
        <p className="text-caption text-white/75 mb-3">{t("situation")}</p>
        <div className="space-y-2 text-body-sm" lang="fr" dir="ltr">
          <p className="w-fit max-w-[85%] rounded-2xl rounded-bl-md bg-white text-[#0a1437] px-4 py-2.5">
            Bonjour ! Vous désirez ?
          </p>
          <p className="w-fit max-w-[85%] ml-auto rounded-2xl rounded-br-md bg-accent-600 text-white px-4 py-2.5">
            Un café, s’il vous plaît.
          </p>
        </div>
      </div>

      <ul className="mt-7 space-y-3">
        {(["p1", "p2", "p3"] as const).map((k) => (
          <li key={k} className="flex items-center gap-3 text-body text-white">
            <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white/15">
              <Icon name="check" className="h-4 w-4" />
            </span>
            {t(k)}
          </li>
        ))}
      </ul>
    </aside>
  );
}
