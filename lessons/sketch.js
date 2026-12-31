LESSONS["sketch"] = [
    ["Dùng Sketch", "Using Sketch", [
      ["Symbol và thư viện", "Symbols and libraries",
        "Symbol là bản gốc dùng lại nhiều nơi, sửa một chỗ là mọi instance đổi theo. Đặt tên có dấu `/` để gom nhóm trong menu. Đưa file chứa symbol thành Library thì các file khác dùng chung được.",
        "A symbol is an original reused in many places, so one edit updates every instance. Names with `/` are grouped in menus. Turn the file holding them into a Library to share them across documents.",
        [[`Button/Primary/Default
Button/Primary/Hover
Button/Secondary/Default
Icon/24/Search`, "", "text"]]],
      ["Bên trong file .sketch", "Inside a .sketch file",
        "File `.sketch` là một file ZIP chứa JSON. Giải nén ra là đọc được tên trang, layer và màu bằng script, không cần mở app.",
        "A `.sketch` file is a ZIP of JSON. Unzip it and a script can read pages, layers and colours without opening the app.",
        [[`unzip -q design.sketch -d design
ls design                 # document.json, meta.json, user.json, pages/ ...
jq -r '.name' design/pages/*.json`, "", "sh"]]],
      ["Xuất ảnh bằng dòng lệnh", "Exporting from the command line",
        "`sketchtool` nằm sẵn trong app, xuất được mọi layer đã đánh dấu Exportable. Đưa vào script để bộ icon trong code luôn khớp với bản thiết kế.",
        "`sketchtool` ships inside the app and exports every layer marked Exportable. Put it in a script so the icons in your code always match the design.",
        [[`/Applications/Sketch.app/Contents/MacOS/sketchtool export layers icons.sketch \\
  --output=./src/icons --formats=svg`, "", "sh"]]]
    ]]
];
