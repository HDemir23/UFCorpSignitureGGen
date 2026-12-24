import { assets } from "./assets.js";
import { artCollection, artScenes, backdrops, holidays } from "./designs.js";
import { imageURL } from "./urls.js";

export { imageURL, safeURL } from "./urls.js";

export const scenes = {
  village: "Noel köyü",
  fireworks: "Havai fişekler",
  pacific: "Pasifik kıyısı",
  mesa: "Gün batımı",
  chicago: "Chicago gecesi",
  alpine: "Kuzey ışıkları",
  nightwave: "Neon otoyol",
  woodblock: "Dalgalar",
  popart: "Pop art",
};

// Keep the illustrated templates independent of the regular banner picker.
export function sceneKey(p) {
  return artScenes[p.template]
    ? p.artBanners?.[p.template] || artScenes[p.template]
    : p.banner;
}

export function usesArtwork(p) {
  return !!artScenes[p.template] && !p.artBanners?.[p.template];
}

export const vehicleLogoGifs = {
  holly: "Noel çelengi",
  orbit: "Altın yıldız",
  pulse: "Mavi ritim",
  laurel: "Altın defne",
  highway: "Otoyol",
  aurora: "Kutup ışıkları",
  compass: "Pusula",
  finish: "Damalı bayrak",
  skyline: "Şehir silüeti",
};

// The original emblem stays the same even with a Sprinter strip.
export const originalLogoGifs = {
  "original-drive": "Gece sürüşü",
  "original-orbit": "Altın iz",
  "original-aurora": "Işık perdesi",
  "original-skyline": "Şehir ışıkları",
  "original-laurel": "Defne tacı",
  "original-compass": "Yol pusulası",
  "original-pulse": "Mavi nabız",
  "original-finish": "Yarış günü",
  "original-holly": "Karlı Noel",
  "original-sunrise": "Gün doğumu",
  "original-rain": "Yağmur",
  "original-bridge": "Körfez köprüsü",
  "original-wings": "Krom kanatlar",
  "original-warp": "Yıldız geçidi",
  "original-gala": "Havai fişek",
  "original-route": "Canlı rota",
  "original-balloons": "Balon vadisi",
  "original-canyon": "Çöl yolu",
};

export const logoGifs = { ...vehicleLogoGifs, ...originalLogoGifs };

// Art starts with vans without changing an existing profile's other templates.
export function vehicleField(p) {
  return artCollection.includes(p.template) ? "artVehicle" : "vehicle";
}

// Saved truck profiles keep their original keys. Each vehicle has its own
// local artwork and public links, even when the selected scene is the same.
export function vehicleAsset(p, key) {
  return p[vehicleField(p)] === "sprinter" &&
    (Object.hasOwn(scenes, key) || Object.hasOwn(vehicleLogoGifs, key))
    ? "sprinter-" + key
    : key;
}

export function logoKey(p) {
  if (p.logo !== "auto") return p.logo;
  return (
    holidays[p.template]?.logo ?? (p.template === 2 ? "winter" : "official")
  );
}

export function hostedLogo(p) {
  const key = vehicleAsset(p, logoKey(p));
  return imageURL(p.logoGifUrls?.[key] || assets[key]?.[1]);
}

export function localLogo(p) {
  return Object.hasOwn(logoGifs, logoKey(p)) && !hostedLogo(p);
}

export function sceneURL(p, local = false) {
  const scene = sceneKey(p);
  if (scene !== "custom" && !Object.hasOwn(scenes, scene)) return "";
  const key = vehicleAsset(p, scene);
  const custom = p.bannerUrls?.[key];
  if (custom || scene === "custom") return imageURL(custom);
  return local ? assets[key][0] : imageURL(assets[key][1]);
}

export function localScene(p) {
  return Object.hasOwn(scenes, sceneKey(p)) && !sceneURL(p);
}

export function backdropKey(p) {
  const key = backdrops[p.template];
  return !key || p.originalPosters?.[key] ? key : "sprinter-" + key;
}

export function backdropURL(p, local = false) {
  const key = backdropKey(p);
  if (!key) return "";
  const custom = p.backdropUrls?.[key];
  if (custom) return imageURL(custom);
  return local ? assets[key][0] : assets[key][1];
}
