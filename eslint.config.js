import eslint from "@eslint/js";
import { defineConfig, globalIgnores } from "eslint/config";
import configPrettier from "eslint-config-prettier";
import parserTS from "@typescript-eslint/parser";
import pluginAstro from "eslint-plugin-astro";
import tseslint from "typescript-eslint";
import globals from "globals";

/** @type {import('eslint').Linter.Config[]} */
export default defineConfig(
  globalIgnores(["node_modules/*", "dist/*"]),
  eslint.configs.recommended,
  ...tseslint.configs.recommended,
  ...tseslint.configs.recommendedTypeChecked,
  ...tseslint.configs.stylistic,
  ...pluginAstro.configs["flat/recommended"],
  ...pluginAstro.configs["flat/jsx-a11y-recommended"],
  configPrettier,
  {
    languageOptions: {
      globals: {
        ...globals.node,
        ...globals.browser,
      },
      parser: parserTS,
      parserOptions: {
        projectService: true,
        tsconfigRootDir: import.meta.dirname,
      },
    },
  },
  {
    files: ["*.astro"],
    parser: "astro-eslint-parser",
    parserOptions: {
      parser: parserTS,
    },
    rules: {
      "semi-style": ["error", "single"],
    },
  },
  {
    rules: {
      "semi-style": ["error", "last"],
      "@typescript-eslint/no-explicit-any": "off",
      "@typescript-eslint/no-floating-promises": "warn",
      "@typescript-eslint/no-unsafe-argument": "warn",
      "@typescript-eslint/no-misused-promises": "off",
      "@typescript-eslint/array-type": [
        "error",
        {
          default: "generic",
        },
      ],
      "prettier/prettier": ["error", { endOfLine: "auto" }],
    },
  },
);
