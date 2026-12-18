/** Background images for media rows, in the order RowStack uses them. */
const rowImages = [
  "/imagery/swordsmith.webp",
  "/imagery/craftsmen.png",
  "/imagery/violin.webp",
  "/imagery/watchmaking.webp",
  "/imagery/musashi.png",
  "/imagery/craftsman.png",
];

/** The row images without the one the page already shows (its banner), so it is not repeated. */
const rowImagesExcept = (shown: string): string[] => rowImages.filter((image) => image !== shown);

/** Pictures with their descriptions, for galleries (a work's gallery when it has none of its own). */
const galleryImages: Array<{ src: string; alt: string }> = [
  { src: "/imagery/swordsmith.webp", alt: "A smith draws a glowing blade from the forge" },
  { src: "/imagery/watchmaking.webp", alt: "Tweezers set a part into an open watch movement" },
  { src: "/imagery/violin.webp", alt: "A luthier retouches the varnish on a violin scroll" },
  { src: "/imagery/craftsman.png", alt: "A woodworker at his bench under a workshop window" },
  { src: "/imagery/craftsmen.png", alt: "Ink drawing of three makers shaping tools at a stone table" },
  { src: "/imagery/musashi.png", alt: "Ink drawing of a swordsman meditating with his sword across his lap" },
];

export { galleryImages, rowImages, rowImagesExcept };
