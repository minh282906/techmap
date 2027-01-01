LESSONS["helix"] = [
    ["Dùng Helix", "Using Helix", [
      ["Phím cơ bản", "Basic keys",
        "Chọn trước, làm sau.",
        "Select first, then act.",
        [[`hx main.py       open a file (the command is hx)

i / a            type before / after the selection
Esc              back to normal mode
w, x             select a word, a line
d, c, y, p       delete, change, copy, paste
s                select matches inside the selection
C                add a cursor on the next line
u, U             undo, redo
:w  :q  :wq      save, quit, both`, "", "text"]]],
      ["Bảng lệnh phím cách", "The space menu",
        "Có sẵn những thứ mà editor khác cần plugin.",
        "What other editors need plugins for.",
        [[`space f    find a file
space /    search in the whole project
space s    list functions in this file
space r    rename a symbol everywhere
space a    quick fixes
space k    show documentation
g d        go to definition`, "", "text"]]],
      ["Cài đặt", "Settings",
        "Để ở `~/.config/helix/config.toml`, trên Windows là `%AppData%\\helix\\config.toml`.",
        "Lives in `~/.config/helix/config.toml`, or `%AppData%\\helix\\config.toml` on Windows.",
        [[`theme = "github_dark"

[editor]
line-number = "relative"
bufferline = "multiple"

[editor.cursor-shape]
insert = "bar"

[keys.normal]
C-s = ":w"`, "", "toml"]]]
    ]]
];
