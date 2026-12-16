import { PUBLIC_SITE_URL } from "@/lib/constants";
import { getPublishedLocations } from "@/data/njLocations";

/**
 * /llms.txt — a short Markdown overview of AXO Floors for AI assistants
 * (format: https://llmstxt.org). Public copy, American English.
 *
 * Only facts that every page of the site already states the same way go
 * here. Years in business, licence, insurance, warranty and dust claims stay
 * out until the owner confirms them (audit 15/12, Q2–Q4), and the test in
 * llms-txt.test.ts fails if one slips in.
 */
export const PUBLIC_PHONE = "(732) 351-8653";

const link = (path: string, title: string, note?: string) =>
  `- [${title}](${PUBLIC_SITE_URL}${path})${note ? `: ${note}` : ""}`;

export function buildLlmsTxt(): string {
  const cities = getPublishedLocations()
    .filter((l) => l.indexable)
    .map((l) =>
      link(`/service-areas/new-jersey/${l.slug}`, `${l.cityName}, ${l.stateCode}`, `${l.county} County`),
    );

  return [
    "# AXO Floors",
    "",
    "> AXO Floors is a family-owned hardwood flooring company in New Jersey. It installs, sands and refinishes hardwood floors and stairs for homes in New Jersey, New York and Pennsylvania. AXO Floors offers free in-home estimates.",
    "",
    "AXO Floors is run by a father and son: Ademir (owner) and Eduardo (general manager). Both lead the work from the job site.",
    "",
    `- Phone and text: ${PUBLIC_PHONE}`,
    `- Free estimate request: ${PUBLIC_SITE_URL}/get-started`,
    "- Service area: New Jersey, New York and Pennsylvania",
    "",
    "## Services",
    "",
    link("/refinishing", "Hardwood floor refinishing", "sanding, custom stain colors and finish options"),
    link("/installation", "Hardwood floor installation", "solid and engineered hardwood; straight, diagonal, herringbone and chevron layouts"),
    link("/stairs", "Stairs and railings", "stair refinishing, new treads, handrails and balusters"),
    link("/finishes", "Finishes, sealers and additives", "the LOBA and Bona products AXO Floors uses and what each one is for"),
    link("/stain-gallery", "Stain gallery", "stain colors shown on White Oak and Red Oak"),
    "",
    "## Service areas",
    "",
    link("/service-areas/new-jersey", "New Jersey service areas"),
    link("/service-areas/new-jersey/monmouth-county", "Monmouth County, NJ"),
    ...cities,
    "",
    "## About and contact",
    "",
    link("/about", "About AXO Floors", "the family behind the company"),
    link("/gallery", "Project gallery", "photos of completed AXO Floors projects"),
    link("/contact", "Contact"),
    link("/get-started", "Request a free estimate"),
    "",
    "## Optional",
    "",
    link("/blog", "Blog", "hardwood floor guides from AXO Floors"),
    link("/privacy-policy", "Privacy policy"),
    "",
  ].join("\n");
}
