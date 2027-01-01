LESSONS["biome"] = [
    ["Dùng Biome", "Using Biome", [
      ["Cài và chạy", "Installing and running",
        "`--write` sửa luôn những chỗ an toàn.",
        "`--write` applies the safe fixes.",
        [[`npm install --save-dev --save-exact @biomejs/biome
npx @biomejs/biome init
npx @biomejs/biome check --write`, "", "sh"]]],
      ["Cấu hình", "Configuration",
        "File `biome.json` ở thư mục gốc.",
        "`biome.json` sits in the project root.",
        [[`{
  "vcs": { "enabled": true, "clientKind": "git", "useIgnoreFile": true },
  "formatter": { "indentStyle": "space", "indentWidth": 2 },
  "linter": {
    "rules": {
      "recommended": true,
      "suspicious": { "noExplicitAny": "error" }
    }
  }
}`, "", "json"]]],
      ["Chuyển từ công cụ cũ và chạy trong CI", "Migrating and running in CI",
        "Xem lại quy tắc nào chưa có bên Biome trước khi gỡ ESLint.",
        "See which rules Biome lacks before removing ESLint.",
        [[`npx @biomejs/biome migrate eslint --write
npx @biomejs/biome migrate prettier --write

# in CI: reports only, never edits
npx @biomejs/biome ci`, "", "sh"]]]
    ]]
];
