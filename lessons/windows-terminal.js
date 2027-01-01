LESSONS["windows-terminal"] = [
    ["Dùng Windows Terminal", "Using Windows Terminal", [
      ["Phím tắt", "Shortcuts",
        "Chia ô rồi di chuyển giữa các ô bằng Alt và phím mũi tên.",
        "Split the window, then move between panes with Alt and the arrow keys.",
        [[`Ctrl + Shift + T       new tab
Alt + Shift + D        split the pane
Alt + arrow keys       move between panes
Ctrl + Shift + W       close the pane
Ctrl + Shift + P       search all commands`, "", "text"]]],
      ["Mở sẵn bố cục làm việc", "Opening a ready layout",
        "`wt` mở nhiều tab, nhiều ô trong một lệnh. Trong PowerShell, dấu chấm phẩy phải có dấu huyền đứng trước.",
        "`wt` opens several tabs and panes in one command. In PowerShell, put a backtick before each semicolon.",
        [[`wt -d C:\\code\\shop \`; split-pane -V -d C:\\code\\shop\\api \`; new-tab -p Ubuntu`, "", "powershell"]]],
      ["Sửa file cấu hình", "Editing the settings file",
        "`defaults` áp dụng cho mọi shell.",
        "`defaults` applies to every shell.",
        [[`{
  "profiles": {
    "defaults": {
      "font": { "face": "Cascadia Code", "size": 12 },
      "colorScheme": "One Half Dark"
    }
  }
}`, "", "json"]]]
    ]]
];
