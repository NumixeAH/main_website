import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["fr", "en"],
  defaultLocale: "fr",
  /** hreflang is set in page metadata + sitemap.xml (correct x-default with /fr). */
  alternateLinks: false,
});
