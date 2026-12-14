import { createFileRoute, Link } from "@tanstack/react-router";

import { ArtworkFrame } from "~/components/ArtworkFrame";
import { Container } from "~/components/Container";
import { CloudDoodle, SparkleDoodle } from "~/components/doodles";
import { ShelfBook } from "~/components/ShelfBook";
import { button } from "~/components/buttonStyles";
import { assetSrc, bookSeries, getCatalogEntry, getCollection, listingProductsInCollection, pipArtwork, pipHeroArt } from "~/data/catalog";
import { pageMeta } from "~/lib/seo";

export const Route = createFileRoute("/pips-cloud-magic")({
  head: () => pageMeta(
    "Pip's Cloud Magic",
    "Read and color your way through Cloudmeadow. Find The Missing Rainbow and Pip’s Cloud Magic Coloring Book on separate shelves.",
  ),
  component: PipsCloudMagic,
});

const coloringCover = assetSrc(getCatalogEntry("coloring-books", "pips-cloud-magic-coloring-book")?.product.coverAsset);
const character = assetSrc(pipHeroArt.asset);
const gallery = pipArtwork.filter((slot) => {
  const src = assetSrc(slot.asset);
  return src && slot.id !== "pip-book-cover" && src !== coloringCover && src !== character;
});
const shelfIds = ["storybooks", "coloring-books"] as const;

function PipsCloudMagic() {
  return (
    <main id="main-content" tabIndex={-1} className="cozy-cloudmeadow flex-1">
      <section className="cloudmeadow-intro">
        <Container className="cloudmeadow-hero">
          <div>
            <Link to="/shop" className="demo-back"><span aria-hidden="true">←</span> Shop</Link>
            <h1 className="cozy-display">Pip’s Cloud Magic</h1>
            <p>Welcome to Cloudmeadow, where a little cloud-sprite and his friends find magic in small acts of kindness.</p>
            <nav aria-label="Cloudmeadow shelves" className="cloudmeadow-shelf-nav">
              <a href="#storybooks">Storybooks <span aria-hidden="true">↓</span></a>
              <a href="#coloring-books">Coloring Books <span aria-hidden="true">↓</span></a>
            </nav>
          </div>
          <div className="cloudmeadow-portrait">
            {character ? (
              <img src={character} alt={pipHeroArt.alt} decoding="async" className="cloudmeadow-character" />
            ) : coloringCover ? (
              <img src={coloringCover} alt="Pip under a rainbow, from the official coloring book cover" width={1256} height={1620} decoding="async" className="cloudmeadow-cover-crop" />
            ) : <CloudDoodle aria-hidden="true" className="mx-auto mt-12 h-20 w-32 text-lavender-deep" />}
            <SparkleDoodle aria-hidden="true" className="cloudmeadow-portrait-sparkle" />
          </div>
        </Container>
      </section>
      <Container className="cloudmeadow-shelves">
        {shelfIds.map((id) => {
          const collection = getCollection(id);
          const items = listingProductsInCollection(id);
          const series = bookSeries.find((item) => item.collectionId === id);
          return collection && (
            <section key={id} id={id} aria-labelledby={`${id}-heading`} className="cloudmeadow-shelf scroll-mt-20" data-shelf={id}>
              <div className="cloudmeadow-shelf-heading">
                <span className="cloudmeadow-shelf-mark" aria-hidden="true"><SparkleDoodle className="size-4" /></span>
                <div>
                  <h2 id={`${id}-heading`}>{collection.title}</h2>
                  {series && <p>{series.title}</p>}
                </div>
              </div>
              <div className="grid gap-4">
                {items.map((product) => (
                  <ShelfBook key={product.id} collection={collection} product={product} />
                ))}
              </div>
            </section>
          );
        })}
      </Container>
      {gallery.length > 0 && (
        <Container className="pb-10">
          <h2 className="font-display text-2xl font-semibold">Official artwork</h2>
          <div className="mt-4 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {gallery.map((slot) => <ArtworkFrame key={slot.id} src={assetSrc(slot.asset)} alt={slot.alt} label={slot.label} tone="lavender" />)}
          </div>
        </Container>
      )}
      <Container className="pb-12">
        <div className="border-t border-ink/10 pt-4">
          <Link to="/contact" className={button("quiet")}>Contact us about Cloudmeadow</Link>
          <nav aria-label="Follow Wonderfully Enchanted Chaos" className="flex flex-wrap gap-x-5">
            <a href="https://www.instagram.com/wonderfullyenchantedchaos/" className={button("quiet")}>Instagram</a>
            <a href="https://www.tiktok.com/@wonderfullyenchanedchaos" className={button("quiet")}>TikTok</a>
          </nav>
        </div>
      </Container>
    </main>
  );
}
