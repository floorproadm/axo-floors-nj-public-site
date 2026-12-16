import { createFileRoute } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";
import { buildLlmsTxt } from "@/lib/llms-txt";

// /llms.txt: Markdown overview of the business for AI assistants
// (https://llmstxt.org). Built from the same city data as the sitemap so the
// two never drift apart. Content rules live in src/lib/llms-txt.ts.
export const Route = createFileRoute("/llms.txt")({
  server: {
    handlers: {
      GET: async () =>
        new Response(buildLlmsTxt(), {
          headers: {
            "Content-Type": "text/plain; charset=utf-8",
            "X-Robots-Tag": "noindex",
            "Cache-Control": "public, max-age=3600",
          },
        }),
    },
  },
});
