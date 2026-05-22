export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function sitePath(href: string) {
  if (!BASE_PATH || href.startsWith("http://") || href.startsWith("https://") || href.startsWith("#")) {
    return href;
  }

  if (href === "/") return BASE_PATH;
  return `${BASE_PATH}${href.startsWith("/") ? href : `/${href}`}`;
}
