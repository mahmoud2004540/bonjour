"use client";

import { useTranslations } from "next-intl";
import { StationScene } from "@/components/illustrations/StationScene";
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
  const tBrand = useTranslations("brand");
  return (
    <div className="grid lg:grid-cols-[1.1fr_1fr] lg:min-h-[calc(100dvh-4.25rem)]">
      <div className="relative h-60 sm:h-80 lg:h-auto overflow-hidden bg-[#cfd9e6]">
        <StationScene className="absolute inset-0 h-full w-full" />
      </div>
      <div className="flex items-center px-4 sm:px-8 py-8 lg:py-12">
        <div className="w-full max-w-md mx-auto">
          <p className="font-serif text-display-sm sm:text-display text-ink-950 text-balance">{tBrand("tagline")}</p>
          <p className="mt-2 mb-8 text-body-lg text-ink-600 text-pretty">{tBrand("lead")}</p>
          <h1 className="text-title-sm text-ink-950">{title}</h1>
          {subtitle && <p className="text-body-sm text-ink-600 text-pretty">{subtitle}</p>}
          <div className="mt-4">{children}</div>
          {footer && <div className="mt-6 space-y-2 text-body-sm text-ink-600">{footer}</div>}
        </div>
      </div>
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
