import type { Decorator, Preview } from "@storybook/react-vite";

import "./storybook.css";

type Theme = "dark" | "light";

/* Mirrors apps/web/app/layout.tsx: data-theme on <html>, antialiased body. */
const withTheme: Decorator = (Story, context) => {
  const theme: Theme = context.globals.theme === "light" ? "light" : "dark";
  document.documentElement.dataset.theme = theme;
  document.body.classList.add("antialiased", "bg-background", "text-foreground");
  return <Story />;
};

const preview: Preview = {
  tags: ["autodocs"],
  decorators: [withTheme],
  globalTypes: {
    theme: {
      description: "Site theme",
      toolbar: {
        title: "Theme",
        icon: "mirror",
        items: [
          { value: "dark", title: "Dark (default)" },
          { value: "light", title: "Light" },
        ],
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: { theme: "dark" },
  parameters: {
    layout: "padded",
    backgrounds: { disable: true },
    controls: { expanded: true },
    a11y: { test: "error" },
  },
};

export default preview;
