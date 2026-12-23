import { designs } from "./designs.js";

const hex = (value, fallback) =>
  /^#[a-f\d]{6}$/i.test(value) ? value : fallback;
function luminance(color) {
  return color
    .slice(1)
    .match(/../g)
    .reduce((total, pair, i) => {
      const channel = parseInt(pair, 16) / 255;
      const linear =
        channel <= 0.04045
          ? channel / 12.92
          : ((channel + 0.055) / 1.055) ** 2.4;
      return total + linear * [0.2126, 0.7152, 0.0722][i];
    }, 0.05);
}

export function contrast(a, b) {
  const ratio = luminance(a) / luminance(b);
  return Math.max(ratio, 1 / ratio);
}

export function inkOn(color) {
  return contrast(color, "#101820") >= contrast(color, "#ffffff")
    ? "#101820"
    : "#ffffff";
}

export function appearance(p) {
  const [, accent, background, , defaultRadius, nameSize] = designs[p.template];
  const bg = hex(p.background, background);
  const ac = hex(p.accent, accent);
  const dark = inkOn(bg) === "#ffffff";
  const custom = bg !== background;
  const txt = custom
    ? inkOn(bg)
    : dark
      ? "#f9fbff"
      : p.template >= 6
        ? "#141b25"
        : "#162d49";
  const body = custom
    ? txt
    : dark
      ? "#e0e7f2"
      : p.template >= 6
        ? "#253142"
        : "#2e475d";
  const muted = custom
    ? txt
    : dark
      ? p.template === 8
        ? "#b8d9d0"
        : "#bac6cd"
      : "#52657a";
  const rule = dark
    ? p.template === 4
      ? "#4c466b"
      : p.template === 8
        ? "#43766b"
        : "#394555"
    : "#dce4ef";
  const accentText = contrast(ac, bg) >= 4.5 ? ac : txt;
  const font = {
    Georgia: "Georgia,serif",
    Verdana: "Verdana,Arial,sans-serif",
    Arial: "Arial,sans-serif",
    Courier: "'Courier New',monospace",
  }[p.font];
  const type = font || "Arial,sans-serif";
  const radius = [0, 8, 20].includes(p.radius) ? p.radius : defaultRadius;
  return {
    ac,
    bg,
    dark,
    txt,
    muted,
    body,
    rule,
    accentText,
    radius,
    type,
    nameSize,
  };
}
