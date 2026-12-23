import { contactMark, contactSets } from "./contact-icons.js";
import { icon } from "./icons.js";
import { assets } from "./assets.js";
import { designs, featured, holidays, greeting } from "./designs.js";
import { appearance, contrast } from "./appearance.js";
import {
  scenes,
  sceneURL,
  imageURL,
  localScene,
  logoGifs,
  logoKey,
  hostedLogo,
  localLogo,
} from "./scenes.js";
import { teamProfile } from "./profile.js";
import { personal } from "./personal.js";
import { esc, digits, safeURL, signature } from "./signatures.js";

const teamMode = import.meta.env.MODE === "team";
// Reuse one object URL per image when the offline file embeds the same
// full-size artwork in every thumbnail. Keep GIF downloads as data URLs.
if (teamMode) {
  for (const [key, asset] of Object.entries(assets)) {
    if (
      Object.hasOwn(scenes, key) ||
      Object.hasOwn(logoGifs, key) ||
      !asset[0].startsWith("data:")
    )
      continue;
    const [prefix, data] = asset[0].split(",");
    const bytes = Uint8Array.from(atob(data), (c) => c.charCodeAt(0));
    asset[0] = URL.createObjectURL(
      new Blob([bytes], { type: prefix.slice(5, -7) }),
    );
  }
}
const baseline = teamMode ? teamProfile : { ...teamProfile, ...personal };
const $ = (id) => document.getElementById(id);
document
  .querySelectorAll("[data-icon]")
  .forEach((el) => (el.innerHTML = icon(el.dataset.icon)));
let profiles = [{ ...baseline }],
  current = 0,
  filter = 0,
  notice,
  storage = true;
const key = teamMode ? "ufleet.studio.team.v1" : "ufleet.studio.profiles.v1";
try {
  const data = JSON.parse(localStorage.getItem(key));
  if (data?.profiles?.[data.current]) {
    profiles = data.profiles.map((x) => ({
      ...baseline,
      ...x,
      // Older profiles used Arial for the default font on every card.
      font:
        !x.nameStyle && x.font === "Arial" ? "auto" : x.font || baseline.font,
      contactStyle: x.icons === false ? "plain" : x.contactStyle || "auto",
    }));
    current = data.current;
  }
} catch {
  storage = false;
}
let p = profiles[current];
function toast(msg) {
  $("toast").textContent = msg;
  $("toast").hidden = false;
  clearTimeout(notice);
  notice = setTimeout(() => ($("toast").hidden = true), 3600);
}
function save() {
  try {
    localStorage.setItem(key, JSON.stringify({ profiles, current }));
    storage = true;
  } catch {
    if (storage) toast("Bu tarayıcıda yerel kayıt kapalı.");
    storage = false;
  }
}
function pressed(el, value) {
  el.setAttribute("aria-pressed", String(value));
}
function modal(title, content, large = false) {
  $("dialogTitle").textContent = title;
  $("dialogBody").innerHTML = content;
  $("dialog").className = large ? "large" : "";
  if (!$("dialog").open) $("dialog").showModal();
}
$("close").onclick = () => $("dialog").close();
$("dialog").onclick = (e) => {
  if (e.target === $("dialog") && !e.target.matches(":hover")) e.target.close();
};
function confirmAction(title, question, action, fn) {
  modal(
    title,
    "<p>" +
      question +
      '</p><button class="primary" id="ok">' +
      action +
      "</button>",
  );
  $("ok").onclick = () => {
    $("dialog").close();
    fn();
  };
}
function field(id, label, symbol = "", len = 60) {
  const type =
    id === "email"
      ? "email"
      : ["office", "direct"].includes(id)
        ? "tel"
        : "text";
  const input =
    id === "address"
      ? '<textarea rows="2" maxlength="160"></textarea>'
      : '<input type="' +
        type +
        '" maxlength="' +
        len +
        '" ' +
        (["mc", "dot", "ext"].includes(id) ? 'inputmode="numeric"' : "") +
        ">";
  return (
    "<label>" +
    label +
    '<div class="input" data-field="' +
    id +
    '">' +
    (symbol ? "<i>" + icon(symbol) + "</i>" : "") +
    input +
    "</div></label>"
  );
}
const pair = (a, b) => '<div class="pair">' + a + b + "</div>";
$("personal").innerHTML =
  field("name", "Ad soyad") +
  field("role", "Ünvan") +
  field("position", "Pozisyon");
