LESSONS["ripgrep"] = [
    ["Dùng ripgrep", "Using ripgrep", [
      ["Tìm cơ bản", "Basic searches",
        "Tìm đệ quy, tự bỏ qua file trong `.gitignore`, file ẩn và file nhị phân. `-F` coi mẫu là chữ thường, không phải regex.",
        "It searches recursively and skips `.gitignore`d, hidden and binary files. `-F` treats the pattern as literal text.",
        [[`rg "useState" src
rg -i -w "todo"
rg -F "price * (1 + tax)"
rg -n -C 3 "throw new Error"`, "", "sh"]]],
      ["Lọc file", "Filtering files",
        "`-t` chọn theo loại, `-g` theo mẫu, thêm `!` để loại trừ. `-uuu` tắt mọi bộ lọc khi không tìm ra thứ chắc chắn có.",
        "`-t` picks a file type and `-g` a pattern, with `!` to exclude. `-uuu` turns all filtering off when something you know exists isn't found.",
        [[`rg "SELECT" -t py -g '!tests/**'
rg -l "deprecated" | wc -l
rg --files -g '*.env*' --hidden`, "", "sh"]]],
      ["Thay thế và regex", "Replacing and regex",
        "`-r` chỉ đổi phần in ra, không sửa file. Muốn sửa thì nối với `sed`. Lookaround cần `-P`, tìm qua nhiều dòng cần `-U`.",
        "`-r` changes only the output, not the files. Pipe into `sed` to edit. Lookarounds need `-P` and multi-line matches need `-U`.",
        [[`rg "getUser\\((\\w+)\\)" -r 'fetchUser($1)'
rg -l "getUser" | xargs sed -i 's/getUser/fetchUser/g'
rg -U "try \\{\\s*\\}"`, "", "sh"]]]
    ]]
];
