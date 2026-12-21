// Internal links. The private preview is a static export opened from files, so routes become
// "page.html?x=y" there; the real app keeps clean paths.
const preview = process.env.NEXT_PUBLIC_PREVIEW === "1";

export function href(path: string, params?: Record<string, string>) {
  const qs = params ? "?" + new URLSearchParams(params).toString() : "";
  if (!preview) return path + qs;
  const page = path === "/" ? "index" : path.replace(/^\//, "");
  return `${page}.html${qs}`;
}

export const isPreview = preview;

/** Path to a file in /public, relative in the preview. */
export const asset = (p: string) => (preview ? p.replace(/^\//, "") : p);
