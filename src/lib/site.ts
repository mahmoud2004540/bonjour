/** Where the static site is served (GitHub Pages project path). */
export const BASE_PATH = "/bonjour";

/** Interface language the visitor chose, read by the start page. */
export const LOCALE_KEY = "bonjour_locale";

/** Origin of the published site, for social previews and canonical links. */
export const SITE_ORIGIN = "https://mahmoud2004540.github.io";

/** Absolute URL of a page on this site, for links sent by email. */
export function siteUrl(locale: string, path: string): string {
  const origin = typeof window === "undefined" ? "" : window.location.origin;
  return `${origin}${BASE_PATH}/${locale}${path}`;
}
