import js from "@eslint/js";
import eslintConfigPrettier from "eslint-config-prettier";
import tseslint from "typescript-eslint";
import pluginReactHooks from "eslint-plugin-react-hooks";
import pluginReact from "eslint-plugin-react";
import jsxA11y from "eslint-plugin-jsx-a11y";
import globals from "globals";
import { config as baseConfig } from "./base.js";

/**
 * A custom ESLint configuration for libraries that use React.
 *
 * @type {import("eslint").Linter.Config[]} */
export const config = [
  ...baseConfig,
  js.configs.recommended,
  eslintConfigPrettier,
  ...tseslint.configs.recommended,
  pluginReact.configs.flat.recommended,
  jsxA11y.flatConfigs.recommended,
  {
    languageOptions: {
      ...pluginReact.configs.flat.recommended.languageOptions,
      globals: {
        ...globals.serviceworker,
        ...globals.browser,
      },
    },
  },
  {
    plugins: {
      "react-hooks": pluginReactHooks,
    },
    settings: { react: { version: "detect" } },
    rules: {
      ...pluginReactHooks.configs.recommended.rules,
      // React scope no longer necessary with new JSX transform.
      "react/react-in-jsx-scope": "off",
      // TypeScript interfaces replace runtime prop-types validation.
      "react/prop-types": "off",
      // CLAUDE.md: Never add style={{}} inline styles
      "react/forbid-dom-props": ["warn", { forbid: ["style"] }],
    },
  },
  {
    // CLAUDE.md: Never use export default in packages/ui — scoped to src files only
    // (excludes eslint.config.mjs and other config files which must use default export)
    files: ["**/src/**/*.tsx", "**/src/**/*.ts"],
    rules: {
      "no-restricted-syntax": [
        "error",
        {
          selector: "ExportDefaultDeclaration",
          message:
            "Default exports are not allowed. Use named exports and re-export via index.ts.",
        },
      ],
    },
  },
  {
    // CLAUDE.md: cn() is the only allowed class merging method.
    // Ban direct imports of tailwind-merge and clsx inside component files.
    files: ["**/components/**/*.tsx", "**/components/**/*.ts"],
    rules: {
      "no-restricted-imports": [
        "error",
        {
          paths: [
            {
              name: "tailwind-merge",
              message: "Use cn() from '../../lib/utils' instead of twMerge directly.",
            },
            {
              name: "clsx",
              message: "Use cn() from '../../lib/utils' instead of clsx directly.",
            },
          ],
        },
      ],
    },
  },
];
