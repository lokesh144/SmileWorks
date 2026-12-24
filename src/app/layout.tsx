import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { headers } from "next/headers";
import { MotionProvider } from "@/components/animations/motion-provider";
import { BackToTop } from "@/components/layout/back-to-top";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { hasTopbar } from "@/components/layout/topbar";
import { JsonLd } from "@/components/sections/shared/json-ld";
import { siteConfig } from "@/config/site";
import { organizationJsonLd } from "@/lib/seo";
import "@/styles/globals.css";

// const plexSans = IBM_Plex_Sans({
//   subsets: ["latin"],
//   weight: ["400", "500", "600", "700"],
//   variable: "--font-plex-sans",
//   display: "swap",
// });
const plexSans = localFont({
  src: [
    { path: "../fonts/ibm-plex-sans/ibm-plex-sans-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "../fonts/ibm-plex-sans/ibm-plex-sans-latin-500-normal.woff2", weight: "500", style: "normal" },
    { path: "../fonts/ibm-plex-sans/ibm-plex-sans-latin-600-normal.woff2", weight: "600", style: "normal" },
    { path: "../fonts/ibm-plex-sans/ibm-plex-sans-latin-700-normal.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-plex-sans", // keep your existing variable name
  display: "swap",
});

const helveticaNeue = localFont({
  src: [
    {
      path: "../fonts/helvetica-neue-lt-pro/HelveticaNeueLTPro-Roman.otf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../fonts/helvetica-neue-lt-pro/HelveticaNeueLTPro-Md.otf",
      weight: "500",
      style: "normal",
    },
    {
      path: "../fonts/helvetica-neue-lt-pro/HelveticaNeueLTPro-Bd.otf",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-helvetica-neue",
  display: "swap",
  fallback: ["Helvetica Neue", "Helvetica", "Arial", "sans-serif"],
});

export const metadata: Metadata = {
  metadataBase: siteConfig.url,
  title: { default: siteConfig.name, template: `%s | ${siteConfig.name}` },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  openGraph: {
    type: "website",
    siteName: siteConfig.name,
    locale: siteConfig.locale,
  },
  twitter: { card: "summary_large_image" },
  formatDetection: { telephone: false, email: false, address: false },
};

export const viewport: Viewport = {
  themeColor: "#2E3F6D",
  colorScheme: "light",
  width: "device-width",
  initialScale: 1,
};

export default async function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  // Reading request headers renders every page per request so the CSP nonce
  // set in src/proxy.ts can be applied to Next.js scripts.
  const nonce = (await headers()).get("x-nonce") ?? undefined;

  return (
    <html
      lang="en"
      data-topbar={hasTopbar ? "" : undefined}
      className={`${plexSans.variable} ${helveticaNeue.variable}`}
    >
      <body>
        <noscript>
          <style>
            {"[data-reveal]{opacity:1!important;transform:none!important}"}
          </style>
        </noscript>
        <a
          href="#main-content"
          className="sr-only z-100 rounded-full bg-gold px-5 py-3 font-display font-bold text-ink focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
        >
          Skip to main content
        </a>
        <MotionProvider>
          <SiteHeader />
          <main id="main-content" tabIndex={-1} className="outline-none">
            {children}
          </main>
          <SiteFooter />
          <BackToTop />
        </MotionProvider>
        <JsonLd data={organizationJsonLd()} nonce={nonce} />
      </body>
    </html>
  );
}
