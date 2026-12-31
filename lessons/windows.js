LESSONS["windows"] = [
    ["Windows cho dev", "Windows for developers", [
      ["WSL 2", "WSL 2",
        "WSL chạy Linux thật trong máy ảo nhẹ. Lưu code trong ổ của Linux, vì đọc ghi qua `/mnt/c` chậm hơn nhiều. Giới hạn RAM trong `.wslconfig`.",
        "WSL runs real Linux in a light VM. Keep code on the Linux disk, since access through `/mnt/c` is much slower. Cap memory in `.wslconfig`.",
        [[`wsl --install -d Ubuntu
wsl --list --verbose
wsl --shutdown`, ""],
        [`# %UserProfile%\\.wslconfig
[wsl2]
memory=8GB
networkingMode=mirrored`, ""]]],
      ["Biến môi trường và cổng", "Environment variables and ports",
        "Biến đặt bằng `$env:` chỉ sống trong cửa sổ hiện tại. Đổi PATH lâu dài thì đặt ở mức User rồi mở terminal mới.",
        "Variables set with `$env:` last only for the current window. For a lasting PATH change, set it at the User level and open a new terminal.",
        [[`$env:NODE_ENV = 'development'
$path = [Environment]::GetEnvironmentVariable('Path', 'User')
[Environment]::SetEnvironmentVariable('Path', "$path;C:\\Tools", 'User')

Get-NetTCPConnection -LocalPort 3000 -State Listen | Select-Object OwningProcess
Stop-Process -Id 1234`, ""]]],
      ["Những khác biệt hay gặp", "Common differences",
        "Dòng kết thúc CRLF làm script Linux lỗi, nên commit `.gitattributes`. Đường dẫn dài hơn 260 ký tự cần bật hỗ trợ riêng. Tên file không phân biệt hoa thường, code chạy trên máy bạn có thể lỗi trên Linux.",
        "CRLF line endings break Linux scripts, so commit a `.gitattributes`. Paths over 260 characters need extra support. File names ignore case, so code that works locally may fail on Linux.",
        [[`* text=auto
*.sh text eol=lf
*.bat text eol=crlf`, ""],
        [`git config --global core.longpaths true`, "", "sh"]]]
    ]]
];
