import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "@/app/globals.css";
import "@/app/print.css";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteHeader } from "@/components/site/site-header";
import { getSite } from "@/i18n/data/site";
import { language, type Locale } from "@/i18n/locale";
import { messages } from "@/i18n/messages";
import { withBasePath } from "@/lib/paths";

const manrope = localFont({
  src: "../../node_modules/@fontsource-variable/manrope/files/manrope-latin-wght-normal.woff2",
  variable: "--font-sans",
  weight: "200 800",
  display: "swap",
  preload: true,
  fallback: ["Arial"],
  adjustFontFallback: "Arial"
});

const jetBrainsMono = localFont({
  src: "../../node_modules/@fontsource-variable/jetbrains-mono/files/jetbrains-mono-latin-wght-normal.woff2",
  variable: "--font-mono",
  weight: "100 800",
  display: "swap",
  preload: true,
  fallback: ["Courier New"],
  adjustFontFallback: false
});

export function rootMetadata(locale: Locale): Metadata {
  const { siteConfig, researchKeywords } = getSite(locale);
  return {
    metadataBase: new URL(siteConfig.url),
    title: { default: siteConfig.title, template: `%s — ${siteConfig.name}` },
    description: siteConfig.description,
    authors: [{ name: siteConfig.fullName, url: siteConfig.url }],
    creator: siteConfig.fullName,
    keywords: researchKeywords,
    icons: {
      icon: [
        { url: "/favicon.svg", type: "image/svg+xml" },
        { url: "/favicon-32.png", sizes: "32x32", type: "image/png" }
      ],
      apple: "/apple-touch-icon.png"
    },
    manifest: "/manifest.webmanifest"
  };
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#070b0f",
  colorScheme: "dark"
};

// Only an unqualified visit to the home page can restore a preference.
// Run before the body is parsed. No translated React tree is swapped in later.
const restoreHome = `try {
  if (location.pathname === ${JSON.stringify(withBasePath("/"))} && !location.search && !location.hash &&
      !document.referrer.startsWith(location.origin + "/")) {
    var saved = localStorage.getItem("luhao.locale");
    if (saved === "de" || saved === "zh") {
      document.documentElement.style.visibility = "hidden";
      location.replace(location.pathname + saved + "/");
    }
  }
} catch {}`;

export function DocumentLayout({ locale, children, head }: { locale: Locale; children: React.ReactNode; head?: React.ReactNode }) {
  return (
    <html lang={language[locale].tag}>
      <head>{head}{locale === "en" && <script dangerouslySetInnerHTML={{ __html: restoreHome }} />}</head>
      <body className={`${manrope.variable} ${jetBrainsMono.variable}`}>
        <a className="skip-link" href="#main-content">
          {messages[locale].nav.skip}
        </a>
        <SiteHeader locale={locale} />
        <main id="main-content">{children}</main>
        <SiteFooter locale={locale} />
      </body>
    </html>
  );
}
