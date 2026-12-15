import { createFileRoute } from "@tanstack/react-router";
import { Router, type To } from "react-router-dom";
import About from "@/pages/About";
import { StickyEstimateBar } from "@/components/shared/MobileStickyCTA";

const title = "About AXO Floors | Father-and-Son Flooring in NJ, NY & PA";
const description =
  "Meet AXO Floors, a family-owned hardwood flooring company led by Ademir and Eduardo, installing and refinishing floors across NJ, NY and PA for over a decade.";
const url = "https://axofloorsnj.com/about";

// Server-rendered /about (Phase 0 PR 4a): same marketing-page pattern as /installation.
export const Route = createFileRoute("/about")({
  ssr: true,
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: url },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
    ],
    links: [{ rel: "canonical", href: url }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "AboutPage",
          name: "About AXO Floors",
          url,
          about: { "@id": "https://axofloorsnj.com" },
        }),
      },
    ],
  }),
  component: AboutRoute,
});

const href = (to: To) => (typeof to === "string" ? to : `${to.pathname ?? ""}${to.search ?? ""}${to.hash ?? ""}`);
const navigator = {
  createHref: href,
  push: (to: To) => window.location.assign(href(to)),
  replace: (to: To) => window.location.replace(href(to)),
  go: (n: number) => window.history.go(n),
};

// Full-page navigation boundary (no second App shell); the legacy App keeps /about as a fallback.
function AboutRoute() {
  return (
    <Router location="/about" navigator={navigator}>
      <About />
      <StickyEstimateBar pathname="/about" fullPageNavigation />
    </Router>
  );
}
