// Hydration and the loader can start in either order.
let complete: (failed: number) => void;
export const galleryReady = new Promise<number>(resolve => { complete = resolve; });

export function reportGalleryReady(failed: number) {
  complete(failed);
}
