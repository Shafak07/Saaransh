// .eslintrc.mjs
import { dirname } from "path";
import { fileURLToPath } from "url";
import { FlatCompat } from "@eslint/eslintrc";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const compat = new FlatCompat({ baseDirectory: __dirname });

const eslintConfig = compat.config({
  // Next.js + TypeScript + Prettier base configs
  extends: [
    "next/core-web-vitals",
    "next/typescript",
    "prettier",
    // tailwind plugin recommended config (classic style)
    "plugin:tailwindcss/recommended",
  ],

  // plugin names (compat will resolve them)
  plugins: ["prettier", "tailwindcss"],

  rules: {
    "prettier/prettier": "error",
    "react/no-escape-entities": "off",

    // Optional: example Tailwind rules you may want
    // "tailwindcss/classnames-order": "warn",
    // "tailwindcss/enforces-shorthand": "warn",
  },
});

export default eslintConfig;
