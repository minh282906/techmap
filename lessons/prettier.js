LESSONS["prettier"] = [
    ["Dùng Prettier", "Using Prettier", [
      ["Cài và chạy", "Install and run",
        "`--write` sửa file, `--check` chỉ báo file nào chưa đúng nên hợp với CI.",
        "`--write` changes files; `--check` only reports which ones are off, which suits CI.",
        [[`npm install --save-dev --save-exact prettier
npx prettier . --write
npx prettier . --check`, "", "sh"]]],
      ["Cấu hình", "Configuration",
        "Để file `.prettierrc` ở gốc dự án, editor và CI sẽ dùng chung. Chỉ ghi những gì khác mặc định.",
        "Put `.prettierrc` in the project root so the editor and CI share it. List only what differs from the defaults.",
        [[`{
  "printWidth": 100,
  "singleQuote": true,
  "overrides": [
    { "files": "*.md", "options": { "proseWrap": "preserve" } }
  ]
}`, ""]]]
    ]]
];
