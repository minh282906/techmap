LESSONS["parallels"] = [
    ["Dùng Parallels Desktop", "Using Parallels Desktop", [
      ["Cài Windows", "Installing Windows",
        "Parallels tự tải Windows 11 bản Arm từ Microsoft.",
        "Parallels downloads the Arm version of Windows 11 from Microsoft.",
        [[`File > New > Get Windows 11 from Microsoft
View > Enter Coherence    Windows apps beside Mac apps`, "", "text"]]],
      ["Điều khiển bằng prlctl", "Controlling it with prlctl",
        "Tiện khi cần thử app trên Windows từ script của máy Mac.",
        "Useful for testing on Windows from a Mac script.",
        [[`prlctl list --all
prlctl start "Windows 11"
prlctl snapshot "Windows 11" --name clean
prlctl exec "Windows 11" cmd /c ver
prlctl stop "Windows 11"`, "", "sh"]]]
    ]]
];
