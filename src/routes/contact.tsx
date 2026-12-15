import { createFileRoute } from "@tanstack/react-router";
import { Router, type To } from "react-router-dom";
import Contact from "@/pages/Contact";
import { StickyEstimateBar } from "@/components/shared/MobileStickyCTA";
import { Toaster } from "@/components/ui/toaster";

const title = "Contact AXO Floors | Free Hardwood Flooring Estimates in NJ, NY & PA";
const description =
  "Call, text or message AXO Floors for a free hardwood flooring estimate in NJ, NY and PA. After an in-home walkthrough, you get real pricing in writing.";
const url = "https://axofloorsnj.com/contact";

// Server-rendered /contact (Phase 0 PR 4b): same marketing-page pattern as /installation.
export const Route = createFileRoute("/contact")({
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
          "@type": "ContactPage",
          name: title,
          url,
          about: { "@id": "https://axofloorsnj.com" },
        }),
      },
    ],
  }),
  component: ContactRoute,
});

const href = (to: To) => (typeof to === "string" ? to : `${to.pathname ?? ""}${to.search ?? ""}${to.hash ?? ""}`);
const navigator = {
  createHref: href,
  push: (to: To) => window.location.assign(href(to)),
  replace: (to: To) => window.location.replace(href(to)),
  go: (n: number) => window.history.go(n),
};

// Full-page navigation boundary (no second App shell); the legacy App keeps /contact as a fallback.
function ContactRoute() {
  return (
    <Router location="/contact" navigator={navigator}>
      <Contact />
      <Toaster />
      <StickyEstimateBar pathname="/contact" fullPageNavigation />
    </Router>
  );
}
