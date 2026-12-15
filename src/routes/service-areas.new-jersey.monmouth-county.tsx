import { createFileRoute } from "@tanstack/react-router";
import { Router } from "react-router-dom";
import MonmouthCountyHub, { MONMOUTH_FAQS } from "@/pages/MonmouthCountyHub";
import { StickyEstimateBar } from "@/components/shared/MobileStickyCTA";
import { PUBLIC_SITE_URL } from "@/lib/constants";
import { MONMOUTH_COUNTY_PATH } from "@/data/countyHubs";

const URL = `${PUBLIC_SITE_URL}${MONMOUTH_COUNTY_PATH}`;
// The page renders no SEOHead; this head() is the only source of metadata.
const TITLE = "Hardwood Flooring in Monmouth County, NJ | AXO Floors";
const DESCRIPTION =
  "Hardwood floor installation, sanding and refinishing across Monmouth County, NJ, from Long Branch and Fair Haven to Manalapan. Free estimates.";

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${PUBLIC_SITE_URL}/` },
      { "@type": "ListItem", position: 2, name: "New Jersey Service Areas", item: `${PUBLIC_SITE_URL}/service-areas/new-jersey` },
      { "@type": "ListItem", position: 3, name: "Monmouth County", item: URL },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Hardwood Flooring in Monmouth County, NJ",
    serviceType: "Hardwood floor installation, sanding and refinishing",
    url: URL,
    areaServed: { "@type": "AdministrativeArea", name: "Monmouth County, New Jersey" },
    provider: {
      "@type": "HomeAndConstructionBusiness",
      "@id": "https://axofloorsnj.com",
      name: "AXO Floors NJ",
      telephone: "+1-732-351-8653",
      url: "https://axofloorsnj.com",
    },
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: MONMOUTH_FAQS.map(([q, a]) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a },
    })),
  },
];

export const Route = createFileRoute("/service-areas/new-jersey/monmouth-county")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { name: "robots", content: "index, follow" },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: URL },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESCRIPTION },
    ],
    links: [{ rel: "canonical", href: URL }],
    scripts: jsonLd.map((data) => ({ type: "application/ld+json", children: JSON.stringify(data) })),
  }),
  ssr: true,
  component: MonmouthCountyRoute,
});

const toHref = (to: unknown) =>
  typeof to === "string"
    ? to
    : `${(to as { pathname?: string }).pathname ?? ""}${(to as { search?: string }).search ?? ""}${(to as { hash?: string }).hash ?? ""}`;

// Server-rendered shell; links do full page loads so analytics sees one page load per visit.
const navigator = {
  createHref: toHref,
  push: (to: unknown) => window.location.assign(toHref(to)),
  replace: (to: unknown) => window.location.replace(toHref(to)),
  go: (n: number) => window.history.go(n),
  back: () => window.history.back(),
  forward: () => window.history.forward(),
};

function MonmouthCountyRoute() {
  return (
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    <Router location={MONMOUTH_COUNTY_PATH} navigator={navigator as any}>
      <MonmouthCountyHub />
      <StickyEstimateBar pathname={MONMOUTH_COUNTY_PATH} fullPageNavigation />
    </Router>
  );
}
