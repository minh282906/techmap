LESSONS["ghostty"] = [
    ["Dùng Ghostty", "Using Ghostty", [
      ["Cấu hình", "Configuration",
        "Mỗi dòng một cài đặt. Không có file này Ghostty vẫn chạy tốt.",
        "One setting per line. Ghostty also runs fine without this file.",
        [[`# ~/.config/ghostty/config
font-family = JetBrains Mono
font-size = 14
window-padding-x = 8
keybind = ctrl+shift+enter=new_split:right`, "", "text"]]],
      ["Xem theme và phím có sẵn", "Listing themes and keys",
        "Danh sách theme cho xem trước ngay trong terminal.",
        "The theme list previews each one in the terminal.",
        [[`ghostty +list-themes
ghostty +list-keybinds
ghostty +show-config`, "", "sh"]]],
      ["SSH báo terminal lạ", "When SSH doesn't know the terminal",
        "Server chưa biết `xterm-ghostty`. Đặt tên quen hơn cho riêng lần nối đó, hoặc chép mô tả sang server.",
        "The server doesn't know `xterm-ghostty`. Use a familiar name for that connection, or copy the description over.",
        [[`TERM=xterm-256color ssh user@example.com
infocmp -x xterm-ghostty | ssh user@example.com -- tic -x -`, "", "sh"]]]
    ]]
];
