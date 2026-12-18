import type { Meta, StoryObj } from "@storybook/react-vite";
import { Gallery } from "./gallery";

const images = [
  { src: "/imagery/swordsmith.webp", alt: "A smith draws a glowing blade from the forge" },
  { src: "/imagery/watchmaking.webp", alt: "Tweezers set a part into an open watch movement" },
  { src: "/imagery/violin.webp", alt: "A luthier retouches the varnish on a violin scroll" },
  { src: "/imagery/craftsman.png", alt: "A woodworker at his bench under a workshop window" },
  { src: "/imagery/craftsmen.png", alt: "Ink drawing of three makers shaping tools at a stone table" },
  { src: "/imagery/musashi.png", alt: "Ink drawing of a swordsman meditating with his sword across his lap" },
];

const meta = {
  title: "Media/Gallery",
  component: Gallery,
  tags: ["autodocs"],
  args: { images, label: "Project gallery" },
} satisfies Meta<typeof Gallery>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Five thumbnails; the last one says one more picture is in the popup. */
export const Default: Story = {};

/** Every picture shown, no "+N". */
export const AllVisible: Story = {
  args: { images: images.slice(0, 5) },
};

/** A single picture: no previous/next buttons in the popup. */
export const Single: Story = {
  args: { images: images.slice(0, 1) },
};
