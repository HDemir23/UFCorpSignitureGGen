import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { Resvg } from "@resvg/resvg-js";
import { strToU8, zipSync } from "fflate";
import { assets } from "../src/assets.js";
import { contactFields, iconKey, pngSets } from "../src/icon-sets.js";

const phosphor = "node_modules/@phosphor-icons/core/";
const fields = Object.keys(contactFields);
const navy = "#0b1726";
const gold = "#ffb72b";
const white = "#ffffff";
const phone = ["phone-call", "device-mobile", "envelope-simple", "map-pin"];
const desk = ["headset", "phone", "paper-plane-tilt", "map-pin-line"];
const city = ["building-office", "phone-call", "envelope-open", "map-trifold"];

function gradient(a, b) {
  return `<linearGradient id="ink" x2="0" y2="1"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
}
const square = (fill, r) =>
  `<rect x="2" y="2" width="252" height="252" rx="${r}" fill="${fill}"/>`;
const disc = (fill) => `<circle cx="128" cy="128" r="126" fill="${fill}"/>`;

// All faces use the same 256-unit grid. Badge glyphs have extra breathing room.
const styles = {
  fleet: {
    glyphs: phone,
    weight: "fill",
    size: 168,
    color: gold,
    badge:
      disc(navy) +
      `<circle cx="128" cy="128" r="116" fill="none" stroke="${gold}" stroke-width="9"/>`,
  },
  highway: {
    glyphs: ["headset", "phone", "envelope-simple", "navigation-arrow"],
    weight: "fill",
    size: 149,
    color: navy,
    badge: `<rect x="34" y="34" width="188" height="188" rx="22" fill="${gold}" transform="rotate(45 128 128)"/>`,
  },
  cobalt: {
    glyphs: city,
    weight: "duotone",
    color: "#3268df",
    tint: "#69bdff",
  },
  coral: {
    glyphs: ["phone", "device-mobile-speaker", "at", "map-pin-area"],
    weight: "bold",
    color: "#de4440",
  },
  route: {
    glyphs: [
      "buildings",
      "phone-outgoing",
      "paper-plane-right",
      "map-pin-line",
    ],
    weight: "fill",
    color: "#00877c",
  },
  spectrum: {
    glyphs: phone,
    weight: "fill",
    color: ["#306de3", "#008761", "#e2404b", "#9350d8"],
  },
  neon: {
    glyphs: desk,
    weight: "bold",
    size: 182,
    color: "#56f7dd",
    badge: square("#0c2130", 66),
  },
  pastel: {
    glyphs: ["headset", "device-mobile", "envelope", "map-pin"],
    weight: "fill",
    size: 183,
    color: ["#2149ab", "#126449", "#aa391c", "#7430a3"],
    badge: ["#dceaff", "#c8f5e2", "#ffe3cd", "#f3dcff"].map((c) =>
      square(c, 68),
    ),
  },
  steel: {
    glyphs: ["building", "phone", "envelope-simple", "compass"],
    weight: "fill",
    size: 172,
    color: "#203553",
    badge:
      gradient("#f1f7ff", "#9aacbf") +
      '<polygon points="128,5 235,66 235,190 128,251 21,190 21,66" fill="url(#ink)" stroke="#8093a8" stroke-width="8" stroke-linejoin="round"/>',
  },
  airmail: {
    glyphs: ["phone-call", "device-mobile", "paper-plane-tilt", "map-pin"],
    weight: "fill",
    size: 178,
    color: "#193566",
    badge:
      square("#fff8e7", 32) +
      '<rect x="12" y="12" width="232" height="232" rx="22" fill="none" stroke="#ce3e36" stroke-width="16" stroke-dasharray="44 44"/><rect x="12" y="12" width="232" height="232" rx="22" fill="none" stroke="#245298" stroke-width="16" stroke-dasharray="22 66" stroke-dashoffset="33"/>',
  },
  emerald: {
    glyphs: ["headset", "phone", "at", "map-pin"],
    weight: "bold",
    size: 180,
    color: white,
    badge: gradient("#109671", "#035448") + disc("url(#ink)"),
  },
  pop: {
    glyphs: [
      "phone",
      "device-mobile-speaker",
      "envelope-simple-open",
      "map-pin",
    ],
    weight: "fill",
    size: 172,
    color: "#13151f",
    badge: ["#ffce27", "#5ae5da", "#fa88b0", "#b89bff"].map(
      (color) =>
        `<rect x="25" y="25" width="230" height="230" rx="48" fill="#13151f"/><rect x="8" y="8" width="225" height="225" rx="45" stroke="#13151f" stroke-width="14" fill="${color}"/>`,
    ),
    center: 120,
  },
};

function vector(style, i) {
  const { glyphs, weight, size = 256, center = 128, tint } = style;
  const color = Array.isArray(style.color) ? style.color[i] : style.color;
  const badge = Array.isArray(style.badge) ? style.badge[i] : style.badge;
  const svg = readFileSync(
    `${phosphor}assets/${weight}/${glyphs[i]}-${weight}.svg`,
    "utf8",
  );
  const paths = svg
    .slice(svg.indexOf(">") + 1, svg.indexOf("</svg>"))
    .replace('opacity="0.2"', `fill="${tint}" opacity="0.6"`);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="96" height="96" viewBox="0 0 256 256">
${badge || ""}
<g fill="${color}" transform="translate(${center} ${center}) scale(${size / 256}) translate(-128 -128)">${paths}</g>
</svg>`;
}