$("contact").innerHTML =
  field("email", "E-posta adresi", "mail", 115) +
  pair(
    field("office", "Ofis telefonu", "phone", 28),
    field("ext", "Dahili", "", 7),
  ) +
  field("direct", "Direkt hat", "mobile", 28) +
  field("address", "Adres", "pin");
$("org").innerHTML =
  field("company", "Şirket adı") +
  pair(field("mc", "MC", "", 15), field("dot", "USDOT", "", 15));
function values() {
  document.querySelectorAll("[data-field]").forEach((w) => {
    const k = w.dataset.field,
      input = w.lastElementChild;
    input.value = p[k];
    input.oninput = () => {
      p[k] = input.value;
      refresh();
    };
  });
  $("logoUrl").value = p.logoUrl;
  $("actionLabel").value = p.actionLabel;
  $("actionUrl").value = p.actionUrl;
  $("signoff").value = p.signoff;
}
function tab(id) {
  for (const name of ["info", "style", "gif"]) {
    $(name).hidden = name !== id;
    pressed($(name + "Tab"), name === id);
  }
  document.querySelector("aside").scrollTop = 0;
}
for (const name of ["info", "style", "gif"])
  $(name + "Tab").onclick = () => tab(name);

$("greeting").oninput = (e) => {
  p.greetings = { ...p.greetings, [p.template]: e.target.value };
  refresh();
};
$("defaultGreeting").onclick = () => {
  p.greetings = { ...p.greetings, [p.template]: holidays[p.template].greeting };
  $("greeting").value = greeting(p);
  refresh();
};
function logoThumbnail(key) {
  const resolved = key === "auto" ? logoKey({ ...p, logo: "auto" }) : key;
  return assets[resolved + "Still"]?.[0] || assets[resolved][0];
}
$("animatedLogos").innerHTML = Object.entries(logoGifs)
  .map(
    ([key, name]) =>
      '<button class="logo" data-animation="' +
      key +
      '"><img alt="" src="' +
      logoThumbnail(key) +
      '">' +
      name +
      "</button>",
  )
  .join("");
function chooseLogo(logo) {
  $("compact").checked = false;
  p.logo = logo;
  options();
  refresh();
}
$("animatedLogos")
  .querySelectorAll("button")
  .forEach((el) => (el.onclick = () => chooseLogo(el.dataset.animation)));
$("staticLogo").onclick = () => chooseLogo("official");
$("logoGifUrl").oninput = (e) => {
  p.logoGifUrls = { ...p.logoGifUrls, [logoKey(p)]: e.target.value.trim() };
  refresh();
};
function logoOptions() {
  const key = logoKey(p);
  const animated = Object.hasOwn(logoGifs, key);
  $("logoGifFields").hidden = !animated;
  $("staticLogo").hidden = !animated && key !== "winter";
  $("animatedLogos")
    .querySelectorAll("button")
    .forEach((el) => pressed(el, el.dataset.animation === key));
  if (animated) {
    $("saveLogo").href = assets[key][0];
    $("saveLogo").download = "United-Fleet-" + key + ".gif";
    $("logoGifUrl").value = p.logoGifUrls?.[key] || "";
    $("logoGifUrl").placeholder = gifPlaceholder(key);
  }
}
function gifPlaceholder(key) {
  const link = assets[key]?.[1];
  if (!link) return "Drive paylaşım linki veya HTTPS adresi";
  return link.startsWith("https://lh3.googleusercontent.com/d/")
    ? "Google Drive bağlantısı hazır"
    : "Hazır bağlantı · " + new URL(link).hostname;
}
const sceneList = { ...scenes, custom: "Kendi GIF’ini ekle" };
$("scenes").innerHTML = Object.entries(sceneList)
  .map(
    ([key, label]) =>
      '<button data-scene="' +
      key +
      '">' +
      (key === "custom"
        ? icon("link")
        : '<img alt="" src="' + assets[key + "Still"][0] + '">') +
      "<span>" +
      label +
      "</span><i>" +
      icon("check", 16) +
      "</i></button>",
  )
  .join("");
function chooseScene(key) {
  $("compact").checked = false;
  p.banner = key;
  sceneOptions();
  refresh();
  if (key === "custom") $("bannerUrl").focus();
}
$("scenes")
  .querySelectorAll("button")
  .forEach((el) => (el.onclick = () => chooseScene(el.dataset.scene)));
