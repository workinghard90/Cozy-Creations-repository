import { createFileRoute, Link } from "@tanstack/react-router";

import { CollectionIcon } from "~/components/CollectionIcon";
import { Container } from "~/components/Container";
import { PracticalLayout } from "~/components/PracticalLayout";
import { StatusBadge } from "~/components/StatusBadge";
import { button } from "~/components/buttonStyles";
import { pageMeta } from "~/lib/seo";

export const Route = createFileRoute("/apps/")({
  head: () => pageMeta("Apps", "Explore maintenance tools in development from Cozy Creations by Autumn™."),
  component: AppsPage,
});

function AppsPage() {
  return (
    <PracticalLayout title="Apps" description="A shelf for the Cozy apps still in development.">
      <Container className="grid items-start gap-4 pt-6 pb-12 sm:grid-cols-2 sm:pt-9 sm:pb-16">
        <article className="workbench-card">
          <span className="workbench-icon"><CollectionIcon icon="wrench" /></span>
          <div>
            <StatusBadge tone="studio" label="In development" />
            <h2 className="mt-2 font-display text-2xl font-semibold leading-tight">Cozy Maintenance</h2>
            <p className="mt-2 text-sm leading-relaxed text-ink-soft sm:text-base">Keep jobs, reminders, and maintenance records together instead of piecing them together from notes and photos.</p>
            <Link to="/apps/cozy-maintenance" className={button("secondary", "md", "mt-4")}>Explore Cozy Maintenance</Link>
          </div>
        </article>
        <article className="workbench-card">
          <span className="workbench-icon"><CollectionIcon icon="sparkle" /></span>
          <div>
            <StatusBadge tone="studio" label="Concept preview" />
            <h2 className="mt-2 font-display text-2xl font-semibold leading-tight">Cozy Auto Care</h2>
            <p className="mt-2 text-sm leading-relaxed text-ink-soft sm:text-base">Vehicles, service, and costs.</p>
          </div>
        </article>
      </Container>
    </PracticalLayout>
  );
}
