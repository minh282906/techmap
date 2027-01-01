LESSONS["wsl"] = [
    ["Dùng WSL", "Using WSL", [
      ["Cài đặt", "Installing",
        "Mở PowerShell bằng quyền quản trị, cài xong khởi động lại máy. Không chọn gì thì được Ubuntu.",
        "Open PowerShell as administrator, then restart when it finishes. The default is Ubuntu.",
        [[`wsl --install
wsl --list --online
wsl --install -d Debian
wsl --list --verbose`, "", "powershell"]]],
      ["Để code đúng chỗ", "Keeping code in the right place",
        "Thư mục nhà của Linux nhanh hơn `/mnt/c` nhiều lần. `explorer.exe .` mở nó trong Windows.",
        "The Linux home folder is many times faster than `/mnt/c`. `explorer.exe .` opens it in Windows.",
        [[`cd ~ && mkdir -p code && cd code
git clone https://github.com/example/shop.git
cd shop
code .
explorer.exe .`, "", "sh"]]],
      ["Giới hạn RAM và sao lưu", "Capping memory and backing up",
        "Lưu file dưới đây thành `.wslconfig` trong thư mục người dùng Windows rồi tắt WSL để áp dụng.",
        "Save this as `.wslconfig` in your Windows user folder, then shut WSL down to apply it.",
        [[`[wsl2]
memory=6GB
processors=4`, "", "text"],
        [`wsl --shutdown
wsl --export Ubuntu D:\\backup\\ubuntu.tar
wsl --import Ubuntu2 D:\\wsl\\ubuntu2 D:\\backup\\ubuntu.tar`, "", "powershell"]]]
    ]]
];
