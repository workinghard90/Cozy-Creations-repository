import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/books/coloring-books")({
  beforeLoad: () => {
    throw redirect({ to: "/pips-cloud-magic", hash: "coloring-books" });
  },
});