$("clearScene").onclick = () => chooseScene("none");
$("getLogo").onclick = () => $("saveLogo").click();
$("getBanner").onclick = () => $("saveScene").click();
$("addSceneLink").onclick = () => {
  tab("gif");
  $(localLogo(p) ? "logoGifUrl" : "bannerUrl").focus();
};
function sceneOptions() {
  const key = p.banner;
  const builtin = Object.hasOwn(scenes, key);
  $("sceneFields").hidden = key === "none";
  $("clearScene").hidden = key === "none";
  $("localGuide").hidden = !builtin;
  $("bannerUrl").value = p.bannerUrls?.[key] || "";
  $("bannerUrl").placeholder = gifPlaceholder(key);
  if (builtin) {
    $("saveScene").href = assets[key][0];
    $("saveScene").download = key + ".gif";
  }
  $("scenes")
    .querySelectorAll("button")
    .forEach((el) => pressed(el, el.dataset.scene === key));
}
$("bannerUrl").oninput = (e) => {
  p.bannerUrls = { ...p.bannerUrls, [p.banner]: e.target.value.trim() };
  refresh();
};
for (const key of ["font", "nameStyle", "actionLabel", "actionUrl"]) {
  $(key).oninput = (e) => {
    p[key] = e.target.value;
    refresh();
  };
}
$("action").onchange = (e) => {
  p.action = e.target.checked;
  $("actionFields").hidden = !p.action;
  if (p.action) $("actionLabel").focus();
  refresh();
};
const defaultAccents = [
  "#ffb32d",
  "#dc3324",
  "#204bc7",
  "#17a180",
  "#8268e8",
  "#dd5377",
  "#34445e",
];
function renderContactSets() {
  const theme = appearance(p);
  $("contactStyles").innerHTML = Object.entries(contactSets)
    .map(([key, label]) => {
      const sample = ["auto", "plain"].includes(key)
        ? ""
        : '<span class="set-sample" aria-hidden="true" style="background-color:' +
          theme.bg +
          '">' +
          ["office", "direct", "mail", "address"]
            .map((field) =>
              contactMark(key, field, theme, assets[field][0], p.template),
            )
            .join("") +
          "</span>";
      return (
        '<button data-set="' +
        key +
        '" aria-pressed="' +
        (key === p.contactStyle) +
        '">' +
        sample +
        label +
        "</button>"
      );
    })
    .join("");
}
$("contactStyles").onclick = (event) => {
  const selected = event.target.closest("button[data-set]");
  if (!selected) return;
  p.contactStyle = selected.dataset.set;
  p.icons = p.contactStyle !== "plain";
  $("compact").checked = false;
  for (const btn of $("contactStyles").children) pressed(btn, btn === selected);
  refresh();
};
function options() {
  logoOptions();
  $("holidayFields").hidden = !holidays[p.template];
  $("greeting").value = greeting(p);
  const logos = {
    auto: "Şablona göre",
    official: "United Fleet",
    winter: "Kış GIF’i",
    ...logoGifs,
    initials: "Baş harfler",
    custom: "URL ile ekle",
    none: "Logosuz",
  };
  $("logos").innerHTML = Object.entries(logos)
    .map(
      ([k, v]) =>
        '<button class="logo" data-logo="' +
        k +
        '" aria-pressed="' +
        (k === p.logo) +
        '">' +
        (k === "initials"
          ? '<span class="letters" aria-hidden="true">Aa</span>'
          : k === "custom" || k === "none"
            ? icon(k === "none" ? "none" : "link", 48)
            : '<img alt="" src="' + logoThumbnail(k) + '">') +
        v +
        "</button>",
    )
    .join("");
  $("logos")
    .querySelectorAll("button")
    .forEach(
      (el) =>
        (el.onclick = () => {
          chooseLogo(el.dataset.logo);
          document
            .querySelector('[data-logo="' + p.logo + '"]')
            .focus({ preventScroll: true });
          if (p.logo === "custom") $("logoUrl").focus();
        }),
    );
  $("urlField").hidden = p.logo !== "custom";
  const { ac: color, bg } = appearance(p);
  $("accent").value = color;
  $("background").value = bg;
  for (const key of ["accent", "background"])
    $(key).nextElementSibling.textContent = $(key).value.toUpperCase();
  $("colors").innerHTML = defaultAccents
    .map(
      (c) =>
        '<button aria-pressed="' +
        (c === color) +
        '" aria-label="' +
        c +
        '" class="swatch" style="background:' +
        c +
        '" data-color="' +
        c +
        '"></button>',
    )
    .join("");
  document.querySelectorAll(".swatch").forEach(
    (el) =>
      (el.onclick = () => {
        $("accent").value = el.dataset.color;
        $("accent").dispatchEvent(new Event("input"));
      }),
  );
  $("font").value = p.font;
  $("nameStyle").value = p.nameStyle;
  $("action").checked = p.action;
  $("actionFields").hidden = !p.action;
  sceneOptions();
  function choices(id, opts, k, vals = opts) {
    $(id).innerHTML = opts
      .map(
        (v, i) =>
          '<button aria-pressed="' +
          (p[k] === vals[i]) +
          '">' +
          v +
          "</button>",
      )
      .join("");
    [...$(id).children].forEach(
      (el, i) =>
        (el.onclick = () => {
          p[k] = vals[i];
          [...$(id).children].forEach((button, index) =>
            pressed(button, index === i),
          );
          refresh();
        }),
    );
  }
  choices("textSizes", ["Küçük", "Orta", "Büyük"], "textSize", [0.9, 1, 1.1]);
  renderContactSets();
  choices("radii", ["Oto", "Düz", "Hafif", "Oval"], "radius", [
    "auto",
    0,
    8,
    20,
  ]);
  choices("positions", ["Üstte", "Altta"], "bannerPosition", ["top", "bottom"]);
  choices("actionStyles", ["Dolu", "Çerçeveli"], "actionStyle", [
    "fill",
    "outline",
  ]);
  choices("sizes", ["Küçük", "Orta", "Büyük"], "size", [0.8, 1, 1.15]);
  $("checks").innerHTML = Object.entries({
    badges: "MC ve USDOT numaraları",
    closing: "Kapanış metni",
  })
    .map(
      ([k, t]) =>
        '<label class="opt"><input type="checkbox" data-opt="' +
        k +
        '" ' +
        (p[k] ? "checked" : "") +
        ">" +
        t +
        "</label>",
    )
    .join("");
  $("signField").hidden = !p.closing;
  $("checks")
    .querySelectorAll("input")
    .forEach(
      (el) =>
        (el.onchange = () => {
          p[el.dataset.opt] = el.checked;
          $("signField").hidden = !p.closing;
          refresh();
        }),
    );
}
for (const key of ["accent", "background"]) {
  $(key).oninput = (event) => {
    p[key] = event.target.value;
    $(key).nextElementSibling.textContent = p[key].toUpperCase();
    renderContactSets();
    if (key === "accent")
      document
        .querySelectorAll(".swatch")
        .forEach((b) => pressed(b, b.dataset.color === p.accent));
    refresh();
  };
}
$("defaultColor").onclick = () => {
  p.background = "";
  p.accent = "";
  options();
  refresh();
};
$("logoUrl").oninput = (e) => {
  p.logoUrl = e.target.value.trim();
  refresh();
};
$("signoff").oninput = (e) => {
  p.signoff = e.target.value;
  refresh();
};
function fit(box) {
  const node = box.firstElementChild;
  if (!node || !box.clientWidth) return;
  const width = Math.max(node.offsetWidth, node.scrollWidth),
    height = node.offsetHeight;
  const scale = Math.min(
    1,
    box.clientWidth / width,
    box.closest(".thumb") ? (box.parentNode.clientHeight - 18) / height : 1,
  );
  node.style.transform = "scale(" + scale + ")";
  node.style.left = Math.max(0, (box.clientWidth - width * scale) / 2) + "px";
  box.style.height = Math.ceil(height * scale) + "px";
}
function render(box, person, thumb = false) {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  box.innerHTML =
    '<div class="scaler" style="width:' +
    (person.mobile ? 345 : 670) +
    'px">' +
    signature(person, true, thumb, {
      reduced,
      compact: !thumb && $("compact").checked,
    }) +
    "</div>";
  if (!thumb)
    box.querySelectorAll("a").forEach((a) => {
      a.target = "_blank";
      a.rel = "noopener noreferrer";
    });
  box.querySelectorAll("img").forEach((img) => {
    img.onload = () => fit(box);
    if (
      !thumb &&
      sceneURL(person) &&
      img.getAttribute("src") === sceneURL(person)
    )
      img.onerror = () => {
        if (box.contains(img))
          $("bannerError").textContent =
            "Görsel yüklenemedi. GIF bağlantısını kontrol et.";
      };
    if (
      !thumb &&
      Object.hasOwn(logoGifs, logoKey(person)) &&
      img.getAttribute("src") === hostedLogo(person)
    )
      img.onerror = () => {
        if (box.contains(img))
          $("logoGifError").textContent =
            "Logo yüklenemedi. GIF bağlantısını kontrol et.";
      };
    if (person.logo === "custom" && img.alt && !thumb)
      img.onerror = () => {
        if (box.contains(img))
          $("logoError").textContent =
            "Logo yüklenemedi. Herkese açık bir görsel bağlantısı kullan.";
      };
  });
  fit(box);
}
function fitAll() {
  document.querySelectorAll(".fit").forEach(fit);
}
window.addEventListener("resize", fitAll);
document.fonts.ready.then(fitAll);
function gallery() {
  $("gallery").innerHTML = "";
  const order = [
    ...featured,
    ...designs.map((_, i) => i).filter((i) => !featured.includes(i)),
  ];
  order.forEach((i) => {
    const [name, , , dark] = designs[i];
    if (
      filter === 3 ? !featured.includes(i) : filter && dark !== (filter === 2)
    )
      return;
    const el = document.createElement("button");
    el.className = "tile";
    el.dataset.template = i;
    el.setAttribute("aria-label", name);
    el.innerHTML =
      '<div class="thumb" inert aria-hidden="true"><div class="fit"></div></div><div class="caption">' +
      name +
      (featured.includes(i)
        ? '<span class="new">Yeni</span>'
        : i === 2
          ? '<span class="gif">GIF</span>'
          : "") +
      "<i></i></div>";
    $("gallery").append(el);
    el.onclick = () => {
      $("compact").checked = false;
      if (p.template !== i) {
        p.palettes = {
          ...p.palettes,
          [p.template]: { accent: p.accent, background: p.background },
        };
        p.template = i;
        p.accent = p.palettes[i]?.accent || "";
        p.background = p.palettes[i]?.background || "";
      }
      options();
      refresh();
      if (window.innerWidth < 791)
        document.querySelector(".preview").scrollIntoView({
          behavior: window.matchMedia("(prefers-reduced-motion: reduce)")
            .matches
            ? "instant"
            : "smooth",
          block: "nearest",
        });
    };
  });
  $("gallery").scrollLeft = 0;
  document.querySelector(".count").textContent = $("gallery").children.length;
}
const gmailLimit = 10000;
function gmailHTML() {
  return signature(p, false, false, { compact: $("compact").checked });
}
$("compact").onchange = refresh;
function refresh() {
  const name = p.name.trim() || "Yeni profil";
  $("who").textContent = name;
  $("avatar").textContent = name
    .split(/\s+/)
    .slice(0, 2)
    .map((x) => x[0])
    .join("")
    .toUpperCase();
  $("switch").title = name + " · Ekip profilleri";
  pressed($("desktop"), !p.mobile);
  pressed($("mobile"), p.mobile);
  $("mode").hidden = !p.mobile;
  const badLogo = p.logo === "custom" && !imageURL(p.logoUrl);
  $("logoError").textContent = badLogo
    ? "HTTPS ile başlayan, herkese açık bir PNG, JPG veya GIF bağlantısı gir."
    : "";
  const { ac, bg } = appearance(p);
  $("contrast").textContent =
    (p.accent || p.background) && contrast(ac, bg) < 3
      ? "Vurgu rengi arka plana çok yakın. Metin rengi otomatik ayarlandı."
      : "";
  const badAction =
    p.action && (!p.actionLabel.trim() || !safeURL(p.actionUrl));
  $("actionError").textContent = badAction
    ? "Düğme metnini ve HTTPS bağlantısını gir."
    : "";
  const badScene =
    p.banner !== "none" &&
    (p.banner === "custom" || p.bannerUrls?.[p.banner]) &&
    !sceneURL(p);
  $("bannerError").textContent = badScene
    ? "Herkese açık bir HTTPS görsel bağlantısı gir."
    : "";
  const logoLocal = localLogo(p),
    bannerLocal = localScene(p);
  const badLogoGif = logoLocal && p.logoGifUrls?.[logoKey(p)];
  $("logoGifError").textContent = badLogoGif
    ? "Herkese açık bir HTTPS görsel bağlantısı gir."
    : "";
  const compact = $("compact").checked;
  const count = gmailHTML().length;
  $("gmailLength").textContent = count.toLocaleString("tr-TR") + " / 10.000";
  $("sizeHint").textContent =
    count > gmailLimit
      ? compact
        ? "Gmail sınırı aşıldı. Uzun metin veya bağlantıları kısalt."
        : "Gmail sınırı aşıldı. Kısa sürümü seç veya uzun bağlantıları kısalt."
      : compact
        ? "Kısa sürüm iletişim bağlantılarını korur, görselleri kaldırır."
        : count > 8000
          ? "Gmail yapıştırırken biçimlendirme ekleyebilir. Hata alırsan kısa sürümü dene."
          : "";
  $("sizeHint").hidden = !$("sizeHint").textContent;
  $("gifNotice").hidden = compact || (!logoLocal && !bannerLocal);
  $("getLogo").hidden = !logoLocal;
  $("getBanner").hidden = !bannerLocal;
  $("localGuide").querySelector("p").hidden = !bannerLocal;
  $("gifMessage").textContent =
    "İmza " +
    (logoLocal && bannerLocal
      ? "sabit logoyla ve şeritsiz"
      : logoLocal
        ? "sabit logoyla"
        : "şeritsiz") +
    " kopyalanır. GIF’i Gmail’de Resim ekle → Yükle ile ekleyebilirsin.";
  $("copyLabel").textContent = compact
    ? "Kısa imzayı kopyala"
    : bannerLocal
      ? "Şeritsiz kopyala"
      : logoLocal
        ? "Sabit logoyla kopyala"
        : "İmzayı kopyala";
  $("manualBtn").disabled =
    $("copy").disabled =
    $("download").disabled =
      Boolean((!compact && (badLogo || badLogoGif || badScene)) || badAction);
  render($("view"), p);
  [...$("gallery").children].forEach((el) => {
    const i = Number(el.dataset.template);
    pressed(el, p.template === i);
    el.querySelector(".caption i").innerHTML =
      i === p.template ? icon("check", 13) : "";
    render(
      el.querySelector(".fit"),
      {
        ...p,
        mobile: false,
        template: i,
        accent: i === p.template ? p.accent : p.palettes?.[i]?.accent || "",
        background:
          i === p.template ? p.background : p.palettes?.[i]?.background || "",
      },
      true,
    );
  });
  save();
}
[...$("filters").children].forEach(
  (b, i) =>
    (b.onclick = () => {
      filter = i;
      gallery();
      [...$("filters").children].forEach((a, j) => pressed(a, j === i));
      refresh();
    }),
);
$("desktop").onclick = () => {
  p.mobile = false;
  refresh();
};
$("mobile").onclick = () => {
  p.mobile = true;
  refresh();
  toast("Kopyalama ve indirme için mobil imza seçildi.");
};
$("expand").onclick = () => {
  modal("İmza önizlemesi", '<div class="fit" id="big"></div>', true);
  render($("big"), p);
};

