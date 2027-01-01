LESSONS["linux-mint"] = [
    ["Chuyển sang Mint", "Moving to Mint", [
      ["Dùng thử trước khi cài", "Trying before installing",
        "Tải file ISO, kiểm tra mã SHA-256 rồi ghi vào USB. Khởi động từ USB là dùng thử được, chưa đụng tới ổ cứng.",
        "Download the ISO, check its SHA-256 sum and write it to a USB stick. Booting from it lets you try Mint without touching the disk.",
        [[`sha256sum -c sha256sum.txt --ignore-missing`, "", "sh"],
        [`1. Write the ISO to USB (balenaEtcher, Rufus)
2. Restart and pick the USB in the boot menu
3. Test wifi, sound, screen, sleep
4. Only then open "Install Linux Mint"`, "", "text"]]],
      ["Cài phần mềm", "Installing software",
        "App thường cài bằng APT. App cần bản mới hơn thì tìm trên Flathub, Mint bật sẵn.",
        "Use APT for most apps. For a newer version, look on Flathub, which Mint enables by default.",
        [[`sudo apt update && sudo apt upgrade
sudo apt install git build-essential vlc
flatpak search gimp
flatpak install flathub org.gimp.GIMP`, "", "sh"]]],
      ["Chụp lại hệ thống để phòng hỏng", "Snapshots in case things break",
        "Timeshift lưu file hệ thống, không lưu ảnh và tài liệu của bạn. Phần đó phải sao lưu riêng.",
        "Timeshift saves system files, not your photos and documents. Back those up separately.",
        [[`sudo timeshift --create --comments "before upgrade"
sudo timeshift --list
sudo timeshift --restore`, "", "sh"]]]
    ]]
];
