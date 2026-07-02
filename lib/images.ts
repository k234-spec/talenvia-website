// Central image registry — now using local assets from public/images/
// instead of Unsplash CDN URLs.

/** Returns the correct src string for a given image key. */
export function img(key: string, _w?: number): string {
  // If the key is already a local path (starts with /), return as-is.
  if (key.startsWith("/")) return key;
  // Legacy: if someone passes an unsplash photo-id, fall back to CDN.
  return `https://images.unsplash.com/${key}?auto=format&fit=crop&w=${_w ?? 1400}&q=80`;
}

// ── Page hero / background images ────────────────────────────────────────────
export const heroImage  = "/images/image2.jpeg";  // AI Recruitment – team handshake
export const aboutImage = "/images/image3.jpeg";  // Modern boardroom team meeting
export const ctaImage   = "/images/image9.jpeg";  // Talent Strategy 2026 presentation
