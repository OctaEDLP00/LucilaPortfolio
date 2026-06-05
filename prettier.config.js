export default {
  semi: false,
  printWidth: 120,
  singleQuote: true,
  quoteProps: "as-needed",
  proseWrap: "preserve",
  tabWidth: 2,
  useTabs: false,
  arrowParens: "avoid",
  endOfLine: "lf",
  singleAttributePerLine: false,
  experimentalTernaries: true,
  trailingComma: "all",
  plugins: ["prettier-plugin-tailwindcss", "prettier-plugin-astro"],
  overrides: [
    {
      files: "*.svg",
      options: {
        parser: "html",
        singleAttributePerLine: true,
        singleQuote: true,
        printWidth: 100,
      },
    },
    {
      files: "*.json",
      options: {
        parser: "json",
      },
    },
  ],
};
