import { dirname } from "path";
import { fileURLToPath } from "url";
import { FlatCompat } from "@eslint/eslintrc";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const compat = new FlatCompat({
  baseDirectory: __dirname,
});

const eslintConfig = [
  ...compat.extends("next/core-web-vitals", "next/typescript"),
  {
    // Site content must not depend on the UI that displays it.
    files: ["src/data/**"],
    rules: {
      "no-restricted-imports": [
        "error",
        { patterns: ["@/components/*", "@/app/*", "../components/*", "../app/*"] },
      ],
    },
  },
];

export default eslintConfig;
