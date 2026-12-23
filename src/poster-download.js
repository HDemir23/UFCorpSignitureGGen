// A browser can paint the same email tables to a still image. Inline the
// pictures first so the SVG has no dependencies when it reaches the canvas.
export async function embeddedImage(src, mime) {
  if (src.startsWith("data:image/")) return src;
  const response = await fetch(src);
  const blob = await response.blob();
  if (
    !response.ok ||
    !blob.type.startsWith("image/") ||
    (mime && blob.type !== mime)
  )
    throw Error("Image unavailable");
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(blob);
  });
}

export async function posterPNG(preview) {
  const width = preview.offsetWidth;
  const height = preview.offsetHeight;
  const clone = preview.cloneNode(true);
  clone.style.cssText = "width:" + width + "px;text-align:left;";
  // Match the studio's border-box sizing, including the padded table cells.
  for (const el of clone.querySelectorAll("*"))
    el.style.boxSizing = "border-box";
  await Promise.all(
    Array.from(
      clone.querySelectorAll("img,td[background]"),
      async (element) => {
        const attr = element.tagName === "IMG" ? "src" : "background";
        const data = await embeddedImage(element.getAttribute(attr));
        element.setAttribute(attr, data);
      },
    ),
  );
  const canvas = document.createElement("canvas");
  canvas.width = width * 2;
  canvas.height = height * 2;
  const markup = new XMLSerializer().serializeToString(clone);
  const svg =
    '<svg xmlns="http://www.w3.org/2000/svg" width="' +
    canvas.width +
    '" height="' +
    canvas.height +
    '" viewBox="0 0 ' +
    width +
    " " +
    height +
    '"><foreignObject width="100%" height="100%">' +
    markup +
    "</foreignObject></svg>";
  const image = new Image();
  image.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
  await image.decode();
  canvas.getContext("2d").drawImage(image, 0, 0);
  return new Promise((resolve, reject) =>
    canvas.toBlob((blob) =>
      blob ? resolve(blob) : reject(Error("PNG unavailable")),
    ),
  );
}
