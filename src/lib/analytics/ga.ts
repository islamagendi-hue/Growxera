/**
 * What is sent to Google Analytics 4. The full detail still goes to /api/events (our own store);
 * GA4 gets only the properties below, and a page_location with report IDs and report queries removed.
 * Pure functions, so they can be tested.
 */

/** The only event properties sent to GA4. */
export const GA_ALLOWED_PROPS = [
  "source",
  "cta",
  "context",
  "step",
  "screen",
  "page",
  "pages",
  "full",
  "business_model",
  "marketing_consent",
  "withReport",
  "kind",
  "metrics",
] as const;

type Props = Record<string, string | number | boolean | null | undefined>;

/** Picks the allowed properties. `context` keeps only the text before the first colon ("benchmark:cac" becomes "benchmark"). */
export function gaProps(props: Props): Record<string, string | number | boolean> {
  const out: Record<string, string | number | boolean> = {};
  for (const key of GA_ALLOWED_PROPS) {
    const v = props[key];
    if (v === undefined || v === null) continue;
    out[key] = key === "context" && typeof v === "string" ? v.split(":")[0] : v;
  }
  return out;
}

const REPORT_PATH = /^(\/report|\/account\/reports)\/[^/]+/;
const QUERY_DROP = ["report", "reportId", "report_id", "id", "token", "session", "sessionId"];

/** The page address sent to GA4: report IDs become ":id", report pages lose their query, and ID-like parameters are dropped everywhere. */
export function gaPageLocation(href: string): string {
  let url: URL;
  try {
    url = new URL(href);
  } catch {
    return href.split(/[?#]/)[0];
  }
  const isReport = REPORT_PATH.test(url.pathname);
  const path = url.pathname.replace(REPORT_PATH, (_m, base: string) => `${base}/:id`);
  const params = new URLSearchParams(url.search);
  if (isReport) return `${url.origin}${path}`;
  for (const k of QUERY_DROP) params.delete(k);
  const q = params.toString();
  return `${url.origin}${path}${q ? `?${q}` : ""}`;
}
