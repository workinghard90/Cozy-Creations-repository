import { createFileRoute, Link } from "@tanstack/react-router";

import { Container } from "~/components/Container";
import { START_HERE_PRODUCTS, SUPPORT_EMAIL } from "~/data/startHere";
import { pageMeta } from "~/lib/seo";

export const Route = createFileRoute("/start-here/")({
  head: () =>
    pageMeta(
      "Start Here",
      "Open your Cozy product, back up your records, and get help — one clear page per product.",
    ),
  component: StartHereIndex,
});

function StartHereIndex() {
  return (
    <main id="main-content" tabIndex={-1} className="flex-1">
      <Container className="py-12 sm:py-16">
        <h1 className="font-display text-4xl font-semibold leading-tight text-ink sm:text-5xl">
          Start Here
        </h1>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-ink/85">
          Bought something Cozy? Pick your product below. Every page starts the same way:
          1. Open it, 2. Back up your records, 3. Get help.
        </p>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2">
          {START_HERE_PRODUCTS.map((product) => (
            <li key={product.id}>
              <Link
                to="/start-here/$product"
                params={{ product: product.id }}
                className="block h-full rounded-3xl border border-ink/10 bg-white p-6 shadow-soft transition-colors hover:border-gold/60 focus-visible:outline-gold"
              >
                <span className="font-display text-2xl font-semibold text-ink">
                  {product.name}
                </span>
                <span className="mt-1 block text-sm font-bold text-ink-soft">
                  {product.price}
                </span>
                <span className="mt-3 block leading-relaxed text-ink/85">
                  {product.what_it_is}
                </span>
                <span className="mt-4 block font-bold text-red">
                  Open the Start Here page →
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-8 text-ink/85">
          Still stuck? Email{" "}
          <a
            href={`mailto:${SUPPORT_EMAIL}`}
            className="font-bold underline decoration-gold underline-offset-4"
          >
            {SUPPORT_EMAIL}
          </a>{" "}
          — never send your password or payment details.
        </p>
      </Container>
    </main>
  );
}
