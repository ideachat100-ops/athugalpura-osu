export const basePath =
  process.env.NEXT_PUBLIC_BASE_PATH ??
  (process.env.NODE_ENV === "production" ? "/athugalpura-osu" : "");

export function getAssetPath(src: string): string {
  if (!src.startsWith("/") || src.startsWith("//") || (basePath && src.startsWith(basePath))) {
    return src;
  }
  return `${basePath}${src}`;
}
