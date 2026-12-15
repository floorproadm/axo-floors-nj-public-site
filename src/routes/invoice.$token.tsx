import { createFileRoute } from "@tanstack/react-router";
import { operationalMethodNotAllowed, operationalRedirect } from "@/lib/operational-redirect";

// Token pages are served by FloorPRO (DEC-050 / DEC-059): 302, no page, no lookup.
export const Route = createFileRoute("/invoice/$token")({
  server: {
    handlers: {
      GET: ({ params }) => operationalRedirect("invoice", params.token),
      ANY: () => operationalMethodNotAllowed(),
    },
  },
});
