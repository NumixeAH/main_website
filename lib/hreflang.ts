import { routing } from "@/i18n/routing";
import { getSiteUrl } from "@/lib/site-url";

/** Path after locale, e.g. "" or "/projects/foo". */
export function localizedUrl(locale: string, pathAfterLocale: string): string {
  const base = getSiteUrl();
  return `${base}/${locale}${pathAfterLocale}`;
}

/** hreflang map for metadata and sitemap (x-default → default locale URL). */
export function hreflangLanguages(pathAfterLocale: string): Record<string, string> {
  const languages: Record<string, string> = {
    "x-default": localizedUrl(routing.defaultLocale, pathAfterLocale),
  };
  for (const locale of routing.locales) {
    languages[locale] = localizedUrl(locale, pathAfterLocale);
  }
  return languages;
}
