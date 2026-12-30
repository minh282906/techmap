LESSONS["arch"] = [
    ["Dùng Arch Linux", "Using Arch Linux", [
      ["pacman", "pacman",
        "Arch cập nhật liên tục, không có phiên bản. Luôn nâng cấp cả hệ thống bằng `-Syu`, vì chỉ `-Sy` rồi cài một gói dễ làm hỏng thư viện.",
        "Arch is rolling, with no releases. Always upgrade everything with `-Syu`: running `-Sy` and installing one package can break libraries.",
        [[`sudo pacman -Syu
sudo pacman -S neovim
pacman -Qo /usr/bin/nvim
sudo pacman -Rns neovim
pacman -Qdtq`, "", "sh"]]],
      ["AUR", "The AUR",
        "AUR là công thức build do người dùng đăng, không được kiểm duyệt. Đọc `PKGBUILD` trước khi chạy.",
        "The AUR holds user-submitted build recipes that nobody vets. Read the `PKGBUILD` before running it.",
        [[`git clone https://aur.archlinux.org/visual-studio-code-bin.git
cd visual-studio-code-bin
less PKGBUILD
makepkg -si`, "", "sh"]]],
      ["Khi nâng cấp hỏng", "When an upgrade breaks",
        "Xem tin trên trang chủ Arch trước khi nâng cấp lớn. Gói cũ còn trong cache nên hạ cấp được. Máy không khởi động thì vào USB cài đặt rồi `arch-chroot`.",
        "Read the news on the Arch home page before big upgrades. Old packages stay in the cache, so you can downgrade. If the machine won't boot, use the install USB and `arch-chroot`.",
        [[`sudo pacman -U /var/cache/pacman/pkg/linux-6.12.1.arch1-1-x86_64.pkg.tar.zst
sudo pacdiff
arch-chroot /mnt`, "", "sh"]]]
    ]]
];
