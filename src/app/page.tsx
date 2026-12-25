import Link from "next/link";
import { BASE_PATH, LOCALE_KEY } from "@/lib/site";
import { defaultLocale, localeNames, locales } from "@/i18n/config";

/** Chosen language first, then the browser's languages, then the default. */
const REDIRECT_SCRIPT = `(function(){var L=${JSON.stringify(locales)},l;try{l=localStorage.getItem(${JSON.stringify(LOCALE_KEY)})}catch(e){}
if(L.indexOf(l)<0){l=(navigator.languages||[navigator.language]).map(function(x){return String(x).slice(0,2).toLowerCase()}).filter(function(x){return L.indexOf(x)>=0})[0]}
location.replace(${JSON.stringify(BASE_PATH)}+"/"+(l||${JSON.stringify(defaultLocale)})+"/")})()`;

/** Static hosting has no server redirect: pick the language in the browser. */
export default function RootPage() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center gap-6 p-6">
      <script dangerouslySetInnerHTML={{ __html: REDIRECT_SCRIPT }} />
      <p className="font-serif text-display text-ink-950">Bonjour</p>
      <nav className="flex gap-3">
        {locales.map((l) => (
          <Link key={l} href={`/${l}/`} lang={l} className="btn-secondary">
            {localeNames[l]}
          </Link>
        ))}
      </nav>
    </main>
  );
}
