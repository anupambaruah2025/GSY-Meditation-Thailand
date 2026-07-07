/**
 * GitHub Pages serves project sites under a repo-name subpath
 * (e.g. /GSY-Meditation-Thailand/), unlike Vercel or local dev which serve
 * from the root. NEXT_PUBLIC_BASE_PATH is only set during the Pages build
 * (see package.json's build:pages script), so local dev and any future
 * root-domain deploy are unaffected.
 */
export const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

export function withBase(path: string) {
  if (!basePath) return path;
  return `${basePath}${path}`;
}
