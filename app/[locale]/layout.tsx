import type { Metadata } from "next";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, getTranslations } from "next-intl/server";
import { ThemeProvider } from "next-themes";
import { notFound } from "next/navigation";
import NextTopLoader from "nextjs-toploader";
import { routing } from "@/i18n/routing";
import { hreflangLanguages } from "@/lib/hreflang";
import { getSiteUrl } from "@/lib/site-url";
import Nav from "@/components/Nav";
import SparkBackground from "@/components/ui/SparkBackground";
import PageTransition from "@/components/ui/PageTransition";
import "../globals.css";

const SITE_ICON = "/images/yellowStar.png";

type Props = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const base = getSiteUrl();
  const t = await getTranslations({ locale, namespace: "meta" });
  const title = t("title");
  const description = t("description");

  return {
    metadataBase: new URL(base),
    title,
    description,
    icons: {
      icon: [{ url: SITE_ICON, type: "image/png" }],
      apple: SITE_ICON,
    },
    alternates: {
      canonical: `/${locale}`,
      languages: hreflangLanguages(""),
    },
    openGraph: {
      title,
      description,
      url: `/${locale}`,
      siteName: "Sparkixe",
      type: "website",
      locale: locale === "fr" ? "fr_FR" : "en_US",
      images: [{ url: SITE_ICON }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [SITE_ICON],
    },
  };
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params;

  if (!routing.locales.includes(locale as any)) {
    notFound();
  }

  const messages = await getMessages();

  return (
    <html lang={locale} suppressHydrationWarning>
      <body>
        <ThemeProvider
          attribute="data-theme"
          defaultTheme="dark"
          enableSystem={false}
        >
          <NextIntlClientProvider messages={messages}>
            <NextTopLoader color="#E8A838" height={3} showSpinner={false} shadow={false} />
            <SparkBackground />
            <Nav />
            <PageTransition>{children}</PageTransition>
          </NextIntlClientProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
