LESSONS["chocolatey"] = [
    ["Dùng choco", "Using choco", [
      ["Cài và cập nhật", "Installing and updating",
        "Mở PowerShell bằng quyền quản trị. `-y` là đồng ý sẵn mọi câu hỏi.",
        "Open PowerShell as administrator. `-y` answers yes to every prompt.",
        [[`choco search nodejs
choco install git nodejs-lts vscode -y
choco outdated
choco upgrade all -y`, "", "powershell"]]],
      ["Dựng máy mới từ một file", "Setting up a machine from one file",
        "Xuất danh sách ở máy cũ, cài lại ở máy mới.",
        "Export the list on the old machine and install it on the new one.",
        [[`choco export packages.config
choco install packages.config -y`, "", "powershell"],
        [`<?xml version="1.0" encoding="utf-8"?>
<packages>
  <package id="git" />
  <package id="nodejs-lts" />
</packages>`, "", "xml"]]],
      ["Giữ nguyên một phiên bản", "Holding a version",
        "`pin` để lệnh cập nhật chung bỏ qua gói này.",
        "`pin` makes a general upgrade skip that package.",
        [[`choco install python --version=3.13.1 -y
choco pin add --name=python
choco pin list`, "", "powershell"]]]
    ]]
];
