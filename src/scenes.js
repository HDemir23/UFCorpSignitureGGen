import { assets } from "./assets.js";
import { holidays } from "./designs.js";

export const scenes = {
  village: "Noel köyü",
  fireworks: "Havai fişekler",
  pacific: "Pasifik kıyısı",
  mesa: "Gün batımı",
  chicago: "Chicago gecesi",
  alpine: "Kuzey ışıkları",
};

export const logoGifs = {
  holly: "Noel çelengi",
  orbit: "Altın yıldız",
  pulse: "Mavi ritim",
};

export function logoKey(p) {
  if (p.logo !== "auto") return p.logo;
  return (
    holidays[p.template]?.logo ?? (p.template === 2 ? "winter" : "official")
  );
}

export function hostedLogo(p) {
  const key = logoKey(p);
  return imageURL(p.logoGifUrls?.[key] || assets[key]?.[1]);
}

export function localLogo(p) {
  return Object.hasOwn(logoGifs, logoKey(p)) && !hostedLogo(p);
}

export function safeURL(s) {
  try {
    const u = new URL(s);
    return u.protocol === "https:" && !u.username && !u.password ? u.href : "";
  } catch {
    return "";
  }
}

// A Drive share link serves an HTML viewer. Only rewrite image fields, never
// ordinary links such as a call-to-action pointing to a Drive document.
export function imageURL(value) {
  const url = safeURL(value);
  if (!url) return "";
  const { origin, pathname, searchParams } = new URL(url);
  if (origin !== "https://drive.google.com") return url;
  const id =
    /^\/file\/(?:u\/\d+\/)?d\/([\w-]+)(?:\/view)?\/?$/.exec(pathname)?.[1] ??
    (["/open", "/uc"].includes(pathname) ? searchParams.get("id") : "");
  return id && /^[\w-]+$/.test(id)
    ? "https://lh3.googleusercontent.com/d/" + id + "=s0"
    : "";
}

export function sceneURL(p, local = false) {
  if (p.banner !== "custom" && !Object.hasOwn(scenes, p.banner)) return "";
  const custom = p.bannerUrls?.[p.banner];
  if (custom || p.banner === "custom") return imageURL(custom);
  return local ? assets[p.banner][0] : imageURL(assets[p.banner][1]);
}

export function localScene(p) {
  return Object.hasOwn(scenes, p.banner) && !sceneURL(p);
}
