import type { SEOMeta } from "../types";

export function getSEOMeta(
  title: string,
  description: string,
  url: string,
  ogImage?: string,
): SEOMeta {
  return {
    title: `${title} | Helium Dock`,
    description,
    url: `https://www.heliumdock.com${url}`,
    ogImage: ogImage ?? "/assets/generated/hero-music-bg.dim_1600x900.jpg",
  };
}

export const SITE_NAME = "Helium Dock";
export const SITE_TAGLINE =
  "Play Online Instruments, Learn Easily, Practice Daily";
export const SITE_URL = "https://www.heliumdock.com";
