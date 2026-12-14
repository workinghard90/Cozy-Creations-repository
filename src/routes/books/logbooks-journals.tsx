import { createFileRoute, notFound } from "@tanstack/react-router";

import { Container } from "~/components/Container";
import { PracticalLayout } from "~/components/PracticalLayout";
import { ShelfBook } from "~/components/ShelfBook";
import { VehicleSamplePreview } from "~/components/VehicleSamplePreview";
import { getCollection, listingProductsInCollection, mileageListingSlug } from "~/data/catalog";
import { pageMeta } from "~/lib/seo";

export const Route = createFileRoute("/books/logbooks-journals")({
  head: () => pageMeta(
    "Logbooks & Journals",
    "Practical logbooks and journals, including the Vehicle Maintenance Logbook and two layouts of the Business Mileage Logbook.",
  ),
  component: LogbooksJournalsPage,
});

function LogbooksJournalsPage() {
  const collection = getCollection("logbooks-journals");
  if (!collection) throw notFound();

  return (
    <PracticalLayout title={collection.title} description={collection.blurb}>
      <Container className="pt-6 pb-8 sm:pt-9 sm:pb-12">
        <h2 className="sr-only">Printed logbooks</h2>
        <div className="grid items-start gap-4 lg:grid-cols-2 lg:gap-6">
          {listingProductsInCollection(collection.id).map((product) => {
            const quoteSample = product.id === "vehicle-maintenance-logbook"
              ? product.sampleAssets?.find((sample) => sample.src.endsWith("/quote.webp")) : undefined;
            const isMileage = product.slug === mileageListingSlug;
            return (
              <ShelfBook
                key={product.id}
                collection={collection}
                product={product}
                summary={isMileage ? "Standard · 5 trips per page. Compact · 8 trips per page." : undefined}
                actions={quoteSample && <VehicleSamplePreview sample={quoteSample.src} primary />}
                linkLabel={isMileage ? "Compare the two layouts" : product.status === "available" ? "View buying options" : "View book details"}
                primary={isMileage}
              />
            );
          })}
        </div>
      </Container>
      <Container className="pb-12">
        <nav aria-label="Follow Cozy Creations by Autumn" className="border-t border-ink/10 pt-5">
          <h2 className="font-display text-xl font-semibold">Follow Cozy Creations by Autumn</h2>
          <div className="flex flex-wrap gap-x-6">
            <a className="inline-flex min-h-11 items-center font-bold underline underline-offset-4" href="https://www.tiktok.com/@cozycreationsbyautumn">TikTok</a>
            <a className="inline-flex min-h-11 items-center font-bold underline underline-offset-4" href="https://www.instagram.com/cozy_creationsbyautumn/">Instagram</a>
          </div>
        </nav>
      </Container>
    </PracticalLayout>
  );
}
