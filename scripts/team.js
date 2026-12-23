import { build } from "esbuild";
import { readFileSync } from "node:fs";
import { assets } from "../src/assets.js";

export const teamFile = "United-Fleet-Studio.html";
const read = (file) => readFileSync(file, "utf8");
const dataUri = (file, type) =>
  "data:" +
  type +
  ";base64," +
  readFileSync("public/" + file).toString("base64");

export async function standalone() {
  const embedded = Object.fromEntries(
    Object.entries(assets).map(([key, [file, url]]) => {
      const ext = file.split(".").pop();
      return [
        key,
        [dataUri(file, ext === "jpg" ? "image/jpeg" : "image/" + ext), url],
      ];
    }),
  );
  const result = await build({
    entryPoints: ["src/studio.js"],
    bundle: true,
    write: false,
    format: "iife",
    minify: true,
    define: { "import.meta.env.MODE": '"team"' },
    plugins: [
      {
        name: "standalone-assets",
        setup(b) {
          b.onLoad({ filter: /[\\/]personal\.js$/ }, () => ({
            contents: "export const personal = {}",
          }));
          b.onLoad({ filter: /[\\/]assets\.js$/ }, () => ({
            contents: "export const assets = " + JSON.stringify(embedded),
          }));
        },
      },
    ],
  });
  const js = result.outputFiles[0].text.replace(/<\/script/gi, "<\\/script");
  const css = read("src/studio.css").replace(
    /url\(["']?\/(inter\d+\.woff)["']?\)/g,
    (_, file) => "url(" + dataUri(file, "font/woff") + ")",
  );
  const html = read("index.html")
    .replace(
      /<link\s+rel="stylesheet"\s+href="\/src\/studio.css"\s*\/?>/,
      () =>
        "<style>/*" +
        read("public/Inter-LICENSE.txt") +
        "\n" +
        read("public/icons/Phosphor-LICENSE.txt") +
        "*/\n" +
        css +
        "</style>",
    )
    .replace(
      /<script type="module" src="\/src\/studio.js"><\/script>/,
      () => "<script>" + js + "</script>",
    );
  if (
    html.includes("/src/") ||
    !html.includes("data:font/woff") ||
    !html.includes("data:image/gif")
  )
    throw Error("Standalone assets were not inlined");
  return html;
}
