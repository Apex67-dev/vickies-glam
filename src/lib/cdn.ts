/**
 * Shop photos go through /cdn so the browser can cache them for a year.
 * The same files are still stored with the site. A public Vercel Blob store
 * (vickies-glam-images) is ready for when a new publish is allowed.
 */
export function imageUrl(path: string): string {
  if (!path || path.startsWith("http") || path.startsWith("/cdn/")) return path;
  if (!path.startsWith("/")) return path;
  return `/cdn${path}`;
}
