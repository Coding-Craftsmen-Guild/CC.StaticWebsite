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

export { rowImages, rowImagesExcept };
