import { inkOn } from "./appearance.js";

// The editor and the email use the same set. All new styles work without image URLs.
export const contactSets = {
  auto: "Şablona göre",
  plain: "İkonsuz",
  icons: "Mavi çizgi",
  symbols: "Klasik",
  circle: "Daire",
  square: "Kare",
  outline: "Harfler",
  colors: "Renkli",
  emoji: "Emoji",
  labels: "Etiket",
};
const symbols = { office: "☎︎", direct: "✆︎", mail: "✉︎", address: "⌖" };
const letters = { office: "T", direct: "D", mail: "@", address: "A" };
const emoji = { office: "📞", direct: "📱", mail: "📧", address: "📍" };
const colors = {
  office: "#195bc0",
  direct: "#097960",
  mail: "#b92e43",
  address: "#7642b6",
};

export function contactSet(p) {
  if (!p.icons) return "plain";
  if (p.contactStyle === "auto")
    return [6, 8, 9, 11, 12].includes(p.template) ? "labels" : "icons";
  return Object.hasOwn(contactSets, p.contactStyle) ? p.contactStyle : "icons";
}

export function contactMark(set, key, theme, imageURL, template) {
  const { ac, txt, bg, accentText } = theme;
  if (set === "plain") return "";
  if (set === "icons")
    return (
      '<img alt="" src="' +
      imageURL +
      '" width="17" height="17" style="display:block;border:0">'
    );
  if (set === "labels") {
    const labels =
      template === 9
        ? { office: "OFFICE", direct: "DIRECT", mail: "EMAIL", address: "MAP" }
        : { office: "TEL", direct: "DIR", mail: "MAIL", address: "MAP" };
    return (
      '<span style="font:bold 10px/16px Arial,sans-serif;letter-spacing:1px;color:' +
      accentText +
      '">' +
      labels[key] +
      "</span>"
    );
  }
  const symbol =
    set === "emoji"
      ? emoji[key]
      : set === "outline"
        ? letters[key]
        : symbols[key];
  const base = "display:inline-block;text-align:center;width:19px;font:";
  const smallGlyph = key === "direct" || key === "mail";
  let style =
    base +
    (smallGlyph && set === "symbols" ? 19 : 16) +
    "px/19px Arial,sans-serif;color:" +
    accentText;
  if (set === "outline") {
    style =
      base +
      "bold 11px/17px Arial,sans-serif;color:" +
      accentText +
      ";border:1px solid " +
      accentText +
      ";border-radius:50%";
  } else if (["circle", "square", "colors"].includes(set)) {
    const fill = set === "circle" ? ac : set === "square" ? txt : colors[key];
    const ink = set === "square" ? bg : inkOn(fill);
    style =
      base +
      (smallGlyph ? 16 : 13) +
      "px/19px Arial,sans-serif;color:" +
      ink +
      ";background-color:" +
      fill +
      ";border-radius:" +
      (set === "circle" ? "50%" : "4px");
  }
  return '<span aria-hidden="true" style="' + style + '">' + symbol + "</span>";
}
