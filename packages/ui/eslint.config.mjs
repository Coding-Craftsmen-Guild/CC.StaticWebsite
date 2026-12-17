import { config } from "@repo/eslint-config/react-internal";

/** @type {import("eslint").Linter.Config[]} */
export default [
  { ignores: ["storybook-static/**"] },
  ...config,
  {
    // CSF3: a story file's default export is its Meta.
    files: ["**/*.stories.tsx"],
    rules: { "no-restricted-syntax": "off" },
  },
];
