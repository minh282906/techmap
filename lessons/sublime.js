LESSONS["sublime"] = [
    ["Dùng Sublime Text", "Using Sublime Text", [
      ["Di chuyển và nhiều con trỏ", "Navigation and multiple cursors",
        "Goto Anything nhảy tới file, dòng, ký hiệu trong cùng một ô. Trên macOS thay `Ctrl` bằng `Cmd`.",
        "Goto Anything jumps to files, lines and symbols from one box. On macOS use `Cmd` instead of `Ctrl`.",
        [[`Ctrl+P             file      name:42  line      name@main  symbol
Ctrl+D             select the next match
Alt+F3             select every match (Windows, Linux)
Ctrl+Shift+L       one cursor per selected line`, "", "text"]]],
      ["Package và cấu hình", "Packages and settings",
        "Cài Package Control trước, sau đó thêm LSP cho gợi ý code. Cài đặt là JSON, bên trái mặc định, bên phải của bạn.",
        "Install Package Control first, then add LSP for code intelligence. Settings are JSON: defaults on the left, yours on the right.",
        [[`{
  "font_size": 12,
  "tab_size": 2,
  "translate_tabs_to_spaces": true,
  "trim_trailing_white_space_on_save": "all",
  "ensure_newline_at_eof_on_save": true
}`, ""]]],
      ["Build system", "Build systems",
        "`Ctrl+B` chạy file hiện tại theo build system, `file_regex` cho phép bấm vào dòng lỗi.",
        "`Ctrl+B` runs the current file through a build system, and `file_regex` makes error lines clickable.",
        [[`{
  "cmd": ["python", "-u", "$file"],
  "file_regex": "^[ ]*File \\"(...*?)\\", line ([0-9]*)",
  "selector": "source.python"
}`, ""]]]
    ]]
];
