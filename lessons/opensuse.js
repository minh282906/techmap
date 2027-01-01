LESSONS["opensuse"] = [
    ["Dùng openSUSE", "Using openSUSE", [
      ["Cài phần mềm bằng zypper", "Installing with zypper",
        "`zypper` là trình quản lý gói của openSUSE.",
        "`zypper` is the openSUSE package manager.",
        [[`sudo zypper refresh
zypper search nginx
sudo zypper install nginx
sudo zypper remove nginx`, "", "sh"]]],
      ["Cập nhật đúng nhánh", "Updating the right way",
        "Leap dùng `update`, Tumbleweed phải dùng `dup` để đổi cả bộ gói cùng lúc.",
        "Leap uses `update`; Tumbleweed needs `dup`, which moves the whole set at once.",
        [[`sudo zypper update   # Leap
sudo zypper dup      # Tumbleweed`, "", "sh"]]],
      ["Quay lại bản trước", "Rolling back",
        "Cần hệ thống file Btrfs, vốn là mặc định cho phân vùng gốc.",
        "This needs Btrfs, the default for the root partition.",
        [[`sudo snapper list
# boot the good snapshot from the boot menu, then:
sudo snapper rollback
sudo reboot`, "", "sh"]]],
      ["Quản trị qua trình duyệt", "Administering from a browser",
        "Cockpit cho xem dịch vụ, nhật ký và cập nhật trên giao diện web.",
        "Cockpit shows services, logs and updates in a web page.",
        [[`sudo zypper install cockpit
sudo systemctl enable --now cockpit.socket
# open https://<server>:9090`, "", "sh"]]]
    ]]
];
