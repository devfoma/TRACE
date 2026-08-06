import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const contentType = "image/svg+xml";
export const size = { width: 64, height: 64 };

/**
 * Favicon — the TRACE mark clipped to a circle so the browser tab matches
 * the rounded logo treatment used across the app.
 *
 * Built as an SVG that embeds the PNG, which keeps the crop crisp at every
 * size without pulling in an image-rendering runtime.
 */
export default async function Icon() {
  const logo = await readFile(join(process.cwd(), "public", "Logo.png"));
  const href = `data:image/png;base64,${logo.toString("base64")}`;

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 64 64" width="64" height="64">
  <defs><clipPath id="c"><circle cx="32" cy="32" r="32"/></clipPath></defs>
  <g clip-path="url(#c)">
    <rect width="64" height="64" fill="#ffffff"/>
    <image href="${href}" xlink:href="${href}" x="-4" y="-4" width="72" height="72" preserveAspectRatio="xMidYMid slice"/>
  </g>
</svg>`;

  return new Response(svg, {
    headers: {
      "Content-Type": contentType,
      "Cache-Control": "public, max-age=0, must-revalidate",
    },
  });
}
