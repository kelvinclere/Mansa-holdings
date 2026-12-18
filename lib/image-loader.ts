"use client";

type LoaderArgs = { src: string; width: number; quality?: number };

/**
 * Image loader for the static export. Remote Unsplash photos are resized and
 * served as AVIF/WebP by the Unsplash CDN; local files are returned as-is.
 */
export default function imageLoader({ src, width, quality }: LoaderArgs) {
  if (src.startsWith("https://images.unsplash.com/")) {
    const url = new URL(src);
    url.searchParams.set("w", String(width));
    url.searchParams.set("q", String(quality ?? 75));
    url.searchParams.set("auto", "format");
    url.searchParams.set("fit", "crop");
    return url.toString();
  }
  return src;
}
