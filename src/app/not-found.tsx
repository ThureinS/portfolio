import type { Metadata } from "next";
import Link from "next/link";
import ParkedBus from "@/components/ParkedBus";
import { notFoundText, siteConfig } from "@/data/siteConfig";
import "@/styles/after.css";

export const metadata: Metadata = {
  title: `${notFoundText.title}, ${siteConfig.name}`,
};

export default function NotFound() {
  return (
    <main className="last">
      <section>
        <h1>{notFoundText.title}</h1>
        <p>{notFoundText.text}</p>
        <p className="links">
          <Link href="/">{notFoundText.back}</Link>
        </p>
      </section>
      <ParkedBus />
    </main>
  );
}
