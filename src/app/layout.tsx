import { Analytics } from "@vercel/analytics/next";
import type { Metadata, Viewport } from "next";
import { DM_Sans, Host_Grotesk } from "next/font/google";
import "./globals.css";

const hostGrotesk = Host_Grotesk({
  variable: "--font-host-grotesk",
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const appUrl = process.env.NEXT_PUBLIC_APP_URL ?? "https://www.somicus.com";

export const metadata: Metadata = {
  metadataBase: new URL(appUrl),
  title: {
    default: "Somicus · Automation infrastructure for existing enterprise software",
    template: "%s · Somicus",
  },
  description:
    "A reusable integration engine connecting established enterprise software with modern automation — without replacing your systems.",
  applicationName: "Somicus",
  alternates: {
    canonical: "/",
    languages: {
      en: "/",
      de: "/de",
    },
  },
  openGraph: {
    type: "website",
    siteName: "Somicus",
    title: "Somicus · Automation for existing software",
    description:
      "The reusable integration engine that connects legacy enterprise software with modern automation — without replacing your systems.",
    url: appUrl,
    locale: "en_US",
    alternateLocale: ["de_AT", "de_DE"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Somicus · Automation for existing software",
    description:
      "The reusable integration engine connecting established enterprise software with modern automation.",
  },
  verification: {
    google: "FqmL6h2f1I_RVUM7F0v0X_vQWwg5FKaCCxsFT46fiqQ",
  },
};

export const viewport: Viewport = {
  themeColor: "#0a0a0a",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${hostGrotesk.variable} ${dmSans.variable}`}
      suppressHydrationWarning
    >
      <head>
        <link rel="icon" href="/icon.svg" type="image/svg+xml" />
      </head>
      <body className="h-dvh w-full overflow-hidden bg-[#0a0a0a] text-white antialiased selection:bg-white/20 selection:text-white">
        {children}
        {process.env.VERCEL ? <Analytics /> : null}
      </body>
    </html>
  );
}
