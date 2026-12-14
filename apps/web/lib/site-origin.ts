/**
 * Resolves the public origin used for auth email redirect URLs.
 *
 * Priority:
 *   1. Request `Origin` header (when present and valid http/https URL).
 *   2. Explicit `NEXT_PUBLIC_SITE_URL` env var (trimmed, trailing slash stripped).
 *   3. Vercel's automatic `VERCEL_URL` (prefixed with `https://`).
 *   4. Local dev fallback `http://localhost:3000`.
 */
export function resolveSiteOrigin(
  headerOrigin: string | null | undefined,
  env: Record<string, string | undefined> = process.env,
): string {
  const fromHeader = normalizeOrigin(headerOrigin);
  if (fromHeader) return fromHeader;

  const fromSiteUrl = normalizeOrigin(env.NEXT_PUBLIC_SITE_URL);
  if (fromSiteUrl) return fromSiteUrl;

  const vercelUrl = env.VERCEL_URL?.trim();
  if (vercelUrl) {
    const candidate = vercelUrl.startsWith("http://") || vercelUrl.startsWith("https://")
      ? vercelUrl
      : `https://${vercelUrl}`;
    const fromVercel = normalizeOrigin(candidate);
    if (fromVercel) return fromVercel;
  }

  return "http://localhost:3000";
}

function normalizeOrigin(raw: string | null | undefined): string | null {
  const trimmed = raw?.trim();
  if (!trimmed) return null;
  try {
    const url = new URL(trimmed);
    if (url.protocol !== "http:" && url.protocol !== "https:") return null;
    return url.origin;
  } catch {
    return null;
  }
}
