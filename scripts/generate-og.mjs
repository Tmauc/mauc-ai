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
    line2: "Front-end craft, local-first AI tools & strict TypeScript",
  },
  {
    locale: "fr",
    role: "TECH LEAD FRONT-END & INGÉNIEUR SYSTÈMES IA · PARIS",
    line1: "Thomas Mauconduit",
    line2: "Front-end soigné, outils IA en local & TypeScript strict",
  },
  {
    locale: "es",
    role: "TECH LEAD FRONT-END E INGENIERO IA · PARÍS",
    line1: "Thomas Mauconduit",
    line2: "Front-end cuidado, herramientas IA locales y TypeScript estricto",
  },
  {
    locale: "ja",
    role: "FRONT-END TECH LEAD & AI SYSTEMS ENGINEER · PARIS",
    line1: "Thomas Mauconduit · mauc.ai",
    line2: "Interactive Engineering Lab · Front-end & Local AI",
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
    <rect x="68" y="68" width="1072" height="502" rx="18" fill="#111110"/>
    <rect x="60" y="60" width="1072" height="502" rx="18" fill="#ffffff" stroke="#111110" stroke-width="2"/>
    <g transform="translate(108, 114)">
      <rect x="0" y="0" width="11" height="11" rx="2" fill="#ff6b35"/>
      <rect x="13" y="0" width="11" height="11" rx="2" fill="#ffe14d"/>
      <rect x="0" y="13" width="11" height="11" rx="2" fill="#00a95c"/>
      <rect x="13" y="13" width="11" height="11" rx="2" fill="#2e4fa8"/>
    </g>
    <text x="148" y="134" font-family="ui-monospace, monospace" font-size="22" font-weight="600" fill="#111110">mauc.ai / lab</text>
    <text x="108" y="218" font-family="ui-monospace, monospace" font-size="18" fill="#52524d">${escapeXml(card.role)}</text>
    <text x="108" y="308" font-family="ui-sans-serif, system-ui, sans-serif" font-size="60" font-weight="700" fill="#111110">${escapeXml(card.line1)}</text>
    <text x="108" y="376" font-family="ui-sans-serif, system-ui, sans-serif" font-size="28" fill="#52524d">${escapeXml(card.line2)}</text>
    <g transform="translate(108, 434)">
      <rect x="0" y="0" width="84" height="10" rx="5" fill="#ff6b35"/>
      <rect x="94" y="0" width="84" height="10" rx="5" fill="#1a1a18"/>
      <rect x="188" y="0" width="84" height="10" rx="5" fill="#00a95c"/>
      <rect x="282" y="0" width="84" height="10" rx="5" fill="#6b2d3e"/>
      <rect x="376" y="0" width="84" height="10" rx="5" fill="#2e4fa8"/>
      <rect x="470" y="0" width="84" height="10" rx="5" fill="#6c3bff"/>
    </g>
    <text x="108" y="510" font-family="ui-monospace, monospace" font-size="18" fill="#52524d">Astro 5 · React 19 · Effect-TS · Cloudflare D1 · Local Whisper · WCAG 2.2 AA</text>
  </svg>`;

  await sharp(Buffer.from(svg))
    .png()
    .toFile(path.join(OUT_DIR, `${card.locale}.png`));
}

console.log(`Generated ${CARDS.length} OG PNG images in ${OUT_DIR}`);
