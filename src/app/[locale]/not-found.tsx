import { useTranslations } from "next-intl";
import { Link } from "@/i18n/routing";

export default function NotFound() {
  const t = useTranslations("common");
  return (
    <div className="max-w-content mx-auto px-6 py-24 text-center">
      <h1 className="text-title font-serif text-ink-950 mb-3">{t("notFoundTitle")}</h1>
      <p className="text-body text-ink-600 mb-8">{t("notFoundBody")}</p>
      <Link href="/" className="btn-accent">
        {t("notFoundCta")}
      </Link>
    </div>
  );
}
