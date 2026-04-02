import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getAllItems, getItemBySlug } from "@/lib/content";

type ItemPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export async function generateStaticParams() {
  const items = await getAllItems();
  return items.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: ItemPageProps): Promise<Metadata> {
  const { slug } = await params;
  const item = await getItemBySlug(slug);

  if (!item) {
    return {};
  }

  return {
    title: item.name,
    description: item.verdict,
  };
}

export default async function ItemPage({ params }: ItemPageProps) {
  const { slug } = await params;
  const item = await getItemBySlug(slug);

  if (!item) {
    notFound();
  }

  return (
    <main className="detail-shell">
      <nav className="detail-nav">
        <Link href="/">Home</Link>
        <Link href={`/category/${item.categorySlug}`}>{item.category}</Link>
      </nav>

      <section className="detail-card">
        <div className="detail-meta">
          <span>{item.category}</span>
          <span>{item.brand}</span>
          <span>{item.priceBand}</span>
        </div>
        <h1>{item.name}</h1>
        <p className="detail-copy">{item.verdict}</p>

        <div className="detail-grid">
          <div>
            <h2 className="detail-section-title">Why it made the archive</h2>
            <p className="detail-copy">{item.summary}</p>
            <ul className="detail-list">
              {item.whyItMadeTheList.map((reason) => (
                <li key={reason}>{reason}</li>
              ))}
            </ul>
          </div>

          <aside className="detail-panel">
            <p className="eyebrow">Editorial note</p>
            <h2 className="detail-section-title">How this page evolves</h2>
            <p>
              This starter detail template is ready for CMS-backed long-form
              copy, photography, source links, pricing snapshots, and related
              collections.
            </p>
          </aside>
        </div>
      </section>
    </main>
  );
}
