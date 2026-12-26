import type { Metadata } from "next";
import localFont from "next/font/local";
import { siteConfig } from "@/data/siteConfig";
import "./globals.css";

// One variable file for every weight. It stays in the repo, so a build does not need Google.
const rethinkSans = localFont({
  src: "../fonts/rethink-sans-latin.woff2",
  weight: "500 800",
  display: "swap",
});

const title = `${siteConfig.name}, ${siteConfig.role}`;
const description = siteConfig.intro;

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: {
    title,
    description,
    url: siteConfig.url,
    siteName: siteConfig.name,
    locale: "en_US",
    type: "website",
  },
  twitter: { card: "summary_large_image", title, description },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={rethinkSans.className}>
      <body>{children}</body>
    </html>
  );
}