function changeProfile(i) {
  $("compact").checked = false;
  current = i;
  p = profiles[i];
  closeMenu();
  values();
  options();
  $("filters").firstElementChild.click();
  tab("info");
}
function closeMenu() {
  $("menu").hidden = true;
  $("switch").setAttribute("aria-expanded", "false");
}
document.addEventListener("click", (e) => {
  if (!e.target.closest(".profile")) closeMenu();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeMenu();
});
$("switch").onclick = () => {
  if (!$("menu").hidden) return closeMenu();
  $("switch").setAttribute("aria-expanded", "true");
  $("menu").hidden = false;
  $("menu").innerHTML =
    "<small>Ekip profilleri</small>" +
    profiles
      .map(
        (x, i) =>
          '<button data-i="' +
          i +
          '" class="' +
          (current === i ? "active" : "") +
          '">' +
          icon(current === i ? "check" : "user") +
          esc(x.name || "Yeni profil") +
          "</button>",
      )
      .join("") +
    '<hr><button id="add">' +
    icon("plus") +
    "Yeni profil</button>" +
    (teamMode
      ? ""
      : '<button id="team">' +
        icon("download") +
        "Ekip aracını indir</button>") +
    (profiles.length > 1
      ? '<button id="remove">' + icon("trash") + "Bu profili sil</button>"
      : "") +
    "<small>" +
    (storage ? "Profiller bu tarayıcıya kaydedilir." : "Yerel kayıt kapalı.") +
    "</small>";
  $("menu")
    .querySelectorAll("[data-i]")
    .forEach((el) => (el.onclick = () => changeProfile(Number(el.dataset.i))));
  $("add").onclick = () => {
    profiles.push({
      ...p,
      added: true,
      name: "",
      role: "",
      position: "",
      email: "",
      direct: "",
      ext: "",
    });
    changeProfile(profiles.length - 1);
    document.querySelector("[data-field=name] input").focus();
  };
  if (!teamMode)
    $("team").onclick = () => {
      closeMenu();
      modal(
        "Ekip aracını indir",
        '<p>Ekibinle paylaşabileceğin bağımsız bir HTML dosyasıdır. United Fleet şirket bilgilerini ve şablonları içerir. Kişisel profillerin eklenmez.</p><p>Dosyayı tarayıcıda açıp kişi bilgilerini doldurabilirsin. E-postadaki görseller için internet gerekir.</p><a class="primary" download="United-Fleet-Studio.html" href="United-Fleet-Studio.html">HTML aracını indir</a>',
      );
    };
  if ($("remove"))
    $("remove").onclick = () => {
      closeMenu();
      confirmAction(
        "Profili sil",
        esc(p.name || "Bu profil") +
          " ve bu profile ait tüm düzenlemeler silinsin mi?",
        "Sil",
        () => {
          profiles.splice(current, 1);
          changeProfile(0);
        },
      );
    };
};
$("reset").onclick = () =>
  confirmAction(
    "Profili sıfırla",
    "Bu profilin kişisel bilgileri ve tasarım değişiklikleri sıfırlansın mı?",
    "Sıfırla",
    () => {
      profiles[current] =
        current === 0 && !p.added
          ? { ...baseline }
          : {
              ...baseline,
              added: true,
              name: "",
              role: "",
              position: "",
              email: "",
              direct: "",
              ext: "",
              company: p.company,
              mc: p.mc,
              dot: p.dot,
              office: p.office,
              address: p.address,
            };
      changeProfile(current);
    },
  );
