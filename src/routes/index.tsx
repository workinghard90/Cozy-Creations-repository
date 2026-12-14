import { createFileRoute, Link } from "@tanstack/react-router";

import { Container } from "~/components/Container";
import { SparkleDoodle } from "~/components/doodles";
import { assetSrc, getCatalogEntry } from "~/data/catalog";
import { pageMeta } from "~/lib/seo";

const vehicleCover = assetSrc(getCatalogEntry("logbooks-journals", "vehicle-maintenance-logbook")?.product.coverAsset);
const pipCover = assetSrc(getCatalogEntry("coloring-books", "pips-cloud-magic-coloring-book")?.product.coverAsset);

export const Route = createFileRoute("/")({
  head: () =>
    pageMeta(
      "Cozy Creations by Autumn™ — A Little Magic in Every Creation.",
      "Shop practical logbooks, tools, and apps, or explore Pip’s storybooks and coloring books from Cozy Creations by Autumn™.",
    ),
  component: Home,
});

function Home() {
  return (
    <main id="main-content" tabIndex={-1} className="cozy-landing flex-1">
      <Container className="pt-5 pb-10 sm:pt-8 sm:pb-16">
        <section className="cozy-home-hero">
          <div className="cozy-home-copy">
            <h1 className="cozy-display">
              A little magic.<br />
              <em>A little order.</em>
            </h1>
            <p>Practical tools for everyday life and a cloud full of stories.</p>
            <Link to="/shop" className="cozy-primary-button">Explore the Shop <span aria-hidden="true">→</span></Link>
          </div>
          <div className="cozy-cover-display" aria-hidden="true">
            <span className="cozy-cover-arch" />
            <SparkleDoodle className="absolute top-[22%] left-[14%] size-5 text-[#96733f] sm:size-7" />
            <SparkleDoodle className="absolute right-[13%] bottom-[20%] size-4 text-[#96733f] sm:size-6" />
            {vehicleCover && <img src={vehicleCover} srcSet={[320, 640].map((width) => assetSrc(`/covers/vehicle-maintenance-logbook-${width}.webp`) + ` ${width}w`).join(", ")} sizes="(min-width: 640px) 240px, 140px" alt="" width={713} height={1080} decoding="async" className="cozy-cover-vehicle" />}
            {pipCover && <img src={pipCover} srcSet={[320, 640].map((width) => assetSrc(`/covers/pips-cloud-magic-coloring-book-${width}.webp`) + ` ${width}w`).join(", ")} sizes="(min-width: 640px) 240px, 140px" alt="" width={1256} height={1620} decoding="async" className="cozy-cover-pip" />}
          </div>
        </section>

        <nav aria-label="Find your collection" className="cozy-home-paths">
          <Link to="/shop" hash="logbooks" className="cozy-path cozy-path-practical">
            <div>
              <h2>Everyday essentials</h2>
              <p>Logbooks, digital tools, and apps</p>
            </div>
            <span aria-hidden="true">→</span>
          </Link>
          <Link to="/pips-cloud-magic" className="cozy-path cozy-path-pip">
            <div>
              <h2>Pip’s Cloud Magic</h2>
              <p>Storybooks and coloring in Cloudmeadow</p>
            </div>
            <span aria-hidden="true">→</span>
          </Link>
        </nav>
      </Container>
    </main>
  );
}
