// Append only. Saved profiles use the row index as the template ID.
// [label, accent, background, dark, corner radius, desktop name size]
export const designs = [
  ["Gece Vardiyası", "#ffb32d", "#101b2c", true, 13, 28],
  ["Kurumsal", "#195a9d", "#ffffff", false, 13, 28],
  ["Kış Serisi", "#206aa5", "#f2f7fc", false, 13, 28],
  ["Minimal", "#14786e", "#ffffff", false, 3, 24],
  ["Royal", "#b8acff", "#242044", true, 13, 28],
  ["Klasik", "#b63646", "#ffffff", false, 3, 28],
  ["Apex", "#dc3324", "#fffefa", false, 4, 35],
  ["Waybill", "#ffbb28", "#fffcf4", false, 10, 30],
  ["Lakeshore", "#a9e4c9", "#073c37", true, 2, 36],
  ["Signal", "#c3f35c", "#111514", true, 16, 32],
  ["Atlas", "#204bc7", "#ffffff", false, 6, 32],
  ["Noel Postası", "#ad1932", "#fffaf1", false, 12, 33],
  ["Yeni Yıl", "#ffcf76", "#121830", true, 14, 32],
  ["Convoy", "#ffb32d", "#101c2b", true, 12, 29],
  ["Folio", "#88374a", "#fffbf4", false, 2, 38],
  ["Relay", "#1458b8", "#f2f7ff", false, 20, 32],
  ["Airmail", "#bc342e", "#fffefa", false, 4, 30],
  ["Frequency", "#4ce1c0", "#09282e", true, 10, 36],
  ["Manifest", "#21634a", "#f5fbf5", false, 0, 29],
  ["Nightwave", "#4ceef4", "#160e32", true, 12, 40],
  ["High Noon", "#9b341b", "#fff0cc", false, 6, 40],
  ["Ukiyo", "#b83a24", "#fff7df", false, 2, 36],
  ["Pop Express", "#ffdc25", "#fffefa", false, 0, 39],
  ["Pacific Club", "#006b72", "#e6fcf5", false, 16, 36],
  ["Northbound", "#ffcf62", "#072937", true, 8, 32],
  ["Blacktop", "#ffb038", "#07141e", true, 10, 42],
  ["Red Rock", "#a72f13", "#fff2d5", false, 4, 47],
  ["Cloud Nine", "#ffa8cc", "#141f62", true, 15, 46],
  ["Afterburn", "#1542b8", "#fffdf4", false, 0, 46],
];

export const backdrops = {
  25: "aperture",
  26: "redrock",
  27: "dreamscape",
  28: "afterburn",
};
export const artScenes = {
  19: "nightwave",
  20: "mesa",
  21: "woodblock",
  22: "popart",
  23: "pacific",
  24: "alpine",
};
export const artCollection = [
  ...Object.keys(backdrops),
  ...Object.keys(artScenes),
].map(Number);
export const collection = [6, 7, 8, 9, 10];
export const fleetCollection = [13, 14, 15, 16, 17, 18];
export const holidays = {
  11: { greeting: "Merry Christmas", logo: "holly" },
  12: { greeting: "Happy New Year", logo: "orbit" },
};
export const featured = [
  ...artCollection,
  ...fleetCollection,
  ...Object.keys(holidays).map(Number),
  ...collection,
];

export function greeting(p) {
  return holidays[p.template]
    ? (p.greetings?.[p.template] ?? holidays[p.template].greeting)
    : "";
}
