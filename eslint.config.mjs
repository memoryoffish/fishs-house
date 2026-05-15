import nextConfig from "eslint-config-next";
import prettier from "eslint-config-prettier";

export default [
  ...nextConfig,
  prettier,
  {
    rules: {
      "no-console": ["warn", { allow: ["warn", "error"] }],
    },
  },
];
