import { createFileRoute, notFound } from "@tanstack/react-router";
import { Router } from "react-router-dom";
import { PUBLIC_SITE_URL } from "@/lib/constants";
import NotFoundShell from "@/components/locations/ssr/NotFoundShell";
import { StickyEstimateBar } from "@/components/shared/MobileStickyCTA";
import RefinishingCityPage, { refinishingCityFaqs } from "@/pages/RefinishingCityPage";
import {
  getRefinishingCity,
  isRefinishingCityIndexable,
  refinishingCityPath,
} from "@/data/refinishingCityPages";

/**
 * City Stack level 3: /service-areas/new-jersey/{city}/hardwood-floor-refinishing.
 * Server-rendered for every published NJ city. robots stays "noindex, follow" (and the
 * page stays out of the sitemap) until the city is listed in REFINISHING_CITY_INDEXABLE.
 */
export const Route = createFileRoute("/service-areas/new-jersey/$slug_/hardwood-floor-refinishing")(
  {
    loader: ({ params }) => {
      const loc = getRefinishingCity(params.slug);
      if (!loc) throw notFound();
      return { loc };
    },
    head: ({ loaderData }) => {
      const loc = loaderData?.loc;
      if (!loc) {
        return {
          meta: [
            { title: "Page not found | AXO Floors NJ" },
            { name: "robots", content: "noindex, follow" },
          ],
        };
      }
      const city = `${loc.cityName}, ${loc.stateCode}`;
      const url = `${PUBLIC_SITE_URL}${refinishingCityPath(loc.slug)}`;
      const cityUrl = `${PUBLIC_SITE_URL}/service-areas/new-jersey/${loc.slug}`;
      const title = `Hardwood Floor Refinishing in ${city} | AXO Floors`;
      const description = `Hardwood floor sanding and refinishing in ${city}: worn finish, scratches and color changes, with on-floor stain samples. Free estimates.`;
      const faqs = refinishingCityFaqs(loc.cityName);
      const jsonLd = [
        {
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: `${PUBLIC_SITE_URL}/` },
            {
              "@type": "ListItem",
              position: 2,
              name: "New Jersey Service Areas",
              item: `${PUBLIC_SITE_URL}/service-areas/new-jersey`,
            },
            { "@type": "ListItem", position: 3, name: city, item: cityUrl },
            { "@type": "ListItem", position: 4, name: "Hardwood Floor Refinishing", item: url },
          ],
        },
        {
          "@context": "https://schema.org",
          "@type": "Service",
          name: `Hardwood Floor Refinishing in ${city}`,
          serviceType: "Hardwood floor refinishing",
          url,
          provider: {
            "@type": "LocalBusiness",
            "@id": PUBLIC_SITE_URL,
            name: "AXO Floors NJ",
            url: PUBLIC_SITE_URL,
          },
          areaServed: {
            "@type": "City",
            name: loc.cityName,
            containedInPlace: { "@type": "State", name: loc.state },
          },
        },
        {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map(([q, a]) => ({
            "@type": "Question",
            name: q,
            acceptedAnswer: { "@type": "Answer", text: a },
          })),
        },
      ];
      return {
        meta: [
          { title },
          { name: "description", content: description },
          {
            name: "robots",
            content: isRefinishingCityIndexable(loc.slug) ? "index, follow" : "noindex, follow",
          },
          { property: "og:title", content: title },
          { property: "og:description", content: description },
          { property: "og:url", content: url },
          { property: "og:type", content: "website" },
        ],
        links: [{ rel: "canonical", href: url }],
        scripts: jsonLd.map((data) => ({
          type: "application/ld+json",
          children: JSON.stringify(data),
        })),
      };
    },
    ssr: true,
    component: RefinishingCityRoute,
    notFoundComponent: NotFoundShell,
  },
);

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

function RefinishingCityRoute() {
  const { loc } = Route.useLoaderData();
  const path = refinishingCityPath(loc.slug);
  return (
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    <Router location={path} navigator={navigator as any}>
      <RefinishingCityPage location={loc} />
      <StickyEstimateBar pathname={path} fullPageNavigation />
    </Router>
  );
}
