LESSONS["eslint"] = [
    ["Dùng ESLint", "Using ESLint", [
      ["Cấu hình", "Configuration",
        "Mỗi mục trong mảng áp dụng cho các file khớp với nó. `ignores` đứng riêng một mục thì bỏ qua cả thư mục.",
        "Each entry in the array applies to the files it matches. An entry with only `ignores` skips whole folders.",
        [[`// eslint.config.js
import js from "@eslint/js";
import globals from "globals";
import { defineConfig } from "eslint/config";

export default defineConfig([
  { ignores: ["dist/"] },
  {
    files: ["**/*.js"],
    plugins: { js },
    extends: ["js/recommended"],
    languageOptions: { globals: globals.browser },
    rules: { eqeqeq: "error", "prefer-const": "warn" },
  },
]);`, ""]]],
      ["Chạy", "Running it",
        "`--max-warnings 0` khiến CI thất bại cả khi chỉ có cảnh báo, để cảnh báo không dồn lại.",
        "`--max-warnings 0` makes CI fail on warnings too, so they don't pile up.",
        [[`npm install --save-dev eslint @eslint/js globals
npx eslint .
npx eslint . --fix
npx eslint . --max-warnings 0`, "", "sh"]]]
    ]]
];
