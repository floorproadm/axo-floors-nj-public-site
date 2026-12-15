// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - tanstackStart, viteReact, tailwindcss, tsConfigPaths, nitro (build-only using cloudflare as a default target),
//     componentTagger (dev-only), VITE_* env injection, @ path alias, React/TanStack dedupe,
//     error logger plugins, and sandbox detection (port/host/strictPort).
// You can pass additional config via defineConfig({ vite: { ... }, etc... }) if needed.
/// <reference types="vitest/config" />
import { defineConfig } from "@lovable.dev/vite-tanstack-config";
import { configDefaults } from "vitest/config";
import { OPERATIONAL_ORIGIN, assertOperationalOrigin } from "./src/lib/operational-redirect";

export default defineConfig({
  vite: {
    plugins: [
      {
        // DEC-059: the operational token redirects (/estimate, /invoice, /m) must never point back at
        // a marketing host (redirect loop). Fails the build — and the dev server — before anything ships.
        name: "operational-origin-guard",
        buildStart() {
          assertOperationalOrigin(OPERATIONAL_ORIGIN);
        },
      },
    ],
    test: {
      // src/lib/meta-capi-connector.test.ts only works under vitest.meta.config.ts; under this config it
      // reaches the production backend. Run it with: npx vitest run -c vitest.meta.config.ts
      exclude: [...configDefaults.exclude, "src/lib/meta-capi-connector.test.ts"],
    },
  },
  tanstackStart: {
    // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
    // nitro/vite builds from this
    server: { entry: "server" },
  },
});
