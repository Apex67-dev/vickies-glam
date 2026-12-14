/**
 * Serves the shop photos that could not be committed as binary files.
 * The bytes live in src/lib/packed-media and are bundled into the server,
 * then returned for the same /products and /mark.png paths the pages use.
 */
import { packedMedia } from "../../src/lib/packed-media/index";

interface PackedImageEvent {
  url: URL;
  req: { method: string };
}

function mediaType(path: string): string | null {
  const lower = path.toLowerCase();
  if (lower.endsWith(".png")) return "image/png";
  if (lower.endsWith(".jpg") || lower.endsWith(".jpeg")) return "image/jpeg";
  return null;
}

function decode(encoded: string): Uint8Array {
  const binary = atob(encoded);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
  return bytes;
}

export default function packedImagesMiddleware(
  event: PackedImageEvent,
  next: () => unknown | Promise<unknown>,
): unknown | Promise<unknown> {
  const method = (event.req.method ?? "GET").toUpperCase();
  if (method !== "GET" && method !== "HEAD") return next();

  const path = event.url.pathname;
  const encoded = packedMedia[path];
  const type = mediaType(path);
  if (!encoded || !type) return next();

  const bytes = decode(encoded);
  return new Response(method === "HEAD" ? null : bytes, {
    headers: {
      "content-type": type,
      "content-length": String(bytes.length),
      "cache-control": "public, max-age=86400",
    },
  });
}
