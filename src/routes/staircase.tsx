import { createFileRoute } from "@tanstack/react-router";

// /staircase was listed in the old robots.txt; send any old links to the canonical stairs page.
export const Route = createFileRoute("/staircase")({
  server: { handlers: { GET: () => new Response(null, { status: 301, headers: { Location: "/stairs" } }) } },
});
