import { createFileRoute } from "@tanstack/react-router";
import { Router, type To } from "react-router-dom";
import Index from "@/pages/Index";
import { StickyEstimateBar } from "@/components/shared/MobileStickyCTA";
import { homeHead } from "@/lib/home-seo";

// Server-rendered home (same pattern as /installation): Google receives the page's text and H1
// in the first response. The site-wide LocalBusiness JSON-LD stays in __root.tsx.
export const Route = createFileRoute("/")({
  ssr: true,
  head: homeHead,
  component: HomeRoute,
});

const href = (to: To) => typeof to === "string" ? to : `${to.pathname ?? ""}${to.search ?? ""}${to.hash ?? ""}`;
const navigator = {
  createHref: href,
  push: (to: To) => window.location.assign(href(to)),
  replace: (to: To) => window.location.replace(href(to)),
  go: (n: number) => window.history.go(n),
};

// Full-page navigation boundary, with no second App shell.
function HomeRoute() {
  return <Router location="/" navigator={navigator}><Index /><StickyEstimateBar pathname="/" fullPageNavigation /></Router>;
}