$("help").onclick = () =>
  modal(
    "Gmail’e nasıl eklenir?",
    '<ol><li>Şablonunu seç ve <b>İmzayı kopyala</b> düğmesine bas.</li><li>Bilgisayarda Gmail’i aç. <b>Ayarlar → Tüm ayarları görüntüleyin → Genel → İmza</b> bölümüne git.</li><li><b>Yeni oluştur</b> ile bir imza ekle. İmza alanına Mac’te <b>⌘ + V</b>, Windows’ta <b>Ctrl + V</b> ile yapıştır.</li><li>Yeni iletiler ve yanıtlar için varsayılan imzayı seç. Sayfanın sonunda <b>Değişiklikleri kaydet</b> düğmesine bas.</li></ol><p><a href="https://support.google.com/mail/answer/8395?hl=tr" target="_blank" rel="noopener noreferrer">Gmail’in 10.000 karakter sınırına</a> görseller de dahildir. HTML sayacı, yapıştırmadan önceki uzunluğu gösterir. GIF gömülü HTML dosyasından kopyalama. Uygulamadaki kopyalama düğmesini kullan. Hata alırsan <b>Kısa sürüm</b> seçeneğini işaretleyip yeni bir imza alanına yapıştır.</p><p>Kendine bir test e-postası göndererek bağlantıları ve görselleri kontrol et. Görsellerin yüklenmesi için dış kaynaklara erişim gerekir.</p><p>Yalnızca düz metin görünüyorsa kopyalama düğmesinin yanındaki menüden <b>Elle kopyala</b> seçeneğini kullan.</p><a class="primary" href="https://mail.google.com/mail/u/0/#settings/general" target="_blank" rel="noopener noreferrer">Gmail ayarlarını aç</a>',
  );
