import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const contentType = "image/svg+xml";
export const size = { width: 180, height: 180 };

/** Home-screen icon — circular TRACE mark on the Liquid Forest background. */
export default async function AppleIcon() {
  const logo = await readFile(join(process.cwd(), "public", "Logo.png"));
  const href = `data:image/png;base64,${logo.toString("base64")}`;

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 180 180" width="180" height="180">
  <defs><clipPath id="c"><circle cx="90" cy="90" r="78"/></clipPath></defs>
  <rect width="180" height="180" fill="#022c22"/>
  <g clip-path="url(#c)">
    <rect width="180" height="180" fill="#ffffff"/>
    <image href="${href}" xlink:href="${href}" x="2" y="2" width="176" height="176" preserveAspectRatio="xMidYMid slice"/>
  </g>
  <circle cx="90" cy="90" r="78" fill="none" stroke="#9ee939" stroke-width="3" opacity="0.5"/>
</svg>`;

  return new Response(svg, {
    headers: {
      "Content-Type": contentType,
      "Cache-Control": "public, max-age=0, must-revalidate",
    },
  });
}
