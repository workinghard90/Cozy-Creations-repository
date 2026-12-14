import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";

import { Container } from "./Container";

export function PracticalLayout({
  title, description, children,
}: {
  title: string;
  description: string;
  children: ReactNode;
}) {
  return (
    <main id="main-content" tabIndex={-1} className="flex-1">
      <section className="practical-intro">
        <Container className="pt-3 pb-7 sm:pt-5 sm:pb-10">
          <Link to="/shop" className="demo-back"><span aria-hidden="true">←</span> Shop</Link>
          <h1 className="cozy-display mt-1">{title}</h1>
          <p className="mt-3 max-w-xl text-base leading-relaxed text-ink-soft sm:text-lg">{description}</p>
        </Container>
      </section>
      {children}
    </main>
  );
}
