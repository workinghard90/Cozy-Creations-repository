import { createFileRoute } from "@tanstack/react-router";

import { Container } from "~/components/Container";
import { PracticalLayout } from "~/components/PracticalLayout";
import { ToolkitCard } from "~/components/ToolkitCard";
import { pageMeta } from "~/lib/seo";

export const Route = createFileRoute("/digital-tools")({
  head: () => pageMeta("Digital Tools", "Browse the Cozy digital workbench for practical templates, trackers, and printables."),
  component: DigitalToolsPage,
});

function DigitalToolsPage() {
  return (
    <PracticalLayout title="Digital Tools" description="Practical templates and printables for everyday work.">
      <Container className="pt-6 pb-12 sm:pt-9 sm:pb-16">
        <ToolkitCard />
      </Container>
    </PracticalLayout>
  );
}
