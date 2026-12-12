import type { CSSProperties } from "react";
import { getImageProps } from "next/image";

/** URL of `src` resized and re-encoded by Next's image optimiser. */
function optimizedUrl(src: string, width: number) {
  const { props } = getImageProps({ src, alt: "", width, height: width });
  // srcSet is "url 1x, url 2x"; the 1x candidate is exactly `width` wide.
  return props.srcSet?.split(", ")[0]?.split(" ")[0] ?? props.src;
}

/**
 * Style for a CSS background photo, used with the `pv-bg` class.
 * Phones get a ~1080px WebP instead of the full-size original (some are
 * 1.8 MB PNGs), tablets and desktops a 1920px one. Card and detail page use
 * the same URLs, so the shared-element morph between them stays instant.
 */
export function bgImageStyle(src: string): CSSProperties {
  return {
    "--bg-sm": `url("${optimizedUrl(src, 1080)}")`,
    "--bg-lg": `url("${optimizedUrl(src, 1920)}")`,
  } as CSSProperties;
}
