import type { MetadataRoute } from "next";
import { routing } from "@/i18n/routing";
import { projects } from "@/lib/projects";
import { getAppSlugsWithPrivacy } from "@/lib/privacy-docs";
import { deleteAccountAppSlugs } from "@/lib/delete-account-apps";
import { hreflangLanguages, localizedUrl } from "@/lib/hreflang";

type SitemapPath = {
  pathAfterLocale: string;
  changeFrequency: NonNullable<MetadataRoute.Sitemap[0]["changeFrequency"]>;
  priority: number;
};

function collectPaths(): SitemapPath[] {
  const paths: SitemapPath[] = [
    { pathAfterLocale: "", changeFrequency: "weekly", priority: 1 },
  ];

  for (const p of projects) {
    paths.push({
      pathAfterLocale: `/projects/${p.slug}`,
      changeFrequency: "monthly",
      priority: 0.8,
    });
  }

  paths.push({
    pathAfterLocale: "/privacy",
    changeFrequency: "monthly",
    priority: 0.5,
  });

  for (const slug of getAppSlugsWithPrivacy()) {
    paths.push({
      pathAfterLocale: `/privacy/${slug}`,
      changeFrequency: "monthly",
      priority: 0.4,
    });
  }

  for (const slug of deleteAccountAppSlugs) {
    paths.push({
      pathAfterLocale: `/privacy/${slug}/delete-account`,
      changeFrequency: "yearly",
      priority: 0.3,
    });
  }

  return paths;
}

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = collectPaths();
  const lastModified = new Date();
  const items: MetadataRoute.Sitemap = [];

  for (const { pathAfterLocale, changeFrequency, priority } of paths) {
    for (const locale of routing.locales) {
      items.push({
        url: localizedUrl(locale, pathAfterLocale),
        lastModified,
        changeFrequency,
        priority,
        alternates: { languages: hreflangLanguages(pathAfterLocale) },
      });
    }
  }

  return items;
}
