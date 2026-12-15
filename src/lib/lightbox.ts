// The full-size image view shared by every picture on the site. Kept out of the
// component file so a page can open the lightbox without importing the UI module.

export type Zoomed = { src: string; label: string } | null;

let emit: (z: Zoomed) => void = () => {};

/** Open the full-size view. Safe to call before <Lightbox /> has mounted. */
export const openLightbox = (src: string, label: string) => emit({ src, label });

/** Subscribe the mounted <Lightbox /> to open requests. Returns an unsubscribe. */
export function onLightboxChange(fn: (z: Zoomed) => void) {
  emit = fn;
  return () => {
    emit = () => {};
  };
}
