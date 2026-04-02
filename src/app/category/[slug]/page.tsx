import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  getAllCategories,
  getCategoryBySlug,
  getItemsByCategory,
} from "@/lib/content";

type CategoryPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export async function generateStaticParams() {
  const categories = await getAllCategories();
  return categories.map((category) => ({ slug: category.slug }));
}

export async function generateMetadata({
  params,
}: CategoryPageProps): Promise<Metadata> {
  const { slug } = await params;
  const category = await getCategoryBySlug(slug);

  if (!category) {
    return {};
  }

  return {
    title: category.name,
    description: category.description,
  };
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { slug } = await params;
  const category = await getCategoryBySlug(slug);

  if (!category) {
    notFound();
  }

  const items = await getItemsByCategory(slug);

  return (
    <main className="detail-shell">
      <nav className="detail-nav">
        <Link href="/">Home</Link>
        <Link href="/collections">Collections</Link>
      </nav>

      <section className="detail-card">
        <p className="eyebrow">Category</p>
        <h1>{category.name}</h1>
        <p className="detail-copy">{category.description}</p>

        <div className="detail-grid">
          <div>
            <h2 className="detail-section-title">Current focus</h2>
            <p className="detail-copy">{category.focus}</p>

            <h2 className="detail-section-title">Seed archive</h2>
            <div className="journal-stack">
              {items.map((item) => (
                <article key={item.slug} className="journal-row">
                  <div>
                    <p className="journal-meta">
                      {item.brand} · {item.priceBand}
                    </p>
                    <h3>{item.name}</h3>
                    <p>{item.summary}</p>
                  </div>
                  <Link href={`/item/${item.slug}`}>Open</Link>
                </article>
              ))}
            </div>
          </div>

          <aside className="detail-panel">
            <p className="eyebrow">Publishing model</p>
            <h2 className="detail-section-title">What lives here</h2>
            <ul className="detail-list">
              <li>Curated item pages with clear verdicts and buying context</li>
              <li>Brand notes and seasonal collections</li>
              <li>Journal essays that explain taste and use over time</li>
            </ul>
          </aside>
        </div>
      </section>
    </main>
  );
}
