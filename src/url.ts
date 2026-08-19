const TRACKING_PARAMETERS = new Set(["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content", "gclid"]);

export function normalizeUrl(input: string): string {
  const url = new URL(input);
  url.hash = "";
  url.hostname = url.hostname.toLowerCase();
  for (const key of [...url.searchParams.keys()]) {
    if (TRACKING_PARAMETERS.has(key.toLowerCase())) url.searchParams.delete(key);
  }
  url.searchParams.sort();
  if (url.pathname !== "/") url.pathname = url.pathname.replace(/\/+$/, "");
  return url.toString();
}

export function uniqueUrls(inputs: string[], limit: number): string[] {
  const seen = new Set<string>();
  const output: string[] = [];
  for (const input of inputs) {
    const normalized = normalizeUrl(input);
    if (!seen.has(normalized)) {
      seen.add(normalized);
      output.push(normalized);
    }
    if (output.length === limit) break;
  }
  return output;
}
