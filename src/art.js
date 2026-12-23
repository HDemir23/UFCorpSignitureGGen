// Each print is a live email table. Only the landscape and logo are images.
import { inkOn } from "./appearance.js";

export function artLayout(p, parts, duo) {
  const {
    ac,
    accentText,
    bg,
    txt,
    muted,
    radius,
    name,
    company,
    ids,
    artwork,
    contacts,
    stacked,
    picture,
    creds,
    table,
    row,
    esc,
    size,
  } = parts;
  const small = p.mobile;
  const pad = small ? "15px" : "23px";
  const narrow = 'width="1%"';
  const center = "text-align:center;";
  const right = "text-align:right;";
  const caps =
    "font:bold 11px/1.45 Arial,sans-serif;letter-spacing:1.6px;text-transform:uppercase;";
  const mono = "font:bold 12px/1.5 'Courier New',monospace;";
  const foot = "font:bold 12px/1.5 Arial,sans-serif;color:" + muted + ";";
  const caption = "font-size:" + size(13) + "px;line-height:1.5;";
  const accent = "color:" + accentText + ";";
  const role = esc(p.role.toUpperCase());
  const position = esc(p.position);
  const ink = inkOn(ac);
  const band = "background-color:" + ac + ";color:" + ink + ";";
  const rule = "1px solid " + ac + ";";
  const span = (s, content) =>
    content ? '<span style="' + s + '">' + content + "</span>" : "";
  const join = (...items) => items.filter(Boolean).join(" &nbsp;·&nbsp; ");
  const job = join(span(caps + accent, role), position);
  const art = (style = "") => row(artwork, "line-height:0;" + style);
  const wrap = (rows, padding = "0") => ({ inside: table(rows), padding });
  const sheet = (content) => row(content, "padding:13px " + pad + ";");
  const leftLogo = (mark, content) =>
    duo(mark, content, "padding-right:16px;", "", narrow);
  const rightLogo = (content, mark) =>
    duo(content, mark, "", "padding-left:14px;", "", narrow);
  const legal = ids.join(" · ");
  const identity = table(row(name) + row(job, caption + "padding-top:3px;"));
  switch (p.template) {
    case 19: {
      // Nightwave: offset neon lettering over the skyline, cyan radio dial.
      const sparkle =
        '<span aria-hidden="true" style="color:#ff72c1;letter-spacing:4px;">✦ ✧</span>';
      const wordmark = table(
        row(name, p.background ? "" : "text-shadow:2px 2px #d62991;") +
          row(job, caption + "padding-top:4px;"),
      );
      const dial = table(
        row(sparkle, right + "font-size:19px;") +
          row(company, right + caps + accent + "padding-top:4px;") +
          row(legal, right + mono + "color:" + muted + ";"),
      );
      const header = small
        ? rightLogo(wordmark, picture(60))
        : duo(wordmark, dial, "padding-right:12px;", "", 'width="62%"');
      return wrap(
        sheet(header) +
          art("border-bottom:" + rule) +
          sheet(small ? stacked : leftLogo(picture(73), contacts)) +
          (small ? row(creds(), center + foot + "padding:0 12px 13px;") : ""),
      );
    }
    case 20: {
      // High Noon: sun-bleached ink, motel stars and a sunset horizon.
      const star =
        '<span aria-hidden="true" style="font:24px/1 Georgia,serif;color:#e67126;">✦</span>';
      const heading = table(
        row(name ? star + " &nbsp; " + name + " &nbsp; " + star : "", center) +
          row(job, center + caption + "padding-top:5px;"),
      );
      const mark = picture(small ? 53 : 74);
      return wrap(
        sheet(heading) +
          art("border-top:4px double " + ac + ";") +
          sheet(small ? stacked : rightLogo(contacts, mark)) +
          row(
            small ? leftLogo(mark, creds()) : creds(),
            foot +
              (small ? "" : center) +
              "border-top:" +
              rule +
              "padding:10px " +
              pad +
              ";",
          ),
      );
    }
    case 21: {
      // Ukiyo: a vermilion sun, fine rules and a wide woodblock print.
      const sun =
        '<span aria-hidden="true" style="display:inline-block;vertical-align:middle;width:16px;height:16px;border-radius:50%;background-color:' +
        ac +
        ';"></span>';
      const publisher = (company ? sun + " &nbsp; " : "") + span(caps, company);
      const top = small ? publisher : duo(publisher, legal, "", right + mono);
      const info = table(
        row(name) +
          row(role, caps + accent + "padding-top:7px;") +
          row(position, caption),
      );
      const mark = picture(small ? 58 : 72);
      const body = small
        ? table(
            row(rightLogo(info, mark)) +
              row(stacked, "padding-top:10px;") +
              row(legal, mono + "padding-top:9px;"),
          )
        : duo(
            leftLogo(mark, info),
            stacked,
            "padding-right:12px;",
            "padding-left:17px;border-left:" + rule,
            'width="50%"',
          );
      return wrap(
        row(top, "padding-bottom:12px;") +
          art() +
          row(body, "padding-top:15px;"),
        small ? "15px" : "19px",
      );
    }
    case 22: {
      // Pop Express: halftones, handbill lettering and heavy panel lines.
      const black = "3px solid " + txt + ";";
      const label = span(
        "display:inline-block;background-color:" +
          txt +
          ";color:" +
          bg +
          ";padding:5px 10px;" +
          caps,
        role,
      );
      const head = small
        ? table(row(label) + row(name, "padding-top:6px;"))
        : duo(name, label, "padding-right:11px;", right);
      const mark = picture(small ? 59 : 75);
      const lower = table(
        row(
          position,
          "font-size:" + size(15) + "px;font-weight:bold;padding-bottom:5px;",
        ) + row(contacts),
      );
      const body = small
        ? table(
            row(leftLogo(mark, position)) + row(stacked, "padding-top:7px;"),
          )
        : leftLogo(mark, lower);
      return wrap(
        row(head, band + "padding:12px " + pad + ";border-bottom:" + black) +
          art("border-bottom:" + black) +
          sheet(body) +
          row(
            creds(),
            foot +
              center +
              "border-top:2px solid " +
              txt +
              ";padding:9px 12px;",
          ),
      );
    }
    case 23: {
      // Pacific Club: a landscape postcard with the company seal as postage.
      const stamp = picture(small ? 58 : 73);
      const seal = stamp
        ? '<div style="border:2px dashed ' +
          ac +
          ';padding:5px;">' +
          stamp +
          "</div>"
        : "";
      const imprint = table(
        row(company, caps + accent) + row(legal, mono + "padding-top:2px;"),
      );
      const sender = table(row(identity) + row(imprint, "padding-top:15px;"));
      const postcard = small
        ? table(
            row(rightLogo(identity, seal)) +
              row(stacked, "padding:12px 0;") +
              row(imprint),
          )
        : duo(
            rightLogo(sender, seal),
            stacked,
            "padding-right:18px;",
            "padding-left:19px;border-left:2px dotted " + ac + ";",
            'width="54%"',
          );
      return wrap(
        art("border-bottom:4px double " + ac + ";") +
          row(postcard, "padding-top:15px;"),
        small ? "14px" : "17px",
      );
    }
    case 24: {
      // Northbound: a trail sign with a panoramic lower edge.
      const summit =
        '<span aria-hidden="true" style="font:17px/1 Arial;letter-spacing:-4px;">▲▲▲</span>';
      const mast = duo(
        join(summit, company),
        small ? "" : legal,
        caps,
        right + mono,
      );
      const tag = table(
        row(role, caps + accent) +
          row(name, "padding:4px 0;") +
          row(position, caption),
      );
      const seal = picture(small ? 69 : 84);
      const content = small
        ? table(
            row(leftLogo(seal, tag)) +
              row(stacked, "padding-top:12px;") +
              row(legal, mono + "padding-top:8px;"),
          )
        : duo(
            tag,
            rightLogo(stacked, seal),
            "padding-right:16px;",
            "",
            'width="39%"',
          );
      return wrap(
        row(
          mast,
          band +
            "padding:10px " +
            pad +
            ";border-radius:" +
            radius +
            "px " +
            radius +
            "px 0 0;",
        ) +
          sheet(content) +
          art("border-top:" + rule),
      );
    }
  }
}
