LESSONS["winget"] = [
    ["Dùng WinGet", "Using WinGet", [
      ["Cài và cập nhật", "Installing and updating",
        "Cài theo `--id` cùng `-e` để khớp chính xác, tránh nhầm gói trùng tên.",
        "Install by `--id` with `-e` for an exact match, so a similar name isn't picked by mistake.",
        [[`winget search vscode
winget install -e --id Microsoft.VisualStudioCode
winget list --upgrade-available
winget upgrade --all
winget uninstall -e --id Microsoft.VisualStudioCode`, ""]]],
      ["Chuyển máy", "Moving to a new PC",
        "Xuất danh sách ứng dụng ra JSON rồi nhập lại ở máy mới. App không có trong kho sẽ được báo khi xuất.",
        "Export your apps to JSON and import them on a new PC. Apps missing from the source are reported during export.",
        [[`winget export -o apps.json
winget import -i apps.json --accept-package-agreements --accept-source-agreements`, ""]]],
      ["Cấu hình máy dev", "Configuring a dev machine",
        "`winget configure` đọc file YAML mô tả cả phần mềm lẫn thiết lập Windows. Đọc kỹ file từ người khác trước khi chạy vì nó có quyền sửa hệ thống.",
        "`winget configure` reads a YAML file describing software and Windows settings. Read files from other people first, since they can change your system.",
        [[`winget configure show dev.winget
winget configure -f dev.winget
winget pin add --id OpenJS.NodeJS.LTS`, ""]]]
    ]]
];
