import { createFileRoute, Link } from "@tanstack/react-router";

import { CollectionIcon } from "~/components/CollectionIcon";
import { Container } from "~/components/Container";
import { PracticalLayout } from "~/components/PracticalLayout";
import { StatusBadge } from "~/components/StatusBadge";
import { button } from "~/components/buttonStyles";
import { pageMeta } from "~/lib/seo";

export const Route = createFileRoute("/apps/")({
  head: () =>
    pageMeta(
      "Apps",
      "ReadyToTurn and ReadyToRoll are live: property maintenance and vehicle record apps for iPhone, Android, and desktop browser, $19.99 one-time each from Cozy Creations by Autumn™.",
    ),
  component: AppsPage,
});

const apps = [
  {
    name: "ReadyToTurn",
    icon: "wrench",
    blurb:
      "Property maintenance and turnover records: properties, jobs, checklists, photos, and parts together, then export a clean PDF.",
    buyUrl: "https://payhip.com/b/3J4zV",
    startHereId: "readytoturn",
  },
  {
    name: "ReadyToRoll",
    icon: "sparkle",
    blurb:
      "Your own vehicle records: services, expenses, reminders, photos, and PDF records, all in one place.",
    buyUrl: "https://payhip.com/b/cS97j",
    startHereId: "readytoroll",
  },
] as const;

function AppsPage() {
  return (
    <PracticalLayout
      title="Apps"
      description="Both apps are live now for iPhone, Android, and desktop browser. $19.99 one-time each, no subscription — your records stay on your device."
    >
      <Container className="grid items-start gap-4 pt-6 pb-12 sm:grid-cols-2 sm:pt-9 sm:pb-16">
        {apps.map((app) => (
          <article key={app.name} className="workbench-card">
            <span className="workbench-icon">
              <CollectionIcon icon={app.icon} />
            </span>
            <div>
              <StatusBadge tone="published" label="Available now" />
              <h2 className="mt-2 font-display text-2xl font-semibold leading-tight">{app.name}</h2>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft sm:text-base">{app.blurb}</p>
              <p className="mt-3 font-bold text-ink">$19.99 one-time</p>
              <div className="mt-4 flex flex-wrap gap-3">
                <a href={app.buyUrl} className={button("primary", "md")}>
                  Get {app.name} on Payhip
                </a>
                <Link
                  to="/start-here/$product"
                  params={{ product: app.startHereId }}
                  className={button("secondary", "md")}
                >
                  Start Here
                </Link>
              </div>
            </div>
          </article>
        ))}
      </Container>
    </PracticalLayout>
  );
}
