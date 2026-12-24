import { readdirSync, readFileSync } from "node:fs";
import { sep } from "node:path";
import { assets } from "../src/assets.js";
import { contactFields, iconKey, pngSets } from "../src/icon-sets.js";
import { localIcons } from "../src/contact-icons.js";
import {
  scenes,
  sceneKey,
  usesArtwork,
  backdropURL,
  localScene,
  localLogo,
  logoGifs,
  originalLogoGifs,
  vehicleLogoGifs,
  logoKey,
  imageURL,
} from "../src/scenes.js";
import test from "node:test";
import assert from "node:assert/strict";
import { signature, safeURL } from "../src/signatures.js";
import { teamProfile } from "../src/profile.js";
import {
  collection,
  designs,
  holidays,
  featured,
  artCollection,
  artScenes,
  backdrops,
  fleetCollection,
} from "../src/designs.js";
import { standalone } from "../scripts/team.js";
import { personal } from "../src/personal.js";

const example = {
  ...teamProfile,
  name: "Example User",
  role: "Dispatcher",
  position: "Dispatch Coordinator",
  email: "example@example.org",
  direct: "+1 (312) 555-0111",
  office: "+1 (312) 555-0123",
  ext: "x216",
  address: "Example St\nChicago",
};
for (const [template, [label]] of designs.entries()) {
  for (const mobile of [false, true]) {
    test(label + " / " + (mobile ? "mobile" : "desktop"), () => {
      const profile = { ...example, template, mobile };
      const html = signature(profile);
      assert.ok(html.length < 10000);
      assert.match(html, /href="tel:\+13125550123;ext=216"/);
      assert.match(html, /href="tel:\+13125550111"/);
      assert.match(html, /href="mailto:example@example.org"/);
      assert.match(html, /maps.google.com\/\?q=Example%20St%2C%20Chicago/);
      assert.doesNotMatch(html, /<img[^>]*src="(?!https:\/\/)/);
      assert.equal(html.match(/<a href=/g).length, 4);
      assert.doesNotMatch(
        signature({
          ...profile,
          logo: "none",
          icons: false,
          artBanners: { [template]: "none" },
        }),
        /<img/,
      );
      assert.doesNotMatch(
        signature({
          ...profile,
          email: "",
          office: "",
          direct: "",
          address: "",
        }),
        /href=/,
      );
      assert.doesNotMatch(signature(profile, true, true), /href=/);
      assert.match(
        html,
        new RegExp("max-width:" + (mobile ? 345 : 670) + "px"),
      );
    });
  }
}
test("Waybill uses the public logo and keeps the extension together in mail", () => {
  const profile = {
    ...example,
    template: 7,
    contactStyle: "outline",
    closing: true,
    font: "Verdana",
    textSize: 0.9,
  };
  const preview = signature(profile, true);
  const mail = signature(profile);
  assert.ok(preview.includes('src="' + assets.official[0] + '"'));
  assert.ok(mail.includes('src="' + assets.official[1] + '"'));
  assert.doesNotMatch(
    mail,
    /official\.png|localhost|127\.0\.0\.1|blob:|data:image/,
  );
  assert.match(mail, /ext\.&nbsp;216/);
  assert.match(mail, /href="tel:\+13125550123;ext=216"/);
  assert.ok(mail.length < 7000);
});
test("HTML escaping and logo validation", () => {
  assert.equal(safeURL("javascript:alert(1)"), "");
  assert.equal(safeURL("https://test:pw@example.org/"), "");
  assert.equal(
    safeURL("https://example.org/a.png"),
    "https://example.org/a.png",
  );
  assert.match(
    signature({ ...example, name: "<script>&" }),
    /&lt;script&gt;&amp;/,
  );
});
test("Each bundled image has its own direct Drive link", () => {
  const files = readdirSync("public", { recursive: true })
    .filter((file) => /\.(gif|jpg|png)$/i.test(file))
    .map((file) => file.split(sep).join("/"));
  const pairs = Object.values(assets);
  assert.deepEqual(pairs.map(([file]) => file).sort(), files.sort());
  assert.equal(new Set(pairs.map(([, url]) => url)).size, files.length);
  for (const [file, url] of pairs) {
    assert.match(
      url,
      /^https:\/\/lh3\.googleusercontent\.com\/d\/[\w-]+=s0$/,
      file,
    );
    assert.equal(imageURL(url), url, file);
  }
});

test("team HTML embeds preview assets, keeps mail URLs and excludes personal fields", async () => {
  const doc = await standalone();
  assert.ok(doc.includes("data:image/gif;base64,"));
  assert.ok(doc.includes("data:image/jpeg;base64,"));
  assert.ok(!doc.includes("/src/"));
  const linked = new Set(
    doc.match(/https:\/\/lh3\.googleusercontent\.com\/d\/[\w-]+=s0/g),
  );
  assert.deepEqual(
    linked,
    new Set(Object.values(assets).map(([, url]) => url)),
  );
  for (const v of [personal.email, personal.direct, personal.name].filter(
    Boolean,
  ))
    assert.ok(!doc.includes(v));
});

test("The five added templates have independent desktop and mobile layouts", () => {
  assert.deepEqual(collection, [6, 7, 8, 9, 10]);
  for (const mobile of [true, false]) {
    const layouts = collection.map((template) => {
      const html = signature({
        ...example,
        template,
        mobile,
        background: "#ffffff",
        accent: "#171717",
        radius: 8,
      });
      assert.match(html, /United Fleet Corp/);
      assert.match(html, /Example User/);
      assert.match(html, /Dispatch Coordinator/);
      assert.match(html, /DISPATCHER/);
      assert.match(html, /USDOT: 3982601/);
      return html.replace(/ style="[^"]*"/g, "");
    });
    assert.equal(new Set(layouts).size, 5);
  }
});

test("Customized styles, initials, button and banner export together", () => {
  for (const template of [
    ...collection,
    ...fleetCollection,
    ...artCollection,
  ]) {
    const profile = {
      ...example,
      template,
      logo: "initials",
      textSize: 1.1,
      radius: 20,
      contactStyle: "labels",
      accent: "#ddee44",
      background: "#091623",
      font: "Verdana",
      nameStyle: "italic",
      action: true,
      actionLabel: "Quote & <book>",
      actionUrl: "https://example.org/a?b=c&d=e",
      banner: "custom",
      artBanners: { [template]: "custom" },
      bannerPosition: "top",
      bannerUrls: { custom: "https://example.org/art.gif?one=1&two=2" },
    };
    const html = signature(profile);
    assert.ok(html.length < 9900);
    for (const expected of [
      'bgcolor="#091623"',
      "border-radius:20px",
      "font-style:italic",
      "Verdana",
      ">EU</span>",
      "Quote &amp; &lt;book&gt;",
      'href="https://example.org/a?b=c&amp;d=e"',
      'src="https://example.org/art.gif?one=1&amp;two=2"',
    ])
      assert.ok(html.includes(expected), expected);
    assert.ok(html.indexOf("art.gif") < html.indexOf("Example User"));
    assert.doesNotMatch(signature(profile, true, true), /href=|art\.gif/);
    assert.doesNotMatch(html, /data:|undefined|NaN|<script/);
  }
});

test("Only safe links and validated colors can enter the signature", () => {
  const bad = "javascript:alert(1)";
  const html = signature({
    ...example,
    action: true,
    actionUrl: bad,
    actionLabel: "Unsafe",
    banner: "custom",
    bannerUrls: { custom: bad },
    background: '"><script>bad',
    accent: "red;position:fixed",
  });
  assert.doesNotMatch(html, /javascript:|Unsafe|<script|position:fixed/);
  assert.doesNotMatch(
    signature({ ...example, logo: "none", contactStyle: "plain" }),
    /<img/,
  );
});

test("Bundled strips preview offline and only hosted links enter Gmail HTML", () => {
  for (const banner of Object.keys(scenes)) {
    const profile = { ...example, banner };
    assert.equal(localScene(profile), !assets[banner][1]);
    const gif = readFileSync("public/" + assets[banner][0]);
    assert.equal(gif.subarray(0, 6).toString(), "GIF89a");
    assert.ok(gif.includes(Buffer.from("NETSCAPE2.0")));
    assert.ok(gif.length < 600000);
    const data = "data:image/gif;base64," + gif.toString("base64");
    assert.ok(signature(profile, true).includes('src="' + banner + '.gif"'));
    assert.doesNotMatch(signature(profile), /src="(?!https:)|data:image/);
    assert.ok(
      signature(profile, false, false, { banner: data }).includes(data),
    );
    const linked = {
      ...profile,
      bannerUrls: { [banner]: "https://example.org/" + banner + ".gif" },
    };
    assert.equal(localScene(linked), false);
    const exported = signature(linked);
    assert.ok(
      exported.indexOf("https://example.org/" + banner + ".gif") >
        exported.indexOf("Example User"),
    );
  }
});

test("All strips and animated logos export together without manual links", () => {
  const banners = Object.keys(scenes);
  const logos = Object.keys(logoGifs);
  for (const mobile of [false, true]) {
    for (const banner of banners) {
      for (const logo of logos) {
        const profile = {
          ...example,
          mobile,
          template: 7,
          banner,
          logo,
          contactStyle: "outline",
        };
        assert.equal(localScene(profile), false);
        assert.equal(localLogo(profile), false);
        const html = signature(profile);
        assert.deepEqual(
          [...html.matchAll(/<img[^>]*src="([^"]+)"/g)].map(
            (match) => match[1],
          ),
          [assets[logo][1], assets[banner][1]],
        );
        assert.doesNotMatch(
          html,
          /data:image|blob:|drive\.google\.com\/file|localhost/,
        );
        assert.ok(html.length < 10000);
        const preview = signature(profile, true);
        assert.ok(preview.includes('src="' + assets[logo][0] + '"'));
        assert.ok(preview.includes('src="' + assets[banner][0] + '"'));
      }
    }
  }
});

test("Drive sharing links are converted only for images and can override defaults", () => {
  const share =
    "https://drive.google.com/file/d/Example-id_123/view?usp=drive_link";
  const expected = "https://lh3.googleusercontent.com/d/Example-id_123=s0";
  assert.equal(imageURL(share), expected);
  assert.equal(
    imageURL("https://drive.google.com/open?id=Example-id_123"),
    expected,
  );
  assert.equal(
    imageURL("https://drive.google.com/drive/folders/Example-id_123"),
    "",
  );
  assert.equal(
    imageURL("http://drive.google.com/file/d/Example-id_123/view"),
    "",
  );
  assert.equal(
    imageURL("https://example.org/test.gif"),
    "https://example.org/test.gif",
  );
  const profile = {
    ...example,
    logo: "orbit",
    logoGifUrls: { orbit: share },
    banner: "village",
    bannerUrls: { village: share },
    action: true,
    actionLabel: "Open",
    actionUrl: share,
  };
  for (const local of [false, true]) {
    const html = signature(profile, local);
    assert.equal(html.split('src="' + expected + '"').length, 3);
    assert.ok(html.includes('href="' + share + '"'));
  }
  assert.ok(
    signature({ ...example, logo: "custom", logoUrl: share }).includes(
      expected,
    ),
  );
});

test("Holiday cards store independent greetings and honor the profile logo", () => {
  for (const template of [11, 12]) {
    const p = { ...example, template };
    assert.ok(featured.includes(template));
    assert.ok(signature(p).includes(holidays[template].greeting));
    assert.equal(logoKey(p), holidays[template].logo);
    const greetings = { 11: "Merry <holidays>!", 12: "New year & new roads" };
    const card = signature({ ...p, greetings, logo: "none", icons: false });
    assert.ok(
      card.includes(
        template === 11
          ? "Merry &lt;holidays&gt;!"
          : "New year &amp; new roads",
      ),
    );
    assert.doesNotMatch(card, /<img/);
    assert.ok(
      !signature({ ...p, greetings: { [template]: "" } }).includes(
        holidays[template].greeting,
      ),
    );
    assert.ok(
      signature({ ...p, logo: "official" }, true).includes("official.png"),
    );
  }
});

test("Logo animations support all cards with static Gmail and reduced-motion fallbacks", () => {
  for (const logo of Object.keys(logoGifs)) {
    const gif = readFileSync("public/" + assets[logo][0]);
    assert.equal(gif.subarray(0, 6).toString(), "GIF89a");
    assert.ok(gif.includes(Buffer.from("NETSCAPE2.0")));
    assert.ok(gif.length < 600000);
    const p = { ...example, logo, icons: false, banner: "village" };
    for (let template = 0; template < designs.length; template++) {
      const variant = { ...p, template, artVehicle: "truck" };
      assert.ok(signature(variant, true).includes('src="' + logo + '.gif"'));
      assert.ok(signature(variant, true, true).includes(logo + "-still.png"));
      assert.ok(
        signature(variant).includes(assets[logo][1] || assets.official[1]),
      );
      assert.doesNotMatch(
        signature(variant),
        /src="(?!https:)|data:image|blob:/,
      );
    }
    const still = signature(p, true, false, { reduced: true });
    assert.ok(
      still.includes("village-still.png") &&
        still.includes(logo + "-still.png"),
    );
    const data = "data:image/gif;base64," + gif.toString("base64");
    const scene =
      "data:image/gif;base64," +
      readFileSync("public/village.gif").toString("base64");
    const downloaded = signature(p, false, false, {
      logo: data,
      banner: scene,
    });
    assert.ok(downloaded.includes(data) && downloaded.includes(scene));
    assert.equal(localLogo(p), !assets[logo][1]);
    const linked = {
      ...p,
      logoGifUrls: { [logo]: "https://example.org/mark.gif?a=1&b=2" },
      bannerUrls: { village: "https://example.org/snow.gif" },
    };
    assert.equal(localLogo(linked), false);
    const html = signature(linked);
    assert.ok(
      html.includes("mark.gif?a=1&amp;b=2") && html.includes("snow.gif"),
    );
    const invalid = signature({
      ...p,
      logoGifUrls: { [logo]: "javascript:alert(1)" },
    });
    assert.doesNotMatch(invalid, /javascript:/);
    assert.ok(invalid.includes(assets.official[1]));
  }
});

test("Default Gmail markup leaves room for paste formatting and caps displayed logo heights", () => {
  for (const [template] of designs.entries())
    for (const mobile of [false, true]) {
      const p = { ...example, template, mobile, size: 1.15 };
      const html = signature(p);
      assert.ok(html.length < 6000);
      for (const [, height] of html.matchAll(/<img[^>]*height="(\d+)"/g))
        assert.ok(Number(height) <= 100);
    }
  for (const key of [...Object.keys(scenes), ...Object.keys(logoGifs)]) {
    const gif = readFileSync("public/" + assets[key][0]);
    assert.ok(gif.readUInt16LE(6) <= 1000 && gif.readUInt16LE(8) <= 100);
  }
});
test("Short format keeps links, names, credentials and greetings without images", () => {
  for (const [template] of designs.entries()) {
    const p = {
      ...example,
      template,
      banner: "village",
      logo: "holly",
      action: true,
      actionUrl: "https://example.org/book",
      actionLabel: "Contact <us>",
      closing: true,
    };
    const html = signature(p, false, false, { compact: true });
    assert.ok(html.length < 1400);
    assert.doesNotMatch(html, /<img|<table|data:|blob:/);
    assert.match(html, /Contact &lt;us&gt;/);
    for (const str of [
      "tel:+13125550123;ext=216",
      "tel:+13125550111",
      "mailto:example@example.org",
      "maps.google.com",
      "https://example.org/book",
      "Example User",
      "1491592",
      "Best regards,",
    ])
      assert.ok(html.includes(str), str);
    if (holidays[template])
      assert.ok(html.includes(holidays[template].greeting));
  }
});

test("Every PNG icon set exports the four matching images on desktop and mobile", () => {
  for (const contactStyle of ["icons", ...Object.keys(pngSets)]) {
    for (const mobile of [false, true]) {
      const profile = { ...example, contactStyle, mobile, logo: "none" };
      assert.deepEqual(localIcons(profile), []);
      const images = Object.keys(contactFields).map(
        (field) => assets[iconKey(contactStyle, field)],
      );
      for (const local of [true, false]) {
        const html = signature(profile, local);
        assert.deepEqual(
          [...html.matchAll(/<img[^>]*src="([^"]+)"/g)].map((m) => m[1]),
          images.map((pair) => pair[local ? 0 : 1]),
        );
      }
    }
  }
});

test("Each contact set applies to all four links together and survives mobile export", () => {
  const marks = {
    symbols: ["☎", "✆", "✉", "⌖"],
    circle: ["☎", "✆", "✉", "⌖"],
    square: ["☎", "✆", "✉", "⌖"],
    colors: ["☎", "✆", "✉", "⌖"],
    outline: ["T", "D", "@", "A"],
    emoji: ["📞", "📱", "📧", "📍"],
  };
  for (const mobile of [true, false])
    for (const [template] of designs.entries()) {
      const results = new Set();
      for (const [contactStyle, glyphs] of Object.entries(marks)) {
        const profile = {
          ...example,
          template,
          mobile,
          contactStyle,
          logo: "none",
          artBanners: { [template]: "none" },
        };
        const html = signature(profile);
        assert.equal(html.match(/<a href=/g).length, 4);
        assert.equal(
          html.match(
            /<span aria-hidden="true" style="display:inline-block;text-align:center;width:19px/g,
          ).length,
          4,
        );
        for (const glyph of glyphs)
          assert.ok(html.includes(">" + glyph), contactStyle + " " + glyph);
        assert.doesNotMatch(html, /<img|<svg|data:image/);
        assert.ok(html.length < 7000);
        assert.doesNotMatch(
          signature({
            ...profile,
            office: "",
            direct: "",
            email: "",
            address: "",
          }),
          /width:19px;font:/,
        );
        results.add(html);
      }
      assert.equal(results.size, 6);
    }
});

test("Original emblem animations keep the same truck and link with either vehicle", () => {
  for (const logo of Object.keys(originalLogoGifs)) {
    const url = "https://example.org/" + logo + ".gif";
    const still = readFileSync("public/" + assets[logo + "Still"][0]);
    assert.deepEqual(
      [still.readUInt32BE(16), still.readUInt32BE(20)],
      [100, 100],
    );
    for (const vehicle of ["truck", "sprinter"]) {
      const p = { ...example, logo, vehicle, banner: "pacific" };
      const prefix = vehicle === "truck" ? "" : "sprinter-";
      const preview = signature(p, true);
      assert.ok(preview.includes('src="' + logo + '.gif"'));
      assert.ok(preview.includes('src="' + prefix + 'pacific.gif"'));
      const reduced = signature(p, true, false, { reduced: true });
      assert.ok(reduced.includes('src="' + logo + '-still.png"'));
      const linked = { ...p, logoGifUrls: { [logo]: url } };
      assert.equal(localLogo(linked), false);
      assert.ok(signature(linked).includes(url));
      assert.ok(
        signature({ ...linked, logo: "official" }, true).includes(
          "official.png",
        ),
      );
    }
  }
});

test("Sprinter strips and logos animate locally and never reuse truck links", () => {
  const van = { ...example, vehicle: "sprinter", contactStyle: "symbols" };
  for (const key of [...Object.keys(scenes), ...Object.keys(vehicleLogoGifs)]) {
    const gif = readFileSync("public/" + assets["sprinter-" + key][0]);
    assert.equal(gif.subarray(0, 6).toString(), "GIF89a");
    assert.ok(gif.includes(Buffer.from("NETSCAPE2.0")));
    assert.ok(gif.length < 600000);
    assert.deepEqual(
      [gif.readUInt16LE(6), gif.readUInt16LE(8)],
      Object.hasOwn(scenes, key) ? [670, 92] : [100, 100],
    );
    assert.ok(
      readFileSync("public/" + assets["sprinter-" + key + "Still"][0]).length >
        0,
    );
  }
  for (const logo of Object.keys(vehicleLogoGifs))
    for (const banner of Object.keys(scenes)) {
      const profile = {
        ...van,
        logo,
        banner,
        logoGifUrls: { [logo]: "https://example.org/truck-logo.gif" },
        bannerUrls: { [banner]: "https://example.org/truck-road.gif" },
      };
      const preview = signature(profile, true);
      assert.ok(preview.includes("sprinter-" + banner + ".gif"));
      assert.ok(preview.includes("sprinter-" + logo + ".gif"));
      const still = signature(profile, true, false, { reduced: true });
      assert.ok(still.includes("sprinter-" + banner + "-still.png"));
      assert.ok(still.includes("sprinter-" + logo + "-still.png"));
      const gmail = signature(profile);
      assert.doesNotMatch(gmail, /truck-|src="(?!https:)|blob:|data:image/);
      for (const key of [banner, logo]) {
        assert.ok(gmail.includes(assets["sprinter-" + key][1]));
        assert.ok(!gmail.includes(assets[key][1]));
      }
    }
});

test("Vehicle choice separates Drive overrides, preserves custom media and resolves holiday logos", () => {
  const profile = {
    ...example,
    vehicle: "sprinter",
    template: 11,
    logo: "auto",
    banner: "village",
    logoGifUrls: {
      "sprinter-holly": "https://drive.google.com/file/d/vanLogo123/view",
      holly: "https://example.org/truck-logo.gif",
    },
    bannerUrls: {
      "sprinter-village": "https://drive.google.com/file/d/vanScene123/view",
      village: "https://example.org/truck-scene.gif",
    },
  };
  assert.equal(localLogo(profile), false);
  assert.equal(localScene(profile), false);
  for (const mobile of [true, false]) {
    const html = signature({ ...profile, mobile });
    assert.match(html, /vanLogo123=s0/);
    assert.match(html, /vanScene123=s0/);
    assert.doesNotMatch(html, /truck-|drive\.google\.com|data:image/);
    assert.ok(html.length < 10000);
  }
  const truck = signature({ ...profile, vehicle: "truck" });
  assert.match(truck, /truck-logo.gif/);
  assert.match(truck, /truck-scene.gif/);
  assert.equal(signature({ ...profile, vehicle: undefined }), truck);
  const custom = signature({
    ...profile,
    logo: "custom",
    logoUrl: "https://example.org/brand.png",
    banner: "custom",
    bannerUrls: { custom: "https://example.org/my-road.gif" },
  });
  assert.match(custom, /my-road.gif/);
  assert.match(custom, /brand.png/);
});

test("Illustrations follow the vehicle and can be suppressed and restored per template", () => {
  for (const [id, scene] of Object.entries(artScenes)) {
    const template = Number(id);
    const defaults = { ...example, template };
    assert.ok(
      signature(defaults, true).includes('src="sprinter-' + scene + '.gif"'),
    );
    assert.ok(signature(defaults, true).includes('src="official.png"'));
    assert.ok(
      signature({ ...defaults, logo: "pulse" }, true).includes(
        'src="sprinter-pulse.gif"',
      ),
    );
    for (const vehicle of ["truck", "sprinter"]) {
      const key = (vehicle === "sprinter" ? "sprinter-" : "") + scene;
      const p = {
        ...example,
        template,
        artVehicle: vehicle,
        banner: "chicago",
      };
      assert.equal(sceneKey(p), scene);
      assert.equal(usesArtwork(p), true);
      assert.equal(localScene(p), !assets[key][1]);
      assert.ok(signature(p, true).includes(assets[key][0]));
      assert.ok(signature(p, true, true).includes(assets[key + "Still"][0]));
      assert.ok(
        signature(p, true, false, { reduced: true }).includes(
          assets[key + "Still"][0],
        ),
      );
      assert.ok(signature(p).includes('src="' + assets[key][1] + '"'));
      const linked = {
        ...p,
        bannerUrls: { [key]: "https://example.org/scene.gif" },
      };
      assert.equal(signature(linked).match(/scene\.gif/g).length, 1);
      const disabled = { ...p, artBanners: { [template]: "none" } };
      assert.equal(usesArtwork(disabled), false);
      assert.doesNotMatch(signature(disabled, true), /\.gif/);
      assert.equal(sceneKey({ ...disabled, template: 6 }), "chicago");
      assert.equal(
        usesArtwork({ ...disabled, artBanners: { [template]: "" } }),
        true,
      );
    }
  }
});

test("Posters preserve names and links when mail hides images, and only use safe remote backgrounds on the clipboard", () => {
  for (const [id, original] of Object.entries(backdrops)) {
    const p = { ...example, template: Number(id) };
    const key = "sprinter-" + original;
    const previous = {
      ...p,
      originalPosters: { [original]: true },
      backdropUrls: { [key]: "https://example.org/van.jpg" },
    };
    assert.equal(backdropURL(previous, true), assets[original][0]);
    assert.ok(
      signature(previous).includes('background="' + assets[original][1] + '"'),
    );
    assert.doesNotMatch(signature(previous), /van\.jpg/);
    assert.equal(
      readFileSync("public/" + assets[key][0]).readUInt16BE(),
      0xffd8,
    );
    assert.ok(
      signature(p, true).includes('background="' + assets[key][0] + '"'),
    );
    assert.ok(signature(p).includes('background="' + assets[key][1] + '"'));
    assert.doesNotMatch(signature(p), /blob:|data:image/);
    const embedded = signature(p, false, false, {
      backdrop: "data:image/jpeg;base64,abcd",
    });
    assert.match(embedded, /background="data:image\/jpeg;base64,abcd"/);
    const linked = {
      ...p,
      backdropUrls: { [key]: "https://example.org/poster.jpg?a=b&c=d" },
    };
    const html = signature(linked);
    assert.match(
      html,
      / background="https:\/\/example.org\/poster.jpg\?a=b&amp;c=d"/,
    );
    assert.match(html, /Example User/);
    assert.equal(html.match(/<a href=/g).length, 4);
    assert.doesNotMatch(
      signature(linked, false, false, { compact: true }),
      /background=|poster\.jpg/,
    );
    assert.equal(
      backdropURL({ ...p, backdropUrls: { [key]: "javascript:alert(1)" } }),
      "",
    );
  }
});
