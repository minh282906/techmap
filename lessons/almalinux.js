LESSONS["almalinux"] = [
    ["Dùng AlmaLinux", "Using AlmaLinux", [
      ["Xem phiên bản và cập nhật", "Checking the version and updating",
        "Xem đang chạy bản nào trước khi làm theo hướng dẫn trên mạng, vì lệnh khác nhau giữa 8, 9 và 10.",
        "Check which release you have before following a guide, since commands differ between 8, 9 and 10.",
        [[`cat /etc/os-release
sudo dnf upgrade --refresh`, "", "sh"]]],
      ["Cài phần mềm", "Installing software",
        "Kho EPEL bổ sung nhiều gói mà kho chính không có.",
        "The EPEL repository adds many packages the base ones lack.",
        [[`sudo dnf install epel-release
sudo dnf search nginx
sudo dnf install nginx
sudo systemctl enable --now nginx`, "", "sh"]]],
      ["Mở tường lửa", "Opening the firewall",
        "Dịch vụ chạy rồi mà ngoài không vào được thì thường do firewalld chưa mở cổng.",
        "If a service runs but is unreachable from outside, firewalld usually has the port closed.",
        [[`sudo firewall-cmd --permanent --add-service=http
sudo firewall-cmd --reload
sudo firewall-cmd --list-all`, "", "sh"]]],
      ["Khi SELinux chặn", "When SELinux blocks something",
        "Đừng tắt SELinux, hãy đọc nhật ký xem nó chặn gì rồi gắn đúng nhãn cho thư mục.",
        "Do not turn SELinux off. Read the log to see what was blocked, then label the folder correctly.",
        [[`getenforce
sudo ausearch -m avc -ts recent
sudo semanage fcontext -a -t httpd_sys_content_t "/srv/web(/.*)?"
sudo restorecon -Rv /srv/web`, "", "sh"]]]
    ]]
];
