import { createFileRoute, Link } from "@tanstack/react-router";

import { CollectionIcon } from "~/components/CollectionIcon";
import { Container } from "~/components/Container";
import { StatusBadge } from "~/components/StatusBadge";
import { button } from "~/components/buttonStyles";
import { pageMeta } from "~/lib/seo";

export const Route = createFileRoute("/apps/cozy-maintenance")({
  head: () =>
    pageMeta("Cozy Maintenance", "Meet the Cozy Maintenance app for keeping track of maintenance jobs, costs, and reminders. In development."),
  component: CozyMaintenancePage,
});

const features = [
  { title: "Keep a job history", description: "Record what you worked on, what it cost, and any photos you’ll want to find later." },
  { title: "Stay ahead of repeat jobs", description: "Set recurring schedules for the maintenance that comes around again and again." },
  { title: "Keep a record to share", description: "Export a job as a PDF when you need a copy outside the app." },
] as const;

function CozyMaintenancePage() {
  return (
    <main id="main-content" tabIndex={-1} className="flex-1">
      <section className="practical-intro">
        <Container className="pt-3 pb-7 sm:pt-5 sm:pb-10">
          <div className="flex flex-wrap gap-x-4"><Link to="/shop" className="demo-back"><span aria-hidden="true">←</span> Shop</Link><Link to="/apps" className="demo-back">All apps <span aria-hidden="true">→</span></Link></div>
          <div className="mt-2 grid items-center gap-6 sm:grid-cols-[minmax(0,1fr)_auto] sm:gap-12">
            <div>
              <StatusBadge tone="studio" label="In development" />
              <h1 className="cozy-display mt-3">Cozy Maintenance</h1>
              <p className="mt-4 max-w-xl text-lg leading-relaxed text-ink-soft">
                Know what you fixed, what it cost, and what’s due next. A digital companion to the maintenance logbooks for when you’d rather keep that history on your phone.
              </p>
              <p className="mt-4 font-bold text-ink">The app isn’t available to purchase or download yet.</p>
            </div>
            <div aria-hidden="true" className="hidden h-32 w-32 place-items-center rounded-3xl border border-ink/10 bg-gold-soft text-red-deep shadow-soft sm:grid lg:h-40 lg:w-40">
              <CollectionIcon icon="wrench" className="h-16 w-16" />
            </div>
          </div>
        </Container>
      </section>

      <Container className="py-9 lg:py-12">
        <h2 className="font-display text-3xl font-semibold">What it helps you do</h2>
        <ul className="mt-5 grid gap-4 sm:grid-cols-3">
          {features.map((feature) => (
            <li key={feature.title} className="rounded-3xl border border-ink/10 bg-white p-5 shadow-soft">
              <h3 className="font-display text-xl font-semibold">{feature.title}</h3>
              <p className="mt-2 leading-relaxed text-ink-soft">{feature.description}</p>
            </li>
          ))}
        </ul>
        <div className="mt-8 rounded-3xl bg-gold-soft/60 p-6">
          <h2 className="font-display text-xl font-semibold">Prefer pen and paper?</h2>
          <p className="mt-2 leading-relaxed text-ink-soft">You can browse the printed logbooks and see sample pages now.</p>
          <Link to="/books/logbooks-journals" className={button("secondary", "md", "mt-4")}>Browse print logbooks</Link>
        </div>
      </Container>
    </main>
  );
}
