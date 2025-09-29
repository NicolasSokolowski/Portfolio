import js from "@eslint/js";
import typescriptEslint from "@typescript-eslint/eslint-plugin";
import prettier from "eslint-plugin-prettier";
import globals from "globals";
import reactHooks from "eslint-plugin-react-hooks";
import reactRefresh from "eslint-plugin-react-refresh";
import tailwindcss from "eslint-plugin-tailwindcss";
import { FlatCompat } from "@eslint/eslintrc";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const compat = new FlatCompat({
  baseDirectory: __dirname,
  recommendedConfig: js.configs.recommended,
  allConfig: js.configs.all
});

export default [
  ...compat.extends(
    "eslint:recommended",
    "plugin:@typescript-eslint/recommended",
    "prettier"
  ),

  {
    plugins: {
      "@typescript-eslint": typescriptEslint,
      prettier,
      "react-hooks": reactHooks,
      "react-refresh": reactRefresh,
      tailwindcss
    },

    ignores: ["node_modules/", "dist/"],

    languageOptions: {
      globals: globals.browser
    },

    rules: {
      "prettier/prettier": "error",

      "comma-dangle": ["error", "never"],
      "no-console": ["error", { allow: ["error", "info", "warn"] }],
      "@typescript-eslint/no-unused-vars": [
        "warn",
        {
          vars: "all",
          args: "none",
          ignoreRestSiblings: true
        }
      ],

      ...reactHooks.configs.recommended.rules,
      ...tailwindcss.configs.recommended.rules,

      // React refresh
      "react-refresh/only-export-components": [
        "warn",
        { allowConstantExport: true }
      ]
    }
  }
];
