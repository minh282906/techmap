LESSONS["zed"] = [
    ["Dùng Zed", "Using Zed", [
      ["Bắt đầu", "Getting started",
        "Zed hiểu TypeScript, Python, Rust, Go qua language server và tự tải về. Có sẵn keymap kiểu VS Code, JetBrains và chế độ Vim.",
        "Zed supports TypeScript, Python, Rust and Go through language servers it downloads itself. It ships VS Code and JetBrains keymaps and a Vim mode.",
        [[`{
  "base_keymap": "VSCode",
  "vim_mode": false,
  "format_on_save": "on",
  "buffer_font_family": "JetBrains Mono",
  "languages": { "Python": { "tab_size": 4 } }
}`, ""]]],
      ["Multibuffer và task", "Multibuffers and tasks",
        "Kết quả tìm kiếm mở trong một buffer gồm nhiều file, sửa trực tiếp ở đó rồi lưu tất cả. Task của dự án để trong `.zed/tasks.json`.",
        "Search results open in one buffer spanning many files; edit there and save them all. Project tasks live in `.zed/tasks.json`.",
        [[`[
  { "label": "test file", "command": "npx vitest run $ZED_FILE" },
  { "label": "dev", "command": "npm run dev", "reveal": "always" }
]`, ""]]],
      ["Từ xa và agent", "Remote work and agents",
        "Mở thư mục trên server qua SSH, giao diện vẫn vẽ ở máy bạn. Agent bên ngoài gắn vào Zed qua Agent Client Protocol.",
        "Open a server folder over SSH while the UI renders locally. External agents connect to Zed through the Agent Client Protocol.",
        [[`zed .
zed ssh://deploy@203.0.113.10/srv/app`, "", "sh"]]]
    ]]
];
