LESSONS["msys2"] = [
    ["Dùng MSYS2", "Using MSYS2", [
      ["Cài GCC", "Installing GCC",
        "Cài MSYS2 xong, mở biểu tượng MSYS2 UCRT64 rồi gõ.",
        "After installing MSYS2, open the MSYS2 UCRT64 shortcut and type.",
        [[`pacman -Syu
pacman -S --needed mingw-w64-ucrt-x86_64-toolchain
gcc --version`, "", "sh"]]],
      ["Cho VS Code thấy GCC", "Letting VS Code find GCC",
        "VS Code chỉ là nơi gõ, nó gọi `gcc` qua PATH. Thêm xong phải đóng hẳn VS Code rồi mở lại. Nếu `gcc --version` ra bản cũ, `where.exe gcc` chỉ ra bản nào đang đứng trước trong PATH, ví dụ bản kèm Strawberry Perl.",
        "VS Code is only where you type; it calls `gcc` through PATH. Close VS Code fully and reopen it afterwards. If `gcc --version` shows an old version, `where.exe gcc` tells you which one comes first in PATH, such as the copy bundled with Strawberry Perl.",
        [[`$bin = "C:\\msys64\\ucrt64\\bin"
$old = [Environment]::GetEnvironmentVariable("Path", "User")
[Environment]::SetEnvironmentVariable("Path", "$old;$bin", "User")

# in a new terminal
gcc --version
where.exe gcc`, "", "powershell"]]],
      ["Chạy code C", "Running C code",
        "Hai lệnh này là đủ. Extension Code Runner chỉ gõ hộ bạn, vẫn cần GCC. Extension C/C++ của Microsoft thêm gợi ý và gỡ lỗi.",
        "These two commands are enough. The Code Runner extension only types them for you and still needs GCC. Microsoft's C/C++ extension adds suggestions and debugging.",
        [[`gcc -Wall -Wextra -g main.c -o main.exe
.\\main.exe`, "", "powershell"]]]
    ]]
];
