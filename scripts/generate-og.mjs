import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const OUT_DIR = path.resolve("public/og");
fs.mkdirSync(OUT_DIR, { recursive: true });

const CARDS = [
  {
    locale: "en",
    role: "FRONT-END TECH LEAD & AI SYSTEMS ENGINEER · PARIS",
    line1: "Thomas Mauconduit",
    line2: "Optical UI, Effect-TS Agents & Zero-Trust Systems",
  },
  {
    locale: "fr",
    role: "TECH LEAD FRONT-END & INGENIEUR SYSTEMES IA · PARIS",
    line1: "Thomas Mauconduit",
    line2: "Interfaces Optiques, Agents Effect-TS & Zero-Trust",
  },
  {
    locale: "es",
    role: "TECH LEAD FRONT-END E INGENIERO IA · PARIS",
    line1: "Thomas Mauconduit",
    line2: "UI Optica, Agentes Effect-TS y Seguridad Zero-Trust",
  },
  {
    locale: "ja",
    role: "FRONT-END TECH LEAD & AI SYSTEMS ENGINEER · PARIS",
    line1: "Thomas Mauconduit · mauc.ai",
    line2: "Interactive Engineering Lab (EN / FR / ES / JA)",
  },
];

const escapeXml = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

for (const card of CARDS) {
  const svg = `<svg width="1200" height="630" viewBox="0 0 1200 630" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
        <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#e4e4df" stroke-width="1"/>
      </pattern>
    </defs>
    <rect width="1200" height="630" fill="#f8f8f6"/>
    <rect width="1200" height="630" fill="url(#grid)"/>
    <rect x="64" y="64" width="1072" height="502" rx="20" fill="#ffffff" stroke="#d4d4cc" stroke-width="2"/>
    <rect x="112" y="120" width="18" height="18" rx="4" fill="#111110"/>
    <text x="146" y="136" font-family="ui-monospace, monospace" font-size="22" font-weight="600" fill="#111110">mauc.ai / lab</text>
    <text x="112" y="216" font-family="ui-monospace, monospace" font-size="18" fill="#52524d">${escapeXml(card.role)}</text>
    <text x="112" y="306" font-family="ui-sans-serif, system-ui, sans-serif" font-size="60" font-weight="700" fill="#111110">${escapeXml(card.line1)}</text>
    <text x="112" y="376" font-family="ui-sans-serif, system-ui, sans-serif" font-size="30" fill="#52524d">${escapeXml(card.line2)}</text>
    <text x="112" y="510" font-family="ui-monospace, monospace" font-size="18" fill="#52524d">Astro 5 · React 19 · Effect-TS · Cloudflare D1 · Local Whisper · WCAG 2.2 AA</text>
  </svg>`;

  await sharp(Buffer.from(svg))
    .png()
    .toFile(path.join(OUT_DIR, `${card.locale}.png`));
}

console.log(`Generated ${CARDS.length} OG PNG images in ${OUT_DIR}`);
