/**
 * Operational token links now live in FloorPRO (Project A) — DEC-043 / DEC-050 / DEC-059.
 *
 * Old links such as axofloorsnj.com/estimate/<token> answer an HTTP 302 to the
 * same path on OPERATIONAL_ORIGIN. Contract (TB-040 design v1.1, §4.2):
 *  - one compile-time destination, never derived from the request host, headers,
 *    query string or path; a marketing host can never be the destination (no loop);
 *  - only token shapes verified in production are forwarded; anything else is 404;
 *  - query strings are dropped (no FloorPRO token page reads one);
 *  - no HTML, no scripts, no analytics, no Supabase call, the token is never logged;
 *  - no-store / no-referrer / noindex on every response.
 * /portal is NOT redirected yet: it waits for gate G1 (TB-034 A0), DEC-059.
 */
export const OPERATIONAL_ORIGIN = "https://floorpro.app" as const;

export const MARKETING_HOSTS = ["axofloorsnj.com", "www.axofloorsnj.com"] as const;

// Type-level guard: `tsc` fails if the destination is ever pointed at a marketing host.
// (portal.axofloorsnj.com stays allowed on purpose: DEC-059 phase 2 serves it from FloorPRO.)
type MarketingOrigin = `https://${(typeof MARKETING_HOSTS)[number]}${"" | `/${string}`}`;
type NotMarketing<T extends string> = T extends MarketingOrigin ? never : T;
const _destinationIsNotMarketing: NotMarketing<typeof OPERATIONAL_ORIGIN> = OPERATIONAL_ORIGIN;
void _destinationIsNotMarketing;

/** Token shapes verified in production on 2026-12-14 (counts only, no values read). */
export const TOKEN_SHAPES = {
  // estimates.share_token: 48 lowercase hex
  estimate: /^[0-9a-f]{48}$/,
  // invoices.share_token: 32 hex, plus one uuid-shaped value; links also fall back to the invoice id (uuid)
  invoice: /^(?:[0-9a-f]{32}|[0-9a-f]{48}|[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})$/,
  // project_measurements.share_token: 48 lowercase hex
  m: /^[0-9a-f]{48}$/,
} as const;

export type OperationalRoute = keyof typeof TOKEN_SHAPES;

/** Throws if the destination is not a single https origin outside the marketing hosts. */
export function assertOperationalOrigin(origin: string): string {
  const url = new URL(origin);
  if (url.protocol !== "https:" || url.origin !== origin) {
    throw new Error("OPERATIONAL_ORIGIN must be a bare https origin");
  }
  const host = url.hostname.toLowerCase().replace(/\.+$/, "");
  if ((MARKETING_HOSTS as readonly string[]).includes(host)) {
    throw new Error("OPERATIONAL_ORIGIN must not be a marketing host (redirect loop)");
  }
  return origin;
}

/**
 * Checked per request, never at module load: a throw at load time would take every SSR page
 * down (the server entry is shared). A bad destination fails closed on these routes only (404).
 */
function destinationIsSafe(): boolean {
  try {
    assertOperationalOrigin(OPERATIONAL_ORIGIN);
    return true;
  } catch {
    return false;
  }
}

const HEADERS = {
  "Cache-Control": "no-store",
  "Referrer-Policy": "no-referrer",
  "X-Robots-Tag": "noindex",
} as const;

export function operationalRedirect(route: OperationalRoute, token: unknown): Response {
  const value = typeof token === "string" ? token : "";
  if (!destinationIsSafe() || !TOKEN_SHAPES[route].test(value)) {
    return new Response(null, { status: 404, headers: HEADERS });
  }
  return new Response(null, {
    status: 302,
    headers: { ...HEADERS, Location: `${OPERATIONAL_ORIGIN}/${route}/${encodeURIComponent(value)}` },
  });
}

/**
 * Any method other than GET/HEAD (POST, PUT…) on these paths: 405, no page, no scripts,
 * no analytics (without this, TanStack Start would render the root HTML shell).
 */
export function operationalMethodNotAllowed(): Response {
  return new Response(null, { status: 405, headers: { ...HEADERS, Allow: "GET, HEAD" } });
}
