LESSONS["fedora"] = [
    ["Dùng Fedora", "Using Fedora", [
      ["Cài và cập nhật phần mềm", "Installing and updating software",
        "`dnf provides` tìm gói chứa một lệnh. `history undo` gỡ lại lần cài vừa rồi.",
        "`dnf provides` finds the package that holds a command. `history undo` reverses the last change.",
        [[`sudo dnf upgrade --refresh
sudo dnf install git gcc nodejs
dnf provides /usr/bin/dig
dnf history list
sudo dnf history undo last`, "", "sh"]]],
      ["Môi trường lập trình tách riêng", "A separate place for development",
        "Toolbx tạo container thấy được thư mục nhà của bạn. Cài gì trong đó cũng không đụng hệ thống.",
        "Toolbx makes a container that sees your home folder. Anything you install inside leaves the system alone.",
        [[`toolbox create web
toolbox enter web
sudo dnf install nodejs python3-devel
exit
toolbox rm --force web`, "", "sh"]]],
      ["Lên bản mới", "Upgrading to a new version",
        "Sao lưu trước. Thay `44` bằng số bản muốn lên. Máy khởi động lại để cài.",
        "Back up first. Replace `44` with the version you want. The machine restarts to install it.",
        [[`sudo dnf upgrade --refresh
sudo dnf system-upgrade download --releasever=44
sudo dnf system-upgrade reboot`, "", "sh"]]]
    ]]
];
