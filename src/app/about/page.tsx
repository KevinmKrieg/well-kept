import type { Metadata } from "next";
import Link from "next/link";
import { isSanityConfigured } from "@/sanity/env";

export const metadata: Metadata = {
  title: "About",
  description:
    "What Well Kept is for, how it curates, and how the content system is set up.",
};

const principles = [
  "Recommend fewer things, with stronger reasons.",
  "Prefer tools and garments that improve through repeated use.",
  "Write about ownership, context, and fit, not just novelty.",
];

export default function AboutPage() {
  return (
    <main className="detail-shell">
      <nav className="detail-nav">
        <Link href="/">Home</Link>
        <span>About</span>
      </nav>

      <section className="detail-card">
        <p className="eyebrow">About</p>
        <h1>An editorial archive for people who want fewer, better things</h1>
        <p className="detail-copy">
          Well Kept is being built as a hybrid of product archive and lifestyle
          publication. The goal is not to list everything worth buying. It is to
          make a narrower set of recommendations legible, trustworthy, and
          useful over time.
        </p>

        <div className="detail-grid">
          <div>
            <h2 className="detail-section-title">Editorial principles</h2>
            <ul className="detail-list">
              {principles.map((principle) => (
                <li key={principle}>{principle}</li>
              ))}
            </ul>
          </div>

          <aside className="detail-panel">
            <p className="eyebrow">CMS status</p>
            <h2 className="detail-section-title">
              {isSanityConfigured ? "Sanity connected" : "Seed data fallback"}
            </h2>
            <p>
              The app now includes Sanity schema scaffolding and a fetch layer
              that automatically falls back to local content until
              `NEXT_PUBLIC_SANITY_PROJECT_ID` and related environment variables
              are configured.
            </p>
          </aside>
        </div>
      </section>
    </main>
  );
}
