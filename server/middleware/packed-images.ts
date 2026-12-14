/**
 * Serves the shop photos and films that could not be committed as binary files.
 * The bytes live in src/lib/packed-media and are bundled into the server,
 * then returned for the same paths the pages use.
 */
import { packedMedia } from "../../src/lib/packed-media/index";

interface PackedMediaEvent {
  url: URL;
  req: { method: string; headers?: Headers };
}

function mediaType(path: string): string | null {
  const lower = path.toLowerCase();
  if (lower.endsWith(".png")) return "image/png";
  if (lower.endsWith(".jpg") || lower.endsWith(".jpeg")) return "image/jpeg";
  if (lower.endsWith(".mp4")) return "video/mp4";
  return null;
}

function decode(encoded: string): Uint8Array {
  const binary = atob(encoded);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
  return bytes;
}

function toBuffer(bytes: Uint8Array): ArrayBuffer {
  return bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength) as ArrayBuffer;
}

function rangeOf(header: string | null, size: number): { start: number; end: number } | null {
  if (!header) return null;
  const match = /^bytes=(\d*)-(\d*)$/.exec(header.trim());
  if (!match) return null;
  const startText = match[1] ?? "";
  const endText = match[2] ?? "";
  if (!startText && !endText) return null;
  if (!startText) {
    const last = Number(endText);
    if (!Number.isFinite(last) || last <= 0) return null;
    return { start: Math.max(0, size - last), end: size - 1 };
  }
  const start = Number(startText);
  const end = endText ? Number(endText) : size - 1;
  if (!Number.isFinite(start) || !Number.isFinite(end) || start < 0 || start >= size) return null;
  return { start, end: Math.min(end, size - 1) };
}

export default function packedImagesMiddleware(
  event: PackedMediaEvent,
  next: () => unknown | Promise<unknown>,
): unknown | Promise<unknown> {
  const method = (event.req.method ?? "GET").toUpperCase();
  if (method !== "GET" && method !== "HEAD") return next();

  const path = event.url.pathname.startsWith("/cdn/") ? event.url.pathname.slice(4) : event.url.pathname;
  const encoded = packedMedia[path];
  const type = mediaType(path);
  if (!encoded || !type) return next();

  const bytes = decode(encoded);
  const range = rangeOf(event.req.headers?.get("range") ?? null, bytes.length);
  const headers: Record<string, string> = {
    "content-type": type,
    "accept-ranges": "bytes",
    "cache-control": type === "video/mp4" ? "public, max-age=86400" : "public, max-age=31536000, immutable",
  };

  if (!range) {
    headers["content-length"] = String(bytes.length);
    return new Response(method === "HEAD" ? null : new Blob([toBuffer(bytes)]), { headers });
  }

  const slice = bytes.subarray(range.start, range.end + 1);
  headers["content-length"] = String(slice.length);
  headers["content-range"] = `bytes ${range.start}-${range.end}/${bytes.length}`;
  return new Response(method === "HEAD" ? null : new Blob([toBuffer(slice)]), { status: 206, headers });
}
