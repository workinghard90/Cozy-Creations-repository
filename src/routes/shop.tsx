import { createFileRoute, Link } from "@tanstack/react-router";

import { CollectionIcon } from "~/components/CollectionIcon";
import { Container } from "~/components/Container";
import { ToolkitCard } from "~/components/ToolkitCard";
import { assetSrc } from "~/data/catalog";
import { pageMeta } from "~/lib/seo";

export const Route = createFileRoute("/shop")({
  head: () => pageMeta(
    "The Cozy Shop",
    "Browse logbooks, digital tools, apps, and the storybooks and coloring books of Cloudmeadow.",
  ),
  component: ShopPage,
});

const destinations = [
  {
    id: "logbooks", title: "Logbooks", description: "Printed books for repairs, mileage, and everyday records.",
    to: "/books/logbooks-journals", icon: "book",
    cover: assetSrc("/covers/vehicle-maintenance-logbook-144.webp"),
  },
  {
    id: "digital-tools", title: "Digital Tools", description: "Printable and fillable forms for everyday work.",
    to: "/digital-tools", icon: "sparkle",
  },
  {
    id: "apps", title: "Apps", description: "ReadyToTurn and ReadyToRoll — live now, $19.99 one-time each.",
    to: "/apps", icon: "wrench",
  },
  {
    id: "cloudmeadow", title: "Storybooks & Coloring", description: "Visit Pip and find both shelves in Cloudmeadow.",
    to: "/pips-cloud-magic", icon: "cloud",
    cover: assetSrc("/covers/pips-cloud-magic-coloring-book-144.webp"),
  },
] as const;

function ShopPage() {
  return (
    <main id="main-content" tabIndex={-1} className="cozy-landing flex-1">
      <section className="cozy-shop-hero shop-entry-surface">
        <Container>
          <h1 className="cozy-display">The Cozy Shop</h1>
          <p>A little magic for storytime. A little order for everyday life.</p>
        </Container>
      </section>
      <Container className="py-5 sm:py-10">
        <nav aria-label="Shop collections">
          <ul className="cozy-directory">
            {destinations.map((item) => {
              const cover = "cover" in item ? item.cover : undefined;
              return (
                <li id={item.id} key={item.id} className="scroll-mt-20">
                  <Link to={item.to} className="cozy-directory-card shop-hover-card" data-destination={item.id}>
                    <span className="cozy-directory-art" aria-hidden="true">
                      {cover ? (
                        <img src={cover} alt="" width={60} height={78} decoding="async" />
                      ) : <CollectionIcon icon={item.icon} />}
                    </span>
                    <span className="min-w-0">
                      <span className="cozy-directory-title">{item.title}</span>
                      <span className="cozy-directory-description">{item.description}</span>
                    </span>
                    <span className="cozy-directory-arrow" aria-hidden="true">→</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
        <div className="mt-6 sm:mt-9"><ToolkitCard /></div>
        <p className="mt-6 text-ink/85">Already bought something? <Link to="/start-here" className="font-bold text-red underline decoration-gold underline-offset-4">Start Here</Link> — open it, back up your records, get help.</p>
      </Container>
    </main>
  );
}
