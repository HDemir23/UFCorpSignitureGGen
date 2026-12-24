export function safeURL(s) {
  try {
    const u = new URL(s);
    return u.protocol === "https:" && !u.username && !u.password ? u.href : "";
  } catch {
    return "";
  }
}

// A Drive share link serves an HTML viewer. Only rewrite image fields, never
// ordinary links such as a call-to-action pointing to a Drive document.
export function imageURL(value) {
  const url = safeURL(value);
  if (!url) return "";
  const { origin, pathname, searchParams } = new URL(url);
  if (origin !== "https://drive.google.com") return url;
  const id =
    /^\/file\/(?:u\/\d+\/)?d\/([\w-]+)(?:\/view)?\/?$/.exec(pathname)?.[1] ??
    (["/open", "/uc"].includes(pathname) ? searchParams.get("id") : "");
  return driveImageURL(id);
}

export function driveImageURL(id) {
  return id && /^[\w-]+$/.test(id)
    ? "https://lh3.googleusercontent.com/d/" + id + "=s0"
    : "";
}
