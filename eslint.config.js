import js from "@eslint/js";
import react from "eslint-plugin-react";

export default [
  {
    ignores: ["dist", "node_modules"]
  },
  {
    files: ["**/*.{js,jsx}"],
    ...js.configs.recommended,
    plugins: {
      react
    },
    languageOptions: {
      ecmaVersion: "latest",
      sourceType: "module",
      parserOptions: {
        ecmaFeatures: {
          jsx: true
        }
      },
      globals: {
        document: "readonly",
        IntersectionObserver: "readonly",
        window: "readonly"
      }
    },
    rules: {
      ...js.configs.recommended.rules,
      ...react.configs.flat.recommended.rules,
      "react/prop-types": "off",
      "react/react-in-jsx-scope": "off",
      "react/jsx-uses-react": "off"
    },
    settings: {
      react: {
        version: "detect"
      }
    }
  }
];
