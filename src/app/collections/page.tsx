import type { Metadata } from "next";
import Link from "next/link";
import { getAllCollections } from "@/lib/content";

export const metadata: Metadata = {
  title: "Collections",
  description:
    "Seasonal kits and grouped recommendations from the Well Kept archive.",
};

export default async function CollectionsPage() {
  const collections = await getAllCollections();

  return (
    <main className="detail-shell">
      <nav className="detail-nav">
        <Link href="/">Home</Link>
        <span>Collections</span>
      </nav>

      <section className="detail-card">
        <p className="eyebrow">Collections</p>
        <h1>Grouped recommendations with a point of view</h1>
        <p className="detail-copy">
          Collections let the site move beyond single product notes into
          context: travel kits, seasonal edits, room-based setups, and category
          pairings that feel coherent in real life.
        </p>

        <div className="collection-grid" style={{ marginTop: "1.5rem" }}>
          {collections.map((collection) => (
            <article key={collection.slug} className="collection-card">
              <p className="collection-label">{collection.kicker}</p>
              <h3>{collection.title}</h3>
              <p>{collection.summary}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
