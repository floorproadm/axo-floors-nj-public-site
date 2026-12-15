/**
 * Paths the legacy react-router App (src/App.tsx) can render through the
 * catch-all route src/routes/$.tsx. The catch-all answers a real HTTP 404 for
 * anything else, so unknown URLs stop returning 200 with an empty page (soft 404).
 *
 * Keep this list in sync with the <Route path> entries in src/App.tsx;
 * src/lib/legacy-app-routes.test.ts fails when they drift apart.
 */
export const LEGACY_APP_ROUTES = [
  "/",
  "/installation",
  "/hardwood-flooring",
  "/refinishing",
  "/sanding-and-refinish",
  "/stairs",
  "/gallery",
  "/stain-gallery",
  "/contact",
  "/about",
  "/quiz",
  "/get-started",
  "/thank-you",
  "/schedule-estimate",
  "/referral-program",
  "/referral/auth",
  "/reset-password",
  "/builders",
  "/realtors",
  "/partner-program",
  "/floor-diagnostic",
  "/review-request",
  "/shared/:token",
  "/share/before-after/:token",
  "/invoice/:token",
  "/proposal/:token",
  "/proposal/:token/invoice",
  "/portal/:token",
  "/estimate/:token",
  "/m/:token",
  "/hub",
  "/auth",
  "/service-areas/new-jersey",
  "/service-areas/new-jersey/:slug",
] as const;

// react-router matches case-insensitively and ignores a trailing slash; do the same.
const escapeRegExp = (text: string) => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const toMatcher = (route: string) =>
  new RegExp(
    `^${route
      .split("/")
      .map((segment) => (segment.startsWith(":") ? "[^/]+" : escapeRegExp(segment)))
      .join("/")}$`,
    "i",
  );
const matchers = LEGACY_APP_ROUTES.map(toMatcher);

export function isLegacyAppPath(pathname: string): boolean {
  const path = pathname.length > 1 ? pathname.replace(/\/+$/, "") || "/" : pathname;
  return matchers.some((m) => m.test(path));
}

/**
 * Legacy App paths that are private: links that carry a customer token, and account pages.
 * The catch-all marks them noindex (X-Robots-Tag header and robots meta) so a leaked link
 * never shows up in search results.
 */
export const PRIVATE_APP_ROUTES = [
  "/shared/:token",
  "/share/before-after/:token",
  "/proposal/:token",
  "/proposal/:token/invoice",
  "/portal/:token",
  "/invoice/:token",
  "/estimate/:token",
  "/m/:token",
  "/auth",
  "/referral/auth",
  "/reset-password",
] as const;

const privateMatchers = PRIVATE_APP_ROUTES.map(toMatcher);

export function isPrivateAppPath(pathname: string): boolean {
  const path = pathname.length > 1 ? pathname.replace(/\/+$/, "") || "/" : pathname;
  return privateMatchers.some((m) => m.test(path));
}
