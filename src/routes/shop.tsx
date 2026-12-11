import { createFileRoute, Link } from "@tanstack/react-router";

import { CollectionIcon } from "~/components/CollectionIcon";
import { Container } from "~/components/Container";
import { StatusBadge } from "~/components/StatusBadge";
import { button } from "~/components/buttonStyles";
import { bookCollections, collectionHref } from "~/data/catalog";
import { pageMeta } from "~/lib/seo";

export const Route = createFileRoute("/shop")({
  head: () =>
    pageMeta("Shop", "Explore books, practical logbooks, and Cozy Maintenance from Cozy Creations by Autumn."),
  component: ShopPage,
});

const cardClass = "flex flex-col items-start rounded-3xl border border-ink/10 bg-white p-6 shadow-soft";
const labelClass = "text-xs font-bold uppercase tracking-[0.2em] text-red-deep";

function ShopPage() {
  return (
    <main id="main-content" tabIndex={-1} className="flex-1">
      <section className="border-b border-ink/10 bg-gold-soft/40">
        <Container className="py-12 sm:py-16">
          <p className={labelClass}>Cozy Creations by Autumn™</p>
          <h1 className="mt-3 font-display text-5xl font-semibold sm:text-6xl">The Cozy Shop</h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-ink-soft">
            Stories to get lost in, logbooks to write in, and practical tools for keeping track of everyday life.
          </p>
        </Container>
      </section>

      <Container className="grid gap-5 py-9 sm:grid-cols-2 lg:grid-cols-3 lg:py-12">
        <section className={cardClass} aria-labelledby="shop-books">
          <span className="rounded-2xl bg-gold-soft p-3 text-ink"><CollectionIcon icon="book" /></span>
          <h2 id="shop-books" className="mt-4 font-display text-2xl font-semibold">Books &amp; Logbooks</h2>
          <p className="mt-2 leading-relaxed text-ink-soft">
            Browse sample pages and compare editions. Published titles are available through Amazon.
          </p>
          <ul className="mt-3 w-full divide-y divide-ink/10">
            {bookCollections.map((collection) => (
              <li key={collection.id}>
                <Link to={collectionHref(collection)} className="flex min-h-11 items-center justify-between gap-3 rounded-sm text-sm font-bold underline decoration-gold underline-offset-4 hover:text-red-deep">
                  {collection.title}
                  <span aria-hidden="true">→</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
        <section className={cardClass} aria-labelledby="shop-apps">
          <span className="rounded-2xl bg-red-soft p-3 text-ink"><CollectionIcon icon="wrench" /></span>
          <h2 id="shop-apps" className="mt-4 font-display text-2xl font-semibold">Apps</h2>
          <StatusBadge tone="studio" label="In development" className="mt-3" />
          <p className="mt-3 font-bold">Cozy Maintenance</p>
          <p className="mt-1 mb-5 leading-relaxed text-ink-soft">
            Keep jobs, reminders, and maintenance records together instead of piecing them together from notes and photos.
          </p>
          <Link to="/apps/cozy-maintenance" className={button("secondary", "md", "mt-auto")}>
            Explore Cozy Maintenance
          </Link>
        </section>
        <section className={cardClass} aria-labelledby="shop-tools">
          <span className="rounded-2xl bg-gold-soft p-3 text-ink"><CollectionIcon icon="sparkle" /></span>
          <h2 id="shop-tools" className="mt-4 font-display text-2xl font-semibold">Digital Tools</h2>
          <p className="mt-2 leading-relaxed text-ink-soft">
            A place for practical templates, trackers, and printables as they’re released. No downloads are available here yet.
          </p>
        </section>
      </Container>
    </main>
  );
}
