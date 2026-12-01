export type ProjectStatus = "completed" | "in_progress";

/** Translation key suffix under projects.category_* */
export type ProjectCategory = "ecommerce" | "mobile" | "web" | "pwa" | "site";

/** How the cover visual is rendered (home showcase and project page hero). */
export type ProjectCover = "browser" | "phones" | "abstract";

export interface Project {
  slug: string;
  translationKey: string;
  status: ProjectStatus;
  category: ProjectCategory;
  /** Accent color used for the showcase card glow and cover. */
  color: string;
  cover: ProjectCover;
  tech: string[];
  /** Optional: number of feature_1, feature_2, ... keys in messages for this project. */
  featuresCount?: number;
  /** Optional external links (e.g. live site, demo). Label keys are in messages under project_page.visit_site etc. */
  links?: { labelKey: string; url?: string; comingSoon?: boolean }[];
  /** Screenshot paths under public/ (e.g. "/projects/ecommerce-configurator/1.jpg"). Put files in public/projects/<slug>/ */
  images?: string[];
  /** If set, links to the app-specific privacy policy at /privacy/[this slug] (must exist in lib/privacy-docs). */
  privacySlug?: string;
}

export const projects: Project[] = [
  {
    slug: "ecommerce-configurator",
    translationKey: "ecommerce",
    status: "completed",
    category: "ecommerce",
    color: "#6366F1",
    cover: "browser",
    tech: ["Next.js", "React", "TypeScript", "SVG", "Node.js", "Shopify"],
    links: [
      { labelKey: "visit_site", url: "https://www.smitsdecals.be/" },
      { labelKey: "view_svg_demo", url: "https://demo-svg-configurator.sparkixe.com/" },
    ],
    images: ["/projects/ecommerce-configurator/1.jpg"],
  },
  {
    slug: "cocktail-app",
    translationKey: "cocktail",
    status: "completed",
    category: "mobile",
    color: "#EC4899",
    cover: "phones",
    tech: ["Flutter","C#", "NoSQL"],
    featuresCount: 6,
    images: ["/projects/cocktail-app/1.png",
      "/projects/cocktail-app/2.png",
      "/projects/cocktail-app/3.png",
      "/projects/cocktail-app/4.png",
      "/projects/cocktail-app/5.png",
      "/projects/cocktail-app/6.png",
      "/projects/cocktail-app/7.png"],
    privacySlug: "cocktail-app",
    links: [
      {
        labelKey: "play_store",
        url: "https://play.google.com/store/apps/details?id=com.villapero.shakeit",
      },
      { labelKey: "app_store", comingSoon: true },
    ],
  },
  {
    slug: "budo-club-websites",
    translationKey: "budo_clubs",
    status: "completed",
    category: "web",
    color: "#EF4444",
    cover: "browser",
    tech: ["Next.js", "React", "TypeScript", "Node.js"],
    images: ["/projects/budo-club-websites/1.png",
      "/projects/budo-club-websites/2.png"],
    featuresCount: 5,
    links: [
      { labelKey: "visit_tenchibudo", url: "https://www.tenchibudo.com/" },
      { labelKey: "visit_shenqi", url: "https://shenqi.be/" },
    ],
  },
  {
    slug: "timesheet-pwa",
    translationKey: "timesheet_pwa",
    status: "completed",
    category: "pwa",
    color: "#14B8A6",
    cover: "abstract",
    tech: ["PWA", "React", "TypeScript"],
    featuresCount: 3,
  },
  {
    slug: "www-dm",
    translationKey: "www_dm",
    status: "completed",
    category: "site",
    color: "#A855F7",
    cover: "browser",
    tech: ["Next.js", "React", "TypeScript"],
    featuresCount: 4,
    links: [{ labelKey: "visit_site", url: "https://www.dm.sparkixe.com/" }],
    images: [
      "/projects/www-dm/1.jpg",
      "/projects/www-dm/2.jpg",
      "/projects/www-dm/3.jpg",
      "/projects/www-dm/4.jpg",
    ],
  },
  // {
  //   slug: "desktop-wpf",
  //   translationKey: "desktop",
  //   status: "in_progress",
  //   category: "web",
  //   color: "#0EA5E9",
  //   cover: "abstract",
  //   tech: ["C#", "WPF", ".NET"],
  // },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

/** Next project in the list, wrapping around to the first one. */
export function getNextProject(slug: string): Project {
  const index = projects.findIndex((p) => p.slug === slug);
  return projects[(index + 1) % projects.length];
}
