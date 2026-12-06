export const cn = (...c: (string | false | null | undefined)[]) => c.filter(Boolean).join(" ");
export const isShot = () => typeof document !== "undefined" && document.documentElement.hasAttribute("data-shot");
/* files in /public sit under the GitHub Pages base path */
export const asset = (p: string) => `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${p}`;
