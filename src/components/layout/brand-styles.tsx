import { brand } from "@/config/brand";

const toVars = (palette: Record<string, string>) =>
  Object.entries(palette)
    .map(([k, v]) => `--${k.replace(/[A-Z]/g, (m) => `-${m.toLowerCase()}`)}:${v};`)
    .join("");

/** Injects brand colours from src/config/brand.ts as CSS variables. */
export function BrandStyles() {
  const css = `:root{${toVars(brand.colors.light)}color-scheme:light}.dark{${toVars(brand.colors.dark)}color-scheme:dark}`;
  return <style id="brand-tokens" dangerouslySetInnerHTML={{ __html: css }} />;
}
