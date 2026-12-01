/**
 * The public address of the site, without a trailing slash.
 * NEXT_PUBLIC_SITE_URL (or SITE_URL) wins. On Vercel it falls back to the project's production domain,
 * so share images and the sitemap still get absolute links if the variable is forgotten.
 */
export function siteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL || process.env.SITE_URL;
  if (explicit) return explicit.replace(/\/+$/, "");
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL;
  if (vercel) return `https://${vercel.replace(/\/+$/, "")}`;
  return "http://localhost:3000";
}
