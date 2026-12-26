import type { Metadata } from "next";
import { Rethink_Sans } from "next/font/google";
import { siteConfig } from "@/data/siteConfig";
import "./globals.css";

const rethinkSans = Rethink_Sans({
  subsets: ["latin"],
  weight: ["500", "700", "800"],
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
