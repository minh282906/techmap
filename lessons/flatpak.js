LESSONS["flatpak"] = [
    ["Dùng Flatpak", "Using Flatpak", [
      ["Cài app từ Flathub", "Installing from Flathub",
        "Thêm kho một lần rồi tìm và cài. Tên app viết dạng tên miền đảo ngược.",
        "Add the store once, then search and install. App names look like reversed domain names.",
        [[`flatpak remote-add --if-not-exists flathub \\
  https://dl.flathub.org/repo/flathub.flatpakrepo
flatpak search inkscape
flatpak install flathub org.inkscape.Inkscape
flatpak run org.inkscape.Inkscape`, "", "sh"]]],
      ["Xem và bớt quyền", "Checking and reducing permissions",
        "Ví dụ dưới chặn app vào thư mục nhà. `--reset` trả về như cũ.",
        "The example blocks access to your home folder. `--reset` restores the defaults.",
        [[`flatpak info --show-permissions org.inkscape.Inkscape
flatpak override --user --nofilesystem=home org.inkscape.Inkscape
flatpak override --user --reset org.inkscape.Inkscape`, "", "sh"]]],
      ["Cập nhật và dọn dẹp", "Updating and cleaning up",
        "App gỡ rồi vẫn để lại runtime, lệnh cuối xóa phần không ai dùng.",
        "Removed apps leave runtimes behind; the last command deletes unused ones.",
        [[`flatpak update
flatpak list --app
flatpak uninstall org.inkscape.Inkscape
flatpak uninstall --unused`, "", "sh"]]]
    ]]
];