function validate(forGmail = true) {
  if (forGmail && gmailHTML().length > gmailLimit) {
    $("compact").focus();
    toast($("sizeHint").textContent);
    return false;
  }
  const err = !p.name.trim()
    ? "Ad soyad gir."
    : p.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(p.email.trim())
      ? "Geçerli bir e-posta adresi gir."
      : p.ext && !/^x?\d+$/i.test(p.ext.trim())
        ? "Dahili numarasını kontrol et."
        : "";
  if (err) {
    tab("info");
    toast(err);
    return false;
  }
  return true;
}
function file(html, name) {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(
    new Blob([html], { type: "text/html;charset=utf-8" }),
  );
  a.download = name;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 30000);
}
async function embeddedGif(key) {
  const src = assets[key][0];
  if (src.startsWith("data:")) return src;
  const response = await fetch(src);
  if (!response.ok) throw Error("GIF unavailable");
  const blob = await response.blob();
  if (blob.type !== "image/gif") throw Error("Invalid GIF");
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(blob);
  });
}
$("download").onclick = async () => {
  if (!validate(false)) return;
  const profile = { ...p };
  const media = { compact: $("compact").checked };
  try {
    if (!media.compact && localLogo(profile))
      media.logo = await embeddedGif(logoKey(profile));
    if (!media.compact && localScene(profile))
      media.banner = await embeddedGif(profile.banner);
  } catch {
    toast("GIF indirilemedi. Bağlantını kontrol edip tekrar dene.");
    return;
  }
  file(
    '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>' +
      esc(profile.name) +
      " – Signature</title></head><body>" +
      signature(profile, false, false, media) +
      "</body></html>",
    profile.name.trim().replace(/[^\p{L}\d]+/gu, "-") + "-signature.html",
  );
};
function selectNode(el) {
  const r = document.createRange();
  r.selectNodeContents(el);
  const s = getSelection();
  s.removeAllRanges();
  s.addRange(r);
}
function plain() {
  return [
    p.closing && p.signoff,
    greeting(p).trim(),
    [p.name, p.role, p.position].filter(Boolean).join(" | "),
    p.company,
    p.badges &&
      [p.mc && "MC: " + p.mc, p.dot && "USDOT: " + p.dot]
        .filter(Boolean)
        .join(" · "),
    p.office && p.office + (digits(p.ext) ? " ext. " + digits(p.ext) : ""),
    p.direct && p.direct + " Direct",
    p.email,
    p.address,
    p.action &&
      safeURL(p.actionUrl) &&
      p.actionLabel.trim() + " " + safeURL(p.actionUrl),
  ]
    .filter(Boolean)
    .join("\n");
}
function setCopyData(event, html, text) {
  if (!event.clipboardData) return false;
  event.preventDefault();
  event.clipboardData.setData("text/plain", text);
  event.clipboardData.setData("text/html", html);
  return true;
}
function copiedNotice() {
  toast(
    $("gifNotice").hidden
      ? "İmza kopyalandı. Gmail’e yapıştırabilirsin."
      : "İmza kopyalandı. Bağlantısız GIF’leri Gmail’de ayrıca yükle.",
  );
}
// Native selection copy would include the canvas background and local image
// paths. Leave ordinary text selections (e.g. one email address) alone.
document.addEventListener("copy", (event) => {
  const selection = getSelection();
  if (event.defaultPrevented || !selection || selection.isCollapsed) return;
  const range = selection.getRangeAt(0);
  const preview = ["view", "big", "manual"]
    .map($)
    .find((el) => el && range.intersectsNode(el));
  if (!preview) return;
  const selected = selection.toString().replace(/\s/g, "");
  if (!selected) return;
  const full = preview.textContent.replace(/\s/g, "");
  if (
    selected !== full &&
    !preview.contains(range.startContainer) &&
    !preview.contains(range.endContainer)
  )
    return;
  const includesImage = [...preview.querySelectorAll("img")].some((img) =>
    range.intersectsNode(img),
  );
  if (!includesImage && !selected.includes(full)) return;
  if (!event.clipboardData && preview.id === "manual") return;
  event.preventDefault();
  if ($("copy").disabled) {
    toast("Kopyalamadan önce geçersiz bağlantıları düzelt.");
    return;
  }
  if (!validate()) return;
  if (setCopyData(event, gmailHTML(), plain())) copiedNotice();
  else toast("İmzayı kopyala düğmesini kullan.");
});
$("copy").onclick = async () => {
  if (!validate()) return;
  const html = gmailHTML(),
    txt = plain();
  let ok = false;
  try {
    await navigator.clipboard.write([
      new ClipboardItem({
        "text/plain": new Blob([txt], { type: "text/plain" }),
        "text/html": new Blob([html], { type: "text/html" }),
      }),
    ]);
    ok = true;
  } catch {}
  if (!ok)
    try {
      const onCopy = (e) => {
        ok = setCopyData(e, html, txt);
      };
      document.addEventListener("copy", onCopy, { once: true, capture: true });
      try {
        selectNode($("view"));
        ok = document.execCommand("copy") && ok;
      } finally {
        document.removeEventListener("copy", onCopy, true);
        getSelection().removeAllRanges();
      }
    } catch {}
  if (ok) return copiedNotice();
  manualCopy();
};
function manualCopy() {
  if (!validate()) return;
  const html = gmailHTML();
  modal(
    "İmzayı elle kopyala",
    '<p>Seçili imzayı <b>⌘ + C</b> veya <b>Ctrl + C</b> ile kopyala. Ardından Gmail’de imza alanına normal şekilde yapıştır.</p><div id="manual" style="overflow:auto">' +
      html +
      '</div><button id="select" class="secondary">İmzayı seç</button>',
    true,
  );
  $("select").onclick = () => selectNode($("manual"));
  $("select").click();
}
$("manualBtn").onclick = manualCopy;
values();
options();
gallery();
refresh();
