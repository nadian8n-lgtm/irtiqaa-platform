import type { Metadata, Viewport } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CookieNotice from "@/components/CookieNotice";
import AdSenseScript from "@/components/AdSenseScript";
import BackToTop from "@/components/BackToTop";
import { dirForLocale, getDictionary, isLocale, locales, type Locale } from "@/lib/i18n";
import { getSiteUrl } from "@/lib/site";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#3f8d79",
  colorScheme: "light",
};

export async function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: { params: { lang: string } }): Promise<Metadata> {
  const lang: Locale = isLocale(params.lang) ? params.lang : "ar";
  const t = getDictionary(lang);
  const titles: Record<Locale, string> = {
    ar: "ارتقاء | منصة تطوير الذات",
    fr: "Irtiqaa | Plateforme de développement personnel",
    en: "Irtiqaa | Self-Development Platform",
  };
  const descriptions: Record<Locale, string> = {
    ar: "مقالات عميقة وعملية في تطوير الذات، الإنتاجية، والصحة النفسية — بالعربية والفرنسية والإنجليزية.",
    fr: "Articles profonds et pratiques sur le développement personnel, la productivité et le bien-être mental.",
    en: "Deep, practical articles on self-growth, productivity, and mental well-being.",
  };
  const site = getSiteUrl();
  return {
    metadataBase: new URL(site),
    title: { default: titles[lang], template: `%s | ${t.brand}` },
    description: descriptions[lang],
    alternates: {
      canonical: `/${lang}`,
      languages: { ar: "/ar", fr: "/fr", en: "/en" },
    },
    openGraph: {
      title: titles[lang],
      description: descriptions[lang],
      url: `/${lang}`,
      siteName: t.brand,
      locale: lang === "ar" ? "ar_AR" : lang === "fr" ? "fr_FR" : "en_US",
      type: "website",
    },
    robots: { index: true, follow: true },
  };
}

export default function LangLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: { lang: string };
}) {
  const lang: Locale = isLocale(params.lang) ? params.lang : "ar";
  const dir = dirForLocale(lang);
  const t = getDictionary(lang);
  return (
    <div lang={lang} dir={dir} className="min-h-screen">
      <a href="#main-content" className="skip-link">{t.a11y.skip}</a>
      <Navbar lang={lang} />
      <main id="main-content" tabIndex={-1} className="min-h-[70vh] focus:outline-none">{children}</main>
      <Footer lang={lang} />
      <CookieNotice lang={lang} />
      <AdSenseScript />
      <BackToTop label={t.a11y.backToTop} />
    </div>
  );
}
