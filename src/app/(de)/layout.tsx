import { Analytics } from "@vercel/analytics/next";
import type { Metadata, Viewport } from "next";
import { LANDING_COPY } from "@/content/copy";
import { inter } from "@/lib/fonts";
import { GOOGLE_SITE_VERIFICATION, SITE_URL } from "@/lib/site";
import "../globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: LANDING_COPY.de.meta.title,
  description: LANDING_COPY.de.meta.description,
  applicationName: "Somicus",
  alternates: {
    canonical: "/",
    languages: {
      de: "/",
      en: "/en",
      "x-default": "/",
    },
  },
  openGraph: {
    type: "website",
    siteName: "Somicus",
    title: LANDING_COPY.de.meta.title,
    description: LANDING_COPY.de.meta.description,
    url: `${SITE_URL}/`,
    locale: "de_AT",
    alternateLocale: ["en_US"],
  },
  twitter: {
    card: "summary_large_image",
    title: LANDING_COPY.de.meta.title,
    description: LANDING_COPY.de.meta.description,
  },
  verification: {
    google: GOOGLE_SITE_VERIFICATION,
  },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
  width: "device-width",
  initialScale: 1,
};

export default function GermanRootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="de" className={inter.variable}>
      <head>
        <link rel="icon" href="/icon.svg" type="image/svg+xml" />
      </head>
      <body className="min-h-screen bg-[#ffffff] text-[#424245] antialiased selection:bg-[#dccffa] selection:text-[#1d1d1f]">
        {children}
        {process.env.VERCEL ? <Analytics /> : null}
      </body>
    </html>
  );
}
