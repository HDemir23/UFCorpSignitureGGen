const paths = {
  truck:
    "M4 16.5H1.5v-11H14v11H8m6 0h2m4 0h2.5V12l-3-4H14m3 0v4h5M8 17a2 2 0 1 1-4 0 2 2 0 1 1 4 0m12 0a2 2 0 1 1-4 0 2 2 0 1 1 4 0",
  sprinter:
    "M4 16.5H1.5v-9q0-2 2-2H14q1.5 0 2.4 1.4L19 11l3 1.6.5 3.9H20m-4 0H8M13 6v5h6M8 17a2 2 0 1 1-4 0 2 2 0 1 1 4 0m12 0a2 2 0 1 1-4 0 2 2 0 1 1 4 0",
  user: "M20 21v-2a5 5 0 0 0-5-5H9a5 5 0 0 0-5 5v2 M16 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0",
  palette:
    "M21 12a9 9 0 1 0-9 9c2 0 2.5-1.6 1.7-3-1-1.8 0-3 1.5-3H18q3 0 3-3ZM7 12h.2M9 8h.2M13 6.8h.2M16.5 10h.2",
  down: "m6 9 6 6 6-6",
  reset: "M3 11a9 9 0 1 1 2.3 7M3 5v6h6",
  monitor:
    "M4 3h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2ZM12 17v4M8 21h8",
  mobile:
    "M7.5 2h9A1.5 1.5 0 0 1 18 3.5v17a1.5 1.5 0 0 1-1.5 1.5h-9A1.5 1.5 0 0 1 6 20.5v-17A1.5 1.5 0 0 1 7.5 2ZM11 18.6h2",
  expand: "M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5",
  download: "M12 3v12m-5-5 5 5 5-5M4 15v4a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4",
  copy: "M10 8h9a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-9a2 2 0 0 1-2-2v-9a2 2 0 0 1 2-2ZM15 5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2",
  close: "M6 6l12 12M6 18 18 6",
  check: "m5 12 4.5 4.5L19 7",
  plus: "M12 5v14M5 12h14",
  mail: "M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2ZM2 6l10 7L22 6",
  phone:
    "M21 16v3a2 2 0 0 1-2.2 2A19 19 0 0 1 3 5.2 2 2 0 0 1 5 3h3a2 2 0 0 1 2 1.7l.7 3A2 2 0 0 1 10 10l-1 1a15 15 0 0 0 4 4l1-1a2 2 0 0 1 2.3-.7l3 .7a2 2 0 0 1 1.7 2Z",
  pin: "M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0ZM15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0",
  link: "M10 13a4 4 0 0 0 6 0l4-4a4 4 0 0 0-6-6l-2 2M14 11a4 4 0 0 0-6 0l-4 4a4 4 0 0 0 6 6l2-2",
  none: "M6 6l12 12M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0",
  trash: "M3 6h18M9 6V3h6v3M6 6l1 15h10l1-15M10 10v7m4-7v7",
};
export function icon(key, n = 18) {
  return (
    '<svg width="' +
    n +
    '" height="' +
    n +
    '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="' +
    (key === "check" ? 3 : 1.8) +
    '" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' +
    paths[key] +
    '"/></svg>'
  );
}
