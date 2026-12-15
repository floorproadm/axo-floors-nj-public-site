import { createFileRoute } from "@tanstack/react-router";
import { Router, type To } from "react-router-dom";
import StainGallery from "@/pages/StainGallery";
import { StickyEstimateBar } from "@/components/shared/MobileStickyCTA";
import { Toaster } from "@/components/ui/toaster";

const title = "Stain Gallery: Hardwood Floor Stain Colors | AXO Floors";
const description =
  "Browse hardwood floor stain colors shown on White Oak and Red Oak, from Golden Oak to Ebony, and book a free in-home color test with AXO Floors.";
const url = "https://axofloorsnj.com/stain-gallery";

// Server-rendered /stain-gallery (Phase 0 PR 4d): same marketing-page pattern as /installation.
export const Route = createFileRoute("/stain-gallery")({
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
          name: "AXO Floors Stain Gallery",
          url,
          about: { "@id": "https://axofloorsnj.com" },
        }),
      },
    ],
  }),
  component: StainGalleryRoute,
});

const href = (to: To) => (typeof to === "string" ? to : `${to.pathname ?? ""}${to.search ?? ""}${to.hash ?? ""}`);
const navigator = {
  createHref: href,
  push: (to: To) => window.location.assign(href(to)),
  replace: (to: To) => window.location.replace(href(to)),
  go: (n: number) => window.history.go(n),
};

// Full-page navigation boundary (no second App shell); the legacy App keeps /stain-gallery as a fallback.
function StainGalleryRoute() {
  return (
    <Router location="/stain-gallery" navigator={navigator}>
      <StainGallery />
      <Toaster />
      <StickyEstimateBar pathname="/stain-gallery" fullPageNavigation />
    </Router>
  );
}
