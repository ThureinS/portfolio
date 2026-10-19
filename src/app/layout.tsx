import type { Metadata } from "next";
import { Outfit, IBM_Plex_Sans, JetBrains_Mono } from "next/font/google";
import ThemeProvider from "@/components/ThemeProvider";
import LenisProvider from "@/components/LenisProvider";
import { siteConfig } from "@/data/siteConfig";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const ibmPlexSans = IBM_Plex_Sans({
  subsets: ["latin"],
  variable: "--font-ibm-plex-sans",
  weight: ["400", "500", "600"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: `${siteConfig.name} — Frontend & Full-Stack Developer`,
  description:
    `${siteConfig.name} is a frontend and full-stack developer based in ${siteConfig.location}. Building with React, Next.js, Vue.js, TypeScript, and Laravel. Explore projects, experience, and skills.`,
  openGraph: {
    title: `${siteConfig.name} — Frontend & Full-Stack Developer`,
    description:
      `Frontend and full-stack developer based in ${siteConfig.location}. Building with React, Next.js, Vue.js, TypeScript, and Laravel.`,
    url: siteConfig.url,
    siteName: siteConfig.name,
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Thurein Soe — Frontend & Full-Stack Developer",
    description:
      "Frontend and full-stack developer based in Yangon. Building with React, Next.js, Vue.js, TypeScript, and Laravel.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${outfit.variable} ${ibmPlexSans.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <body className="min-h-screen bg-bg font-body text-text antialiased">
        <ThemeProvider>
          <LenisProvider>
            <a
              href="#main"
              className="skip-to-content focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              Skip to content
            </a>
            {children}
          </LenisProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
