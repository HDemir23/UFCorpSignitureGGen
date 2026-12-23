// Preserve the individual compositions at both email widths, without media queries.
import { inkOn } from "./appearance.js";
import { greeting } from "./designs.js";

export function collectionLayout(p, parts) {
  const {
    ac,
    bg,
    txt,
    accentText,
    muted,
    rule,
    radius,
    name,
    button,
    company,
    ids,
    logo,
    initials,
    picture,
    contacts,
    stacked,
    creds,
    table,
    tr,
    td,
    row,
    esc,
    size,
  } = parts;
  const small = p.mobile;
  const pad = small ? 16 : 24;
  const ink = inkOn(ac);
  const role = esc(p.role.toUpperCase());
  const position = esc(p.position);
  const label = "font:bold 11px/16px Arial,sans-serif;letter-spacing:1.7px;";
  const mono = "font:bold 12px/17px 'Courier New',monospace;";
  const detail =
    "font-size:" + size(13) + "px;line-height:1.45;color:" + muted + ";";
  const foot =
    "font-weight:bold;line-height:1.45;color:" +
    muted +
    ";font-size:" +
    size(12) +
    "px;";
  const duo = (a, b, styA = "", styB = "", attrA = "", attrB = "") =>
    table(
      tr(
        (a ? td(a, "vertical-align:middle;" + styA, attrA) : "") +
          (b ? td(b, "vertical-align:middle;" + styB, attrB) : ""),
      ),
    );
  const block = (content, style) =>
    '<div style="' + style + '">' + content + "</div>";
  const tag = (text, style) =>
    text ? '<span style="' + style + '">' + text + "</span>" : "";
  const together = (...items) => items.filter(Boolean).join(" &nbsp;·&nbsp; ");
  const band = "background-color:" + ac + ";color:" + ink + ";";
  const centered = "text-align:center;";
  const inset = "padding:" + pad + "px;";
  const headerRadius = "border-radius:" + radius + "px " + radius + "px 0 0;";
  const line = "border-top:1px solid " + rule + ";";
  const title = (color = accentText) =>
    together(tag(role, label + "color:" + color + ";"), position);
  const credentials = () => row(creds(), foot + "padding-top:12px;" + line);
  const standard = (inside, padding = "0") => ({
    inside,
    padding,
  });
  switch (p.template) {
    case 11: {
      // A cream holiday card with an evergreen ribbon and a wreath seal.
      const message = esc(greeting(p).trim());
      const ornament = tag("✦", "color:#f5cd79;font:17px/1 Georgia,serif;");
      const ribbon = message
        ? row(
            ornament + " &nbsp; " + message + " &nbsp; " + ornament,
            headerRadius +
              centered +
              "background-color:#103f34;color:#fff9e8;font:italic " +
              size(small ? 20 : 24) +
              "px/1.3 Georgia,serif;padding:11px 10px;border-bottom:3px solid " +
              ac +
              ";",
          )
        : "";
      const seal = picture(small ? 72 : 116);
      const intro = table(
        row(name) + row(title(), detail + "padding-top:5px;"),
      );
      const body = small
        ? table(
            row(duo(seal, intro, "padding-right:14px;", "", 'width="1%"')) +
              row(contacts, "padding-top:12px;"),
          )
        : duo(
            seal,
            table(row(intro) + row(contacts, "padding-top:12px;")),
            "padding-right:22px;",
            "",
            'width="1%"',
          );
      return standard(
        table(
          ribbon +
            row(body, "padding:" + pad + "px " + pad + "px 14px;") +
            row(
              creds(),
              centered +
                foot +
                "border-top:1px solid " +
                ac +
                ";padding:11px 14px;",
            ),
        ),
      );
    }
    case 12: {
      // A midnight toast with separate greeting, identity and contact rows.
      const message = esc(greeting(p).trim());
      const glint = tag(
        "✧ ✦ ✧",
        "font:19px/1 Georgia,serif;letter-spacing:4px;color:" +
          ac +
          ";white-space:nowrap;",
      );
      const headline = message
        ? duo(
            tag(
              message,
              "font:" +
                size(small ? 23 : 32) +
                "px/1.2 Georgia,serif;color:" +
                accentText +
                ";",
            ),
            glint,
            "",
            "text-align:right;padding-left:8px;",
          )
        : "";
      const intro = table(
        row(role, label + "color:" + accentText + ";padding-bottom:4px;") +
          row(name) +
          row(position, detail + "padding-top:4px;"),
      );
      const identity = duo(
        picture(small ? 66 : 86),
        intro,
        "padding-right:15px;",
        "",
        'width="1%"',
      );
      const middle = small
        ? table(row(identity) + row(stacked, "padding-top:12px;"))
        : duo(
            identity,
            stacked,
            "padding-right:14px;",
            "padding-left:18px;" +
              (stacked ? "border-left:1px solid " + rule + ";" : ""),
            'width="52%"',
          );
      return standard(
        table(
          row(headline, "padding-bottom:14px;") +
            row(
              middle,
              (headline
                ? "border-top:1px solid " + ac + ";padding-top:15px;"
                : "") + "padding-bottom:14px;",
            ) +
            credentials(),
        ),
        pad + "px",
      );
    }
    case 6: {
      // A racing wordmark with a stepped finish line.
      const stripes = tag(
        "///",
        "font:italic 900 " +
          size(small ? 23 : 34) +
          "px/1 Arial,sans-serif;letter-spacing:1px;color:" +
          ac +
          ";",
      );
      const mast = duo(
        table(
          row(stripes + " &nbsp;" + name) +
            row(title(), detail + "padding-top:5px;"),
        ),
        picture(small ? 50 : 74),
        "",
        "padding-left:10px;text-align:right;",
        "",
        'width="1%"',
      );
      const track = duo(
        "&nbsp;",
        "&nbsp;",
        band + "font-size:1px;line-height:5px;",
        "background-color:" + txt + ";font-size:1px;line-height:5px;",
        'width="72%"',
      );
      return standard(
        table(
          row(mast, "padding-bottom:15px;") +
            row(track) +
            row(contacts, "padding:12px 0;") +
            credentials(),
        ),
        pad + "px",
      );
    }
    case 7: {
      // Decorative bars stay out of the copied text.
      const bars = [3, 7, 4, 2, 5]
        .map(
          (width, i) =>
            '<span style="display:inline-block;width:' +
            width +
            "px;height:15px;margin-right:3px;border-left:5px double;border-right:" +
            ((i % 3) + 1) +
            'px solid"></span>',
        )
        .join("");
      const code =
        '<span aria-hidden="true" style="white-space:nowrap;font-size:0">' +
        bars +
        "</span>";
      const info = table(
        row(company, mono + "font-size:13px;") +
          row(ids.join(small ? " · " : "<br>"), mono + "padding-top:6px;") +
          row(code, "padding-top:6px;"),
        small ? "" : centered,
      );
      const image = picture(small ? 58 : 78);
      const stub = small
        ? duo(image, info, "padding-right:13px;", "", 'width="1%"')
        : table(row(image, "padding-bottom:10px;") + row(info));
      const cut = "2px dashed " + bg + ";";
      const ticket = table(
        row(
          role,
          mono + "letter-spacing:2.4px;color:" + muted + ";padding-bottom:4px;",
        ) +
          row(name) +
          row(position, detail) +
          row(contacts, "padding-top:13px;") +
          row(button, "padding-top:14px;"),
      );
      const edge = small
        ? headerRadius + "border-bottom:" + cut
        : "border-radius:" +
          radius +
          "px 0 0 " +
          radius +
          "px;border-right:" +
          cut;
      return standard(
        small
          ? table(row(stub, band + inset + edge) + row(ticket, inset))
          : duo(
              stub,
              ticket,
              band + centered + "padding:19px 12px;" + edge,
              "padding:21px 14px 21px 17px;",
              'width="25%"',
            ),
      );
    }
    case 8: {
      // An engraved letterhead, with a seal between two thin rules.
      const hairline = block(
        "&nbsp;",
        "font-size:1px;line-height:1px;background-color:" + ac + ";",
      );
      const mark = picture(small ? 48 : 58);
      const flank = td(hairline, "vertical-align:middle;", 'width="50%"');
      const crest = mark
        ? table(tr(flank + td(mark, "padding:0 18px;") + flank))
        : hairline;
      return standard(
        table(
          row(crest, "padding-bottom:7px;") +
            row(name, centered) +
            row(title(), centered + detail + "padding-top:4px;") +
            row(contacts, "padding:" + (small ? "13px 0" : "14px 22px") + ";") +
            row(creds(), foot + line + centered + "padding-top:11px;"),
        ),
        small ? "17px 21px" : "18px 32px",
      );
    }
    case 9: {
      // A high-contrast route from the sender to the contact column.
      const stops = tag("●", "font-size:13px;color:" + ac + ";");
      const path = table(
        tr(
          td(stops) +
            td(
              block(
                "&nbsp;",
                "font-size:1px;line-height:1px;border-top:1px dashed " +
                  ac +
                  ";",
              ),
              "padding:0 6px;",
              'width="100%"',
            ) +
            td(stops),
        ),
      );
      const identity = table(
        row(
          role,
          mono +
            "color:" +
            accentText +
            ";letter-spacing:2px;padding-bottom:6px;",
        ) +
          row(name) +
          row(position, detail + "padding-top:3px;"),
      );
      const brand = duo(
        picture(47),
        table(
          row(company, foot + "color:" + accentText + ";") +
            row(ids.join(" · "), mono + "color:" + muted + ";font-size:11px;"),
        ),
        "padding-right:11px;",
        "",
        'width="1%"',
      );
      return standard(
        small
          ? table(
              row(identity) +
                row(path, "padding:8px 0;") +
                row(stacked) +
                row(brand, "padding-top:12px;"),
            )
          : duo(
              table(row(identity) + row(path, "padding:15px 0;") + row(brand)),
              stacked,
              "padding-right:24px;",
              "padding-left:23px;border-left:1px solid " + rule + ";",
              'width="48%"',
            ),
        pad + "px",
      );
    }
    case 10: {
      // A cobalt monogram opposite a right-aligned identity.
      const monogram =
        logo === "initials"
          ? ""
          : tag(
              initials,
              "font:normal " +
                size(small ? 39 : 62) +
                "px/1 Georgia,serif;letter-spacing:-3px;white-space:nowrap;",
            );
      const mast = duo(
        monogram,
        table(
          row(name, "color:" + ink + ";") +
            row(
              title(ink),
              "font-size:" + size(13) + "px;padding-top:5px;color:" + ink + ";",
            ),
        ),
        "padding-right:13px;",
        "text-align:right;",
        'width="1%"',
      );
      const mark = picture(small ? 54 : 75);
      const body = small
        ? table(
            row(contacts) +
              row(
                duo(mark, creds(), "padding-right:14px;", foot, 'width="1%"'),
                line + "padding-top:12px;",
              ),
          )
        : table(
            row(
              duo(mark, contacts, "padding-right:20px;", "", 'width="1%"'),
              "padding-bottom:10px;",
            ) + credentials(),
          );
      return standard(
        table(
          row(mast, band + headerRadius + inset) +
            row(body, "padding:14px " + pad + "px 17px;"),
        ),
      );
    }
  }
}
