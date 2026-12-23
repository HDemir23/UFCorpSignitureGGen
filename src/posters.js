// Each masthead has a matching solid ink/paper pair for mail without pictures.
// Use the table cell's background attribute to keep URLs out of CSS strings.
export function posterLayout(p, parts, duo) {
  const {
    backdrop,
    ac,
    txt,
    muted,
    accentText,
    radius,
    name,
    picture,
    company,
    ids,
    contacts,
    creds,
    esc,
    table,
    row,
    tr,
    td,
  } = parts;
  const small = p.mobile;
  const gap = small ? "14px" : "21px";
  const role = esc(p.role.toUpperCase());
  const position = esc(p.position);
  const legal = ids.join(" · ");
  const narrow = 'width="1%"';
  const caps =
    "font:bold 11px/1.45 Arial,sans-serif;letter-spacing:1.5px;text-transform:uppercase;";
  const fine = "font:bold 12px/1.5 Arial,sans-serif;color:" + muted + ";";
  const pad = "padding:13px " + gap + ";";
  const mono = "font:bold 12px/1.5 'Courier New',monospace;";
  const mark = picture(small ? 56 : 72);
  const label = (text, style) =>
    text ? '<span style="' + style + '">' + text + "</span>" : "";
  const job = [
    label(
      role,
      caps + "color:" + (p.template === 27 ? "#821d4b" : accentText) + ";",
    ),
    position,
  ]
    .filter(Boolean)
    .join(" &nbsp;·&nbsp; ");
  const details = (content) => row(content, pad);
  const signature = (...rows) => ({
    inside: table(rows.join("")),
    padding: "0",
  });
  const foot = (content, style = "") =>
    row(content, fine + "padding:9px " + gap + ";" + style);

  function poster(content, paper, color, space) {
    const height = backdrop ? (small ? 132 : 240) : 0;
    const attr =
      'bgcolor="' +
      paper +
      '"' +
      (backdrop
        ? ' background="' + esc(backdrop) + '" height="' + height + '"'
        : "");
    const side = small ? 13 : 25;
    const style =
      "box-sizing:border-box;color:" +
      color +
      ";background-color:" +
      paper +
      ";background-position:center;background-repeat:no-repeat;background-size:100% auto;border-radius:" +
      radius +
      "px " +
      radius +
      "px 0 0;vertical-align:middle;padding:" +
      (small ? 10 : 19) +
      "px " +
      (backdrop ? space + "%" : side + "px") +
      " " +
      (small ? 10 : 19) +
      "px " +
      side +
      "px;";
    return tr(td(content || "&nbsp;", style, attr));
  }
  switch (p.template) {
    case 25: {
      const mast = table(
        row(company, caps + "color:#ffc052;") +
          row(legal, mono + "color:#d6e0e6;"),
      );
      const heading = table(
        (small
          ? ""
          : row(
              duo(mark, mast, "padding-right:13px;", "", narrow),
              "padding-bottom:16px;",
            )) +
          row(name, "text-shadow:0 2px 6px #06111d;") +
          row(role, caps + "color:#ffc052;padding-top:6px;") +
          (small ? "" : row(position, "font-size:14px;")),
      );
      return signature(
        poster(heading, "#04131c", "#ffffff", 46),
        small
          ? details(
              duo(
                mark,
                table(row(position) + row(creds(), fine)),
                "padding-right:12px;",
                "",
                narrow,
              ),
            )
          : "",
        row(contacts, pad + "border-top:2px solid " + ac + ";"),
      );
    }
    case 26: {
      const title = table(
        (small
          ? ""
          : row(company, caps + "color:#1a4a42;padding-bottom:8px;")) +
          row(name, "text-shadow:1px 2px #ffebbc;") +
          (small
            ? ""
            : row(
                "✦ &nbsp; ✦ &nbsp; ✦",
                "padding-top:9px;color:#b23914;font-size:16px;",
              )),
      );
      const byline = table(
        row(job, "font-size:14px;") +
          row(
            small ? creds() : legal,
            mono + "padding-top:5px;color:" + muted + ";",
          ),
      );
      return signature(
        poster(title, "#ffe9bb", "#a72f13", small ? 66 : 59),
        details(duo(byline, mark, "padding-right:13px;", "", "", narrow)),
        row(contacts, pad + "border-top:4px double " + ac + ";"),
      );
    }
    case 27: {
      const sky = table(
        row(
          "✦ &nbsp; ✧ &nbsp; ✦",
          "color:#ffd2dd;font-size:18px;padding-bottom:7px;",
        ) +
          row(name, "text-shadow:0 2px 4px #152168;") +
          (small ? "" : row(role, caps + "color:#ffe6ef;padding-top:8px;")),
      );
      const stripe = duo(
        small ? job : position,
        small ? "" : legal,
        "font-weight:bold;",
        "text-align:right;" + mono,
      );
      const body = table(
        row(contacts) +
          row(
            small ? creds() : company,
            caps + "padding-top:8px;color:" + accentText + ";",
          ),
      );
      return signature(
        poster(sky, "#121c69", "#fff7e4", 64),
        row(
          stripe,
          "padding:9px " + gap + ";background-color:#ffd1df;color:#172167;",
        ),
        details(duo(mark, body, "padding-right:16px;", "", narrow)),
      );
    }
    case 28: {
      const tag = label(
        role,
        caps +
          "display:inline-block;background-color:#11182b;color:#fff9cf;padding:4px 7px;",
      );
      const type = table(
        row(name, "text-shadow:2px 2px 0 #fffeeb;") +
          (small ? "" : row(tag, "padding-top:9px;")),
      );
      const byline = table(
        row(small ? job : position, "font-weight:bold;font-size:15px;") +
          row(contacts, "padding-top:4px;"),
      );
      return signature(
        poster(type, "#ffdc17", "#11182b", 66),
        row(
          duo(mark, byline, "padding-right:16px;", "", narrow),
          pad + "border-top:4px solid " + txt + ";",
        ),
        foot(creds(), "text-align:center;border-top:2px solid " + ac + ";"),
      );
    }
  }
}
