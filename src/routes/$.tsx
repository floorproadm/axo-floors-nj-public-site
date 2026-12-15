import { createFileRoute } from "@tanstack/react-router";
import { ClientOnly } from "@tanstack/react-router";
import App from "../App";
import { isLegacyAppPath, isPrivateAppPath } from "@/lib/legacy-app-routes";
import { notFoundResponse } from "@/lib/not-found-response";

export const Route = createFileRoute("/$")({
  ssr: false,
  // Real 404 for URLs the legacy App does not know; known paths continue to the client-rendered App.
  server: {
    handlers: {
      ANY: async ({ request, next }) => {
        const path = new URL(request.url).pathname;
        if (!isLegacyAppPath(path)) return notFoundResponse();
        const result = await next();
        // Token links and account pages must never be indexed, even if a link leaks.
        if (isPrivateAppPath(path)) {
          const response = result instanceof Response ? result : (result as { response?: Response }).response;
          try {
            response?.headers.set("X-Robots-Tag", "noindex, nofollow");
          } catch {
            // Immutable headers: the robots meta from head() still applies.
          }
        }
        return result;
      },
    },
  },
  head: ({ params }) => {
    const isEstimate = params._splat === "get-started";
    const title = isEstimate ? "Get Started — Tell Us About Your Floors | AXO Floors NJ" : "AXO Floors NJ — Flooring Services & Projects";
    const description = isEstimate ? "Answer a few quick questions about your flooring project and the AXO Floors team will reach out to discuss your goals and next steps." : "Explore AXO Floors services, completed flooring projects and contact options.";
    const robots = isPrivateAppPath(`/${params._splat ?? ""}`) ? [{ name: "robots", content: "noindex, nofollow" }] : [];
    return { meta: [
      { title }, { name: "description", content: description }, ...robots,
      { property: "og:title", content: title }, { property: "og:description", content: description },
      { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
    ] };
  },
  component: AppRoute,
});

function AppRoute() {
  return (
    <ClientOnly fallback={<div style={{ minHeight: "100vh" }} />}>
      <App />
    </ClientOnly>
  );
}
