import { createFileRoute, Link, notFound } from "@tanstack/react-router";

import { BrandedNotFound } from "~/components/BrandedNotFound";
import { Container } from "~/components/Container";
import { START_HERE_PRODUCTS, SUPPORT_EMAIL } from "~/data/startHere";
import { pageMeta } from "~/lib/seo";

function getProduct(id: string) {
  return START_HERE_PRODUCTS.find((product) => product.id === id);
}

export const Route = createFileRoute("/start-here/$product")({
  beforeLoad: ({ params }) => {
    if (!getProduct(params.product)) throw notFound();
  },
  head: ({ params }) => {
    const product = getProduct(params.product);
    return pageMeta(
      product ? `${product.name} — Start Here` : "Start Here",
      product
        ? `Open ${product.name}, back up your records, and get help.`
        : "Open your Cozy product, back up your records, and get help.",
    );
  },
  notFoundComponent: BrandedNotFound,
  component: StartHereProduct,
});

function StepSection({
  number,
  title,
  steps,
}: {
  number: number;
  title: string;
  steps: string[];
}) {
  return (
    <section
      aria-labelledby={`step-${number}`}
      className="rounded-3xl border border-ink/10 bg-white p-6 shadow-soft sm:p-8"
    >
      <h2 id={`step-${number}`} className="font-display text-2xl font-semibold text-ink">
        {number}. {title}
      </h2>
      <ul className="mt-4 list-disc space-y-2 pl-5 leading-relaxed text-ink/85">
        {steps.map((step) => (
          <li key={step}>{step}</li>
        ))}
      </ul>
    </section>
  );
}

function StartHereProduct() {
  const { product: productId } = Route.useParams();
  const product = getProduct(productId);
  if (!product) return <BrandedNotFound />;

  return (
    <main id="main-content" tabIndex={-1} className="flex-1">
      <Container className="py-12 sm:py-16">
        <Link
          to="/start-here"
          className="font-bold text-red underline decoration-gold underline-offset-4"
        >
          ← All Start Here pages
        </Link>
        <h1 className="mt-4 font-display text-4xl font-semibold leading-tight text-ink sm:text-5xl">
          {product.name} — Start Here
        </h1>
        <p className="mt-3 font-bold text-ink-soft">{product.price}</p>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-ink/85">
          {product.what_it_is}
        </p>
        {product.buy_url ? (
          <p className="mt-4">
            <a
              href={product.buy_url}
              className="font-bold text-red underline decoration-gold underline-offset-4"
            >
              {product.buy_url}
            </a>
          </p>
        ) : null}
        {product.free_sample_url ? (
          <p className="mt-2">
            Free sample:{" "}
            <a
              href={product.free_sample_url}
              className="font-bold text-red underline decoration-gold underline-offset-4"
            >
              {product.free_sample_url}
            </a>
          </p>
        ) : null}

        <div className="mt-8 grid gap-4">
          <StepSection number={1} title="Open it" steps={product.open_steps} />
          <StepSection number={2} title="Back up your records" steps={product.backup_steps} />
          <StepSection number={3} title="Get help" steps={product.help_steps} />
        </div>

        {product.faq.length > 0 ? (
          <section aria-labelledby="questions" className="mt-8">
            <h2 id="questions" className="font-display text-2xl font-semibold text-ink">
              Questions
            </h2>
            <dl className="mt-4 space-y-4">
              {product.faq.map(([question, answer]) => (
                <div
                  key={question}
                  className="rounded-3xl border border-ink/10 bg-white p-6 shadow-soft"
                >
                  <dt className="font-bold text-ink">{question}</dt>
                  <dd className="mt-1 leading-relaxed text-ink/85">{answer}</dd>
                </div>
              ))}
            </dl>
          </section>
        ) : null}

        {product.unverified.length > 0 ? (
          <section
            aria-labelledby="honest-status"
            className="mt-8 rounded-3xl border border-gold/50 bg-gold-soft p-6 sm:p-8"
          >
            <h2 id="honest-status" className="font-display text-2xl font-semibold text-ink">
              Honest status — not yet verified
            </h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 leading-relaxed text-ink/85">
              {product.unverified.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
        ) : null}

        <p className="mt-8 text-ink/85">
          Support:{" "}
          <a
            href={`mailto:${SUPPORT_EMAIL}`}
            className="font-bold underline decoration-gold underline-offset-4"
          >
            {SUPPORT_EMAIL}
          </a>{" "}
          · <Link to="/shop" className="font-bold underline decoration-gold underline-offset-4">Shop</Link>
        </p>
      </Container>
    </main>
  );
}
