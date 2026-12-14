import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/books/storybooks")({
  beforeLoad: () => {
    throw redirect({ to: "/pips-cloud-magic", hash: "storybooks" });
  },
});
