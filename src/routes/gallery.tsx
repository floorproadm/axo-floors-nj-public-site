import { createFileRoute } from "@tanstack/react-router";
import { Router, type To } from "react-router-dom";
import Gallery from "@/pages/Gallery";
import { StickyEstimateBar } from "@/components/shared/MobileStickyCTA";
import { Toaster } from "@/components/ui/toaster";

const title = "Hardwood Flooring Project Gallery | AXO Floors NJ";
const description =
  "Browse AXO Floors hardwood flooring projects in albums organized by project type, from refinishing to installations, plus short project videos.";
const url = "https://axofloorsnj.com/gallery";

// Server-rendered /gallery (Phase 0 PR 4c): same marketing-page pattern as /installation.
export const Route = createFileRoute("/gallery")({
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
          "@type": "CollectionPage",
          name: "AXO Floors Project Gallery",
          url,
          about: { "@id": "https://axofloorsnj.com" },
        }),
      },
    ],
  }),
  component: GalleryRoute,
});

const href = (to: To) => (typeof to === "string" ? to : `${to.pathname ?? ""}${to.search ?? ""}${to.hash ?? ""}`);
const navigator = {
  createHref: href,
  push: (to: To) => window.location.assign(href(to)),
  replace: (to: To) => window.location.replace(href(to)),
  go: (n: number) => window.history.go(n),
};

// Full-page navigation boundary (no second App shell); the legacy App keeps /gallery as a fallback.
function GalleryRoute() {
  return (
    <Router location="/gallery" navigator={navigator}>
      <Gallery />
      <Toaster />
      <StickyEstimateBar pathname="/gallery" fullPageNavigation />
    </Router>
  );
}
