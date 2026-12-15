// Single source for the home page's metadata: the SSR route head() and the page's SEOHead
// must carry identical values (AGENTS.md), so both read them from here.
export const HOME_URL = "https://axofloorsnj.com/";
export const HOME_TITLE = "Hardwood Floor Installation & Refinishing in NJ, NY & PA | AXO Floors";
export const HOME_DESCRIPTION =
  "Hardwood floor installation, sanding & refinishing across New Jersey, New York & Pennsylvania. Licensed & insured. Free estimates: (732) 351-8653.";
export const HOME_KEYWORDS =
  "hardwood flooring NJ, hardwood floor refinishing, hardwood floor installation, floor sanding, New Jersey, New York, Pennsylvania, AXO Floors";

export function homeHead() {
  return {
    meta: [
      { title: HOME_TITLE },
      { name: "description", content: HOME_DESCRIPTION },
      { name: "keywords", content: HOME_KEYWORDS },
      { property: "og:title", content: HOME_TITLE },
      { property: "og:description", content: HOME_DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: HOME_URL },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: HOME_TITLE },
      { name: "twitter:description", content: HOME_DESCRIPTION },
    ],
    links: [{ rel: "canonical", href: HOME_URL }],
  };
}
