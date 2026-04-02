import Link from "next/link";
import { getHomePageContent } from "@/lib/content";

export default async function Home() {
  const { categories, collections, featuredItems, journalEntries, siteStats } =
    await getHomePageContent();

  return (
    <main className="page-shell">
      <section className="hero-grid">
        <div className="space-y-8">
          <span className="eyebrow">Editorial curation for the objects that earn a place</span>
          <div className="space-y-5">
            <h1 className="display-title max-w-3xl">
              A well-kept library of watches, coffee gear, fragrance, cameras,
              ski equipment, and clothes worth owning.
            </h1>
            <p className="max-w-2xl text-lg leading-8 text-stone-700">
              Part magazine, part field guide. Built for people who want fewer,
              better things and the context to choose them with care.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link className="button-primary" href="/journal">
              Read the journal
            </Link>
            <Link className="button-secondary" href="/collections">
              Browse collections
            </Link>
          </div>
        </div>

        <div className="hero-aside">
          <div className="hero-card">
            <p className="hero-card-label">Seasonal collection</p>
            <h2 className="hero-card-title">Late Winter Carry</h2>
            <p className="hero-card-copy">
              A compact camera, cedar-forward cologne, field watch, and shell
              layer chosen for cold air, travel days, and clear mornings.
            </p>
          </div>
          <dl className="stats-grid">
            {siteStats.map((stat) => (
              <div key={stat.label}>
                <dt>{stat.label}</dt>
                <dd>{stat.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="section-block">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Categories</p>
            <h2>Built around disciplines, not departments</h2>
          </div>
          <p>
            Each category combines editor notes, tagged recommendations, and
            long-form guides that explain why something belongs.
          </p>
        </div>
        <div className="category-grid">
          {categories.map((category) => (
            <Link
              key={category.slug}
              href={`/category/${category.slug}`}
              className="category-card"
            >
              <p className="category-label">{category.name}</p>
              <p className="category-description">{category.description}</p>
              <span className="category-link">View collection</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="section-block">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Editor&apos;s picks</p>
            <h2>The first objects in the archive</h2>
          </div>
          <p>
            Seed entries define the standard for the site: opinionated,
            visually restrained, and specific about what each recommendation is
            actually good at.
          </p>
        </div>
        <div className="feature-grid">
          {featuredItems.map((item) => (
            <article key={item.slug} className="feature-card">
              <div className="feature-meta">
                <span>{item.category}</span>
                <span>{item.priceBand}</span>
              </div>
              <h3>{item.name}</h3>
              <p>{item.verdict}</p>
              <Link href={`/item/${item.slug}`} className="text-sm font-medium">
                Read the note
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section className="section-block">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Collections</p>
            <h2>Context makes the picks better</h2>
          </div>
          <p>
            Curated kits create a bridge between product detail pages and the
            larger editorial point of view.
          </p>
        </div>
        <div className="collection-grid">
          {collections.map((collection) => (
            <article key={collection.slug} className="collection-card">
              <p className="collection-label">{collection.kicker}</p>
              <h3>{collection.title}</h3>
              <p>{collection.summary}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section-block section-split">
        <div className="newsletter-card">
          <p className="eyebrow">Newsletter</p>
          <h2>One thoughtful dispatch each week</h2>
          <p>
            New additions to the archive, one field note, and a short seasonal
            edit without inbox clutter.
          </p>
          <form className="newsletter-form">
            <input type="email" placeholder="Email address" aria-label="Email address" />
            <button type="submit">Join the list</button>
          </form>
        </div>

        <div className="journal-stack">
          <div className="section-heading compact">
            <div>
              <p className="eyebrow">Journal</p>
              <h2>Recent essays</h2>
            </div>
          </div>
          {journalEntries.map((entry) => (
            <article key={entry.slug} className="journal-row">
              <div>
                <p className="journal-meta">
                  {entry.category} · {entry.readingTime}
                </p>
                <h3>{entry.title}</h3>
                <p>{entry.excerpt}</p>
              </div>
              <Link href="/journal">Open</Link>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
