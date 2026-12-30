import astro from "eslint-plugin-astro";
import reactHooks from "eslint-plugin-react-hooks";
import { defineConfig, globalIgnores } from "eslint/config";
import tseslint from "typescript-eslint";

export default defineConfig([
  globalIgnores(["dist/", ".astro/", "test-results/", "playwright-report/"]),
  tseslint.configs.recommended,
  astro.configs.recommended,
  {
    files: ["**/*.tsx"],
    extends: [reactHooks.configs.flat.recommended],
  },
  {
    // Site content must not depend on the UI that displays it.
    files: ["src/data/**"],
    rules: {
      "no-restricted-imports": [
        "error",
        {
          patterns: ["components", "layouts", "pages"].flatMap((dir) => [
            `@/${dir}/*`,
            `../${dir}/*`,
          ]),
        },
      ],
    },
  },
]);
