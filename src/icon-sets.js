export const contactFields = {
  office: "Ofis",
  direct: "Direkt hat",
  mail: "E-posta",
  address: "Adres",
};

export const pngSets = {
  fleet: "Filo",
  highway: "Yol levhası",
  cobalt: "Kobalt",
  coral: "Mercan",
  route: "Rota",
  spectrum: "Çok renkli",
  neon: "Neon",
  pastel: "Pastel",
  steel: "Çelik",
  airmail: "Hava postası",
  emerald: "Zümrüt",
  pop: "Pop",
};

export const iconKey = (set, field) =>
  set === "icons" ? field : `${set}-${field}`;
