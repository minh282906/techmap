LESSONS["notepadpp"] = [
    ["Dùng Notepad++", "Using Notepad++", [
      ["Phím tắt hay dùng", "Everyday shortcuts",
        "Chọn theo cột rất tiện khi sửa bảng hoặc log: giữ `Alt` rồi kéo chuột.",
        "Column selection is handy for tables and logs: hold `Alt` and drag.",
        [[`Ctrl+D             duplicate the line
Ctrl+L             cut the line
Ctrl+Shift+Up      move the line up
Ctrl+Q             toggle comment
Ctrl+G             go to line
Ctrl+Shift+F       find in files
Alt+drag           column selection`, "", "text"]]],
      ["Thay hàng loạt bằng regex", "Bulk replace with regex",
        "Mở `Ctrl+H`, chọn Regular expression. `$1`, `$2` là phần khớp trong ngoặc. Ví dụ này đổi ngày từ `31/12/2025` sang `2025-12-31`.",
        "Open `Ctrl+H` and choose Regular expression. `$1` and `$2` are the bracketed matches. This example turns `31/12/2025` into `2025-12-31`.",
        [[`Find what:     (\\d{2})/(\\d{2})/(\\d{4})
Replace with:  $3-$2-$1`, "", "text"]]],
      ["Mở từ dòng lệnh", "Opening from the command line",
        "`-n` nhảy tới dòng, `-ro` mở chỉ đọc. Dùng được trong script hoặc đặt làm editor cho Git.",
        "`-n` jumps to a line and `-ro` opens read-only. Useful in scripts or as the editor for Git.",
        [[`& "C:\\Program Files\\Notepad++\\notepad++.exe" -n42 app.log
git config --global core.editor "'C:/Program Files/Notepad++/notepad++.exe' -multiInst -nosession"`, "", "powershell"]]]
    ]]
];
