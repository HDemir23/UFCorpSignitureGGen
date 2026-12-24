import {
  contactMark,
  contactSet,
  hostedIcon,
  isImageSet,
} from "./contact-icons.js";
import { iconKey } from "./icon-sets.js";
import { assets } from "./assets.js";
import { backdrops, featured, greeting } from "./designs.js";
import { collectionLayout } from "./collection.js";
import { appearance, inkOn } from "./appearance.js";
import {
  safeURL,
  imageURL,
  sceneURL,
  sceneKey,
  usesArtwork,
  backdropURL,
  logoGifs,
  logoKey,
  hostedLogo,
  vehicleAsset,
} from "./scenes.js";

const esc = (s) =>
  String(s ?? "").replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  );
const digits = (s) => s.replace(/\D/g, "");
// HTML e-mail uses nested tables and inline styles. Never export preview URLs.
function signature(profile, local = false, thumb = false, media = {}) {
  const p = Object.fromEntries(
    Object.entries(profile).map(([k, v]) => [
      k,
      typeof v === "string" ? v.trim() : v,
    ]),
  );
  const d = p.template,
    mob = p.mobile,
    w = mob ? 345 : 670;
  const colors = appearance(p);
  const {
    ac,
    bg,
    dark,
    txt,
    muted,
    body,
    rule,
    accentText,
    radius,
    type: f,
  } = colors;
  const size = (n) =>
    Math.round(n * ([0.9, 1.1].includes(p.textSize) ? p.textSize : 1));
  const src = (k) =>
    esc(
      k === "custom" ? imageURL(p.logoUrl) : assets[k]?.[local ? 0 : 1] || "",
    );
  const initials = esc(
    p.name
      .split(/\s+/)
      .slice(0, 2)
      .map((part) => Array.from(part)[0])
      .join("")
      .toUpperCase(),
  );
  const styles = (style) => (style ? ' style="' + style + '"' : "");
  const table = (cells, style = "", attrs = 'width="100%"') =>
    '<table role="presentation" cellpadding="0" cellspacing="0" ' +
    attrs +
    styles(style) +
    "><tbody>" +
    cells +
    "</tbody></table>";
  const tr = (c) => "<tr>" + c + "</tr>";
  const td = (content, style = "", attr = "") =>
    "<td" + (attr ? " " + attr : "") + styles(style) + ">" + content + "</td>";
  const row = (v, style = "") => (v ? tr(td(v, style)) : "");
  const logo = logoKey(p);
  const animatedLogo = Object.hasOwn(logoGifs, logo);
  const still = local && (thumb || media.reduced);
  function logoSource() {
    if (!animatedLogo) return src(logo);
    const key = vehicleAsset(p, logo);
    if (still) return src(key + "Still");
    if (media.logo?.startsWith("data:image/gif;base64,")) return media.logo;
    if (local && !p.logoGifUrls?.[key]) return src(key);
    return esc(hostedLogo(p)) || src(local ? key : "official");
  }
  const logoSrc = logoSource();
  const hasLogo =
    logo === "initials" ? !!initials : logo !== "none" && !!logoSrc;
  // Keep the displayed logo within Gmail's 100 px height limit at every size.
  const logoPixels = (base) =>
    Math.min(100, Math.round(Math.min(base, 94) * p.size));
  function picture(size) {
    if (!hasLogo) return "";
    size = logoPixels(size);
    if (logo === "initials") {
      return (
        '<span style="display:inline-block;text-align:center;border:1px solid ' +
        inkOn(ac) +
        ";color:" +
        inkOn(ac) +
        ";background-color:" +
        ac +
        ";border-radius:50%;width:" +
        size +
        "px;font:bold " +
        Math.round(size * 0.38) +
        "px/" +
        size +
        "px " +
        f +
        '">' +
        initials +
        "</span>"
      );
    }
    return (
      '<img src="' +
      logoSrc +
      '" alt="' +
      esc(p.company) +
      '" width="' +
      size +
      '" ' +
      (logo === "custom" ? "" : 'height="' + size + '"') +
      ' style="display:block;margin:auto;' +
      (logo === "custom" ? "max-height:100px;" : "") +
      "border-radius:" +
      (logo === "official" || animatedLogo
        ? "50%"
        : logo === "winter"
          ? "12px"
          : "0") +
      '">'
    );
  }
  const face =
    p.font === "auto" && [8, 11, 14, 16, 20, 21, 23, 26, 27].includes(d)
      ? "Georgia,serif"
      : f;
  const nameStyle =
    p.nameStyle === "auto"
      ? {
          6: "racing",
          13: "upper",
          14: "italic",
          19: "racing",
          20: "italic",
          22: "racing",
          23: "italic",
          24: "upper",
          25: "upper",
          27: "italic",
          28: "racing",
        }[d]
      : p.nameStyle;
  const uppercase = ["upper", "racing"].includes(nameStyle);
  const slanted = ["italic", "racing"].includes(nameStyle);
  let nameSize = size(mob ? (d >= 6 ? 24 : 22) : colors.nameSize);
  // Keep a long surname in the clear part of the landscape.
  if (backdrops[d]) {
    const longest = Math.max(
      1,
      ...p.name.split(/[\s-]/).map((word) => word.length),
    );
    const room = { 25: 335, 26: 204, 27: 204, 28: 195 }[d] * (mob ? 0.51 : 1);
    const fit =
      room / (uppercase ? 0.74 : 0.6) / Math.max(longest, p.name.length / 3);
    nameSize = Math.min(nameSize, Math.max(mob ? 16 : 23, Math.floor(fit)));
  }
  const name = p.name
    ? '<span style="font-family:' +
      face +
      ";font-size:" +
      nameSize +
      "px;line-height:1.18;font-weight:" +
      ([8, 14].includes(d) ? "normal" : "bold") +
      ";letter-spacing:-0.7px;color:" +
      (backdrops[d]
        ? "inherit"
        : d === 10 || d === 22
          ? inkOn(ac)
          : [2, 5, 11, 14, 20, 23].includes(d)
            ? accentText
            : txt) +
      ";" +
      (uppercase ? "text-transform:uppercase;" : "") +
      (slanted ? "font-style:italic;" : "") +
      '">' +
      esc(p.name) +
      "</span>"
    : "";
  const title = p.role
    ? '<span style="display:inline-block;vertical-align:4px;font:bold 11px/16px Arial,sans-serif;letter-spacing:1.1px;color:' +
      (dark ? accentText : inkOn(ac)) +
      ";background-color:" +
      (dark ? bg : ac) +
      ";border:1px solid " +
      ac +
      ';border-radius:15px;padding:3px 10px">' +
      esc(p.role.toUpperCase()) +
      "</span>"
    : "";
  const job = p.position
    ? '<div style="color:' +
      muted +
      ";font-size:" +
      size(14) +
      'px;line-height:1.4;margin-top:4px">' +
      esc(p.position) +
      "</div>"
    : "";
  const heading = name + (title ? " &nbsp; " + title : "") + job;
  const company = p.company
    ? '<b style="color:' + accentText + '">' + esc(p.company) + "</b>"
    : "";
  const ids = p.badges
    ? [p.mc && "MC: " + esc(p.mc), p.dot && "USDOT: " + esc(p.dot)].filter(
        Boolean,
      )
    : [];
  function creds(pill = false) {
    if (mob)
      return [company, ids.join(" &nbsp; · &nbsp; ")]
        .filter(Boolean)
        .join("<br>");
    const list = [
      company,
      ...ids.map((v) => '<span style="color:' + muted + '">' + v + "</span>"),
    ].filter(Boolean);
    return list
      .map((t) =>
        pill
          ? '<span style="display:inline-block;padding:4px 8px;border-radius:5px;background-color:' +
            (p.background ? bg : dark ? "#323055" : "#e4edf7") +
            '">' +
            t +
            "</span>"
          : t,
      )
      .join(
        pill
          ? " &nbsp;"
          : ' &nbsp;<span style="color:' + rule + '">|</span>&nbsp; ',
      );
  }
  const set = contactSet(p);
  const useLabels = set === "labels";
  const contact = (k, text, url) => {
    if (!text) return "";
    if (media.compact)
      return (
        '<a href="' + esc(url) + '" style="color:' + body + '">' + text + "</a>"
      );
    let iconSrc = "";
    if (isImageSet(set)) {
      const embedded = media.icons?.[k];
      if (local) iconSrc = src(iconKey(set, k));
      else if (embedded?.startsWith("data:image/png;base64,"))
        iconSrc = esc(embedded);
      else iconSrc = esc(hostedIcon(p, k));
    }
    const image = contactMark(set, k, colors, iconSrc, d);
    const inner = thumb
      ? text
      : '<a href="' +
        esc(url) +
        '" style="color:' +
        body +
        ';text-decoration:none">' +
        text +
        "</a>";
    return tr(
      (image
        ? td(
            image,
            "padding:4px 8px 3px 0;vertical-align:top;white-space:nowrap",
            useLabels ? (d === 9 ? 'width="54"' : 'width="36"') : 'width="19"',
          )
        : "") + td(inner, "padding:3px 0;vertical-align:top"),
    );
  };
  const tel = (n) => "tel:" + (n.startsWith("+") ? "+" : "") + digits(n);
  const ext = digits(p.ext);
  const extension = !ext
    ? ""
    : media.compact
      ? " ext. " + ext
      : ' <span style="font-size:12px;white-space:nowrap;color:' +
        muted +
        '">ext.&nbsp;' +
        ext +
        "</span>";
  const office = contact(
    "office",
    p.office ? esc(p.office) + extension : "",
    tel(p.office) + (ext ? ";ext=" + ext : ""),
  );
  const direct = contact(
    "direct",
    p.direct
      ? esc(p.direct) +
          (useLabels && !media.compact
            ? ""
            : ' <span style="color:' + muted + ';font-size:12px">Direct</span>')
      : "",
    tel(p.direct),
  );
  const email = contact(
    "mail",
    esc(p.email),
    "mailto:" + encodeURIComponent(p.email).replace(/%40/g, "@"),
  );
  const addr = contact(
    "address",
    esc(p.address).replace(/\n/g, "<br>"),
    "https://maps.google.com/?q=" +
      encodeURIComponent(p.address.replace(/\n/g, ", ")),
  );
  const link = safeURL(p.actionUrl);
  // Gmail may add formatting during paste. The short version keeps the actual
  // contact links and credentials without images or nested presentation tables.
  if (media.compact) {
    const lines = [
      p.closing && esc(p.signoff),
      esc(greeting(p).trim()),
      '<b style="font-size:18px">' + esc(p.name) + "</b>",
      [esc(p.role), esc(p.position)].filter(Boolean).join(" · "),
      [company, ...ids].filter(Boolean).join(" · "),
      [office, direct].filter(Boolean).join(mob ? "<br>" : " · "),
      email,
      addr,
      p.action &&
        link &&
        p.actionLabel &&
        '<a href="' +
          esc(link) +
          '" style="color:' +
          accentText +
          '">' +
          esc(p.actionLabel) +
          "</a>",
    ];
    return (
      '<div style="max-width:' +
      w +
      "px;padding:12px 16px;border-left:4px solid " +
      ac +
      ";background-color:" +
      bg +
      ";color:" +
      txt +
      ";font:14px/1.5 " +
      f +
      ';overflow-wrap:anywhere">' +
      lines.filter(Boolean).join("<br>") +
      "</div>"
    );
  }
  const contactTable = (rows) =>
    table(
      rows,
      "color:" +
        body +
        ";font-size:" +
        size(14) +
        "px;line-height:1.48;overflow-wrap:anywhere",
    );
  const numbers = office + direct,
    other = email + addr;
  const contacts =
    !numbers && !other
      ? ""
      : mob || !numbers || !other
        ? contactTable(numbers + other)
        : table(
            tr(
              td(
                contactTable(numbers),
                "vertical-align:top;padding-right:8px",
                'width="48%"',
              ) + td(contactTable(other), "vertical-align:top"),
            ),
          );
  const credStyle =
    "font-size:13px;line-height:19px;font-weight:600;color:" + muted + ";";
  const side = (c, s = 130, style = "") =>
    table(
      tr(
        (hasLogo
          ? td(
              picture(s),
              "vertical-align:middle;" + style,
              'width="' + logoPixels(s) + '"',
            )
          : "") +
          td(
            c,
            "vertical-align:middle;" + (hasLogo ? "padding-left:22px;" : ""),
          ),
      ),
    );
  const line = "border-top:1px solid " + rule + ";padding-top:11px;";
  let button = "";
  if (p.action && link && p.actionLabel) {
    const filled = p.actionStyle !== "outline";
    const style =
      "display:inline-block;text-decoration:none;padding:8px 16px;font:bold 13px/18px " +
      f +
      ";border-radius:" +
      Math.min(radius, 8) +
      "px;border:1px solid " +
      ac +
      ";color:" +
      (filled ? inkOn(ac) : accentText) +
      ";" +
      (filled ? "background-color:" + ac + ";" : "");
    button = thumb
      ? '<span style="' + style + '">' + esc(p.actionLabel) + "</span>"
      : '<a href="' +
        esc(link) +
        '" style="' +
        style +
        '">' +
        esc(p.actionLabel) +
        "</a>";
  }
  // The illustrated cards position the scene inside the signature.
  // Other banners wrap the finished card. Keep embedded GIFs off the clipboard.
  const illustrated = usesArtwork(p);
  const bannerStill = vehicleAsset(p, sceneKey(p)) + "Still";
  const banner =
    still && assets[bannerStill]
      ? src(bannerStill)
      : media.banner?.startsWith("data:image/gif;base64,")
        ? media.banner
        : sceneURL(p, local);
  let inside,
    framing = "",
    padding = "23px";
  if (featured.includes(d)) {
    ({ inside, padding } = collectionLayout(p, {
      ...colors,
      backdrop: media.backdrop?.startsWith("data:image/jpeg;base64,")
        ? media.backdrop
        : backdropURL(p, local),
      artwork:
        illustrated && banner
          ? '<img alt="" src="' +
            esc(banner) +
            '" width="100%" style="display:block;width:100%;height:auto;border:0">'
          : "",
      button,
      name,
      company: esc(p.company),
      ids,
      logo,
      initials,
      picture,
      contacts,
      phones: numbers ? contactTable(numbers) : "",
      locations: other ? contactTable(other) : "",
      stacked: numbers || other ? contactTable(numbers + other) : "",
      creds,
      table,
      tr,
      td,
      row,
      esc,
      size,
    }));
  } else if (mob) {
    inside = table(
      row(side(heading, 60), "padding-bottom:12px") +
        row(contacts, line + "padding-bottom:10px") +
        row(creds(), credStyle + line),
    );
    framing = "border-top:4px solid " + ac + ";";
    padding = "16px";
  } else if (d === 0) {
    inside = side(
      table(
        row(heading, "padding-bottom:12px") +
          row(creds(), credStyle + "padding-bottom:14px") +
          row(contacts, line),
      ),
      132,
      "padding-right:21px;border-right:1px solid " + rule + ";",
    );
    framing = "border-left:5px solid " + ac + ";";
    padding = "24px 22px";
  } else if (d === 1) {
    inside = side(
      table(
        row(heading, "padding-bottom:10px") +
          row(creds(true), credStyle + "padding-bottom:11px") +
          row(contacts),
      ),
      111,
      "padding-right:18px;border-right:3px solid " + ac + ";",
    );
  } else if (d === 2) {
    inside = side(
      table(
        row(heading, "padding-bottom:12px") +
          row(creds(true), credStyle + "padding-bottom:12px") +
          row(contacts),
      ),
      154,
    );
    padding = "18px";
  } else if (d === 3) {
    inside = table(
      row(side(heading, 70), "padding-bottom:14px") +
        row(contacts, line + "padding-bottom:11px") +
        row(creds(), line + credStyle),
    );
    framing = "border-top:4px solid " + ac + ";";
  } else if (d === 4) {
    inside = table(
      row(
        side(
          table(
            row(heading, "padding-bottom:10px") + row(creds(true), credStyle),
          ),
          92,
        ),
        "padding-bottom:14px",
      ) + row(contacts, line),
    );
    framing = "border-bottom:5px solid " + ac + ";";
  } else {
    inside = table(
      tr(
        td(
          table(
            row(picture(67), "padding-bottom:10px") +
              row(name) +
              row(title, "padding-top:6px") +
              row(job),
          ),
          "vertical-align:middle;padding-right:14px;border-right:2px solid " +
            ac,
          'width="42%"',
        ) +
          td(
            table(
              row(contacts, "padding-bottom:12px") +
                row(creds(), credStyle + line),
            ),
            "padding-left:24px;vertical-align:middle",
          ),
      ),
    );
  }
  const style =
    "width:100%;max-width:" +
    w +
    "px;font-family:" +
    f +
    ";font-size:14px;line-height:1.35;color:" +
    txt +
    ";background-color:" +
    bg +
    ";border-radius:" +
    radius +
    "px;" +
    (dark ? "" : "border:1px solid " + rule + ";") +
    framing;
  if (button && d !== 7) {
    inside = table(
      row(inside) +
        row(
          button,
          "padding:" +
            (padding === "0" ? "0 18px 16px" : "14px 0 0") +
            ";text-align:" +
            (d === 8 ? "center" : "left") +
            ";",
        ),
    );
  }
  const card = table(
    row(
      inside,
      "padding:" + padding + ";font-family:" + f + ";overflow-wrap:anywhere;",
    ),
    style,
    'width="' + w + '" bgcolor="' + bg + '"',
  );
  const closing =
    p.closing && p.signoff
      ? '<div style="font:15px/24px ' +
        f +
        ';color:#293246;margin-bottom:10px">' +
        esc(p.signoff) +
        "</div>"
      : "";
  if (!banner || thumb || illustrated) return closing + card;
  const top = p.bannerPosition === "top";
  const strip = row(
    '<img alt="" src="' +
      esc(banner) +
      '" width="' +
      w +
      '" style="display:block;width:100%;height:auto;border:0;border-radius:' +
      radius +
      'px">',
    top ? "padding-bottom:5px" : "padding-top:5px",
  );
  return (
    closing +
    table(
      top ? strip + row(card) : row(card) + strip,
      "width:100%;max-width:" + w + "px;",
      'width="' + w + '"',
    )
  );
}

export { esc, digits, safeURL, signature };
