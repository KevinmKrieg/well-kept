import type { Metadata } from "next";
import Link from "next/link";
import { getAllJournalEntries } from "@/lib/content";

export const metadata: Metadata = {
  title: "Journal",
  description:
    "Essays, field notes, and buying context behind the Well Kept archive.",
};

export default async function JournalPage() {
  const journalEntries = await getAllJournalEntries();

  return (
    <main className="detail-shell">
      <nav className="detail-nav">
        <Link href="/">Home</Link>
        <span>Journal</span>
      </nav>

      <section className="detail-card">
        <p className="eyebrow">Journal</p>
        <h1>Essays that explain the taste behind the archive</h1>
        <p className="detail-copy">
          A future CMS collection for longer stories, category buying guides,
          and seasonal field notes. The first entries are seeded below so the
          content model is visible from day one.
        </p>

        <div className="journal-stack" style={{ marginTop: "1.5rem" }}>
          {journalEntries.map((entry) => (
            <article key={entry.slug} className="journal-row">
              <div>
                <p className="journal-meta">
                  {entry.category} · {entry.readingTime}
                </p>
                <h3>{entry.title}</h3>
                <p>{entry.excerpt}</p>
              </div>
              <Link href="/">Home</Link>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
