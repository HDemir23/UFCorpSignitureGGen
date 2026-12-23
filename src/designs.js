// Keep IDs stable for saved profiles. Each row is [label, accent, background, dark].
export const designs = [
  ["Gece Vardiyası", "#ffb32d", "#101b2c", true],
  ["Kurumsal", "#195a9d", "#ffffff", false],
  ["Kış Serisi", "#206aa5", "#f2f7fc", false],
  ["Minimal", "#14786e", "#ffffff", false],
  ["Royal", "#b8acff", "#242044", true],
  ["Klasik", "#b63646", "#ffffff", false],
  ["Apex", "#dc3324", "#fffefa", false],
  ["Waybill", "#ffbb28", "#fffcf4", false],
  ["Lakeshore", "#a9e4c9", "#073c37", true],
  ["Signal", "#c3f35c", "#111514", true],
  ["Atlas", "#204bc7", "#ffffff", false],
  ["Noel Postası", "#ad1932", "#fffaf1", false],
  ["Yeni Yıl", "#ffcf76", "#121830", true],
];

export const collection = [6, 7, 8, 9, 10];
export const holidays = {
  11: { greeting: "Merry Christmas", logo: "holly" },
  12: { greeting: "Happy New Year", logo: "orbit" },
};
export const featured = [...Object.keys(holidays).map(Number), ...collection];

export function greeting(p) {
  return holidays[p.template]
    ? (p.greetings?.[p.template] ?? holidays[p.template].greeting)
    : "";
}