function preview() {
  const rows = Object.entries(pngSets)
    .map(([set, label], i) => {
      const y = 168 + i * 74;
      const icons = fields
        .map((field, j) => {
          const image = readFileSync(
            "public/" + assets[iconKey(set, field)][0],
          );
          const src = "data:image/png;base64," + image.toString("base64");
          return [374, 826]
            .map(
              (x) =>
                `<image x="${x + 106 * j - 21}" y="${y - 21}" width="42" height="42" xlink:href="${src}"/>`,
            )
            .join("");
        })
        .join("");
      return `<text x="48" y="${y + 7}" font-weight="bold" font-size="22">${label}</text>
      <text x="202" y="${y + 6}" font-size="17" fill="#57657a">${set}</text>${icons}`;
    })
    .join("");
  const labels = Object.values(contactFields)
    .map((label, i) =>
      [374, 826]
        .map(
          (x) =>
            `<text text-anchor="middle" x="${x + i * 106}" y="108" font-size="17" fill="#57657a">${label}</text>`,
        )
        .join(""),
    )
    .join("");
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="1240" height="1060">
    <rect width="100%" height="100%" fill="#f1f4f8"/>
    <rect x="312" y="127" width="440" height="896" rx="20" fill="white"/>
    <rect x="764" y="127" width="440" height="896" rx="20" fill="#101b2c"/>
    <g font-family="Arial, sans-serif" fill="${navy}">
      <text x="46" y="60" font-size="32" font-weight="bold">United Fleet  /  İletişim ikonları</text>
      <text x="1204" y="57" text-anchor="end" font-size="19">PNG  ·  96 × 96 px     /     SVG</text>
      ${labels}${rows}
    </g>
  </svg>`;
  return new Resvg(svg).render().asPng();
}

mkdirSync("public/icons", { recursive: true });
mkdirSync("output", { recursive: true });
const license = readFileSync(phosphor + "LICENSE");
writeFileSync("public/icons/Phosphor-LICENSE.txt", license);
const pack = { "Phosphor-LICENSE.txt": license };
for (const set of Object.keys(pngSets)) {
  for (const [i, field] of fields.entries()) {
    const key = iconKey(set, field);
    const svg = vector(styles[set], i);
    pack[`SVG/${key}.svg`] = strToU8(svg);
    writeFileSync(
      "public/" + assets[key][0],
      new Resvg(svg, { font: { loadSystemFonts: false } }).render().asPng(),
    );
  }
}

pack["United-Fleet-Icons.png"] = preview();
writeFileSync("output/United-Fleet-Icons.png", pack["United-Fleet-Icons.png"]);
for (const [file] of Object.values(assets)) {
  pack["Drive/" + file] = readFileSync("public/" + file);
}
writeFileSync("output/United-Fleet-Drive.zip", zipSync(pack, { level: 0 }));
console.log(
  `${Object.keys(assets).length} görsel ve ${fields.length * Object.keys(pngSets).length} SVG hazır.`,
);
