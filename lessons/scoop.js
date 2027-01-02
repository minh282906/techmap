LESSONS["scoop"] = [
    ["Dùng Scoop", "Using Scoop", [
      ["Cài Scoop", "Installing Scoop",
        "Chạy trong PowerShell thường. Dòng đầu cho phép chạy script đã tải về, chỉ với tài khoản của bạn.",
        "Run in a normal PowerShell window. The first line allows downloaded scripts, for your account only.",
        [[`Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
Invoke-RestMethod -Uri https://get.scoop.sh | Invoke-Expression`, "", "powershell"]]],
      ["Cài, cập nhật, gỡ", "Installing, updating, removing",
        "`scoop update` không kèm tên chỉ cập nhật Scoop và danh sách phần mềm.",
        "`scoop update` without a name only updates Scoop and its list of software.",
        [[`scoop search ripgrep
scoop install ripgrep
scoop list
scoop update
scoop update ripgrep
scoop uninstall ripgrep`, "", "powershell"]]],
      ["Thêm bucket", "Adding a bucket",
        "`extras` chứa những app không thuộc kho chính, nhiều app có cửa sổ nằm ở đây.",
        "`extras` holds apps outside the main bucket, including many with a window.",
        [[`scoop bucket add extras
scoop bucket list`, "", "powershell"]]]
    ]]
];
