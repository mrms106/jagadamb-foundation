// Points each photo to the copy of the right size in public/photos.
// The copies are made by scripts/make-photos.mjs.
export default function photoLoader({ src, width }) {
  const name = src.match(/\/([^/.]+)\.[^/]+$/)?.[1];
  return `/photos/${name}-${width}.webp`;
}
