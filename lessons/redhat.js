LESSONS["redhat"] = [
    ["Fedora, RHEL và họ hàng", "Fedora, RHEL and relatives", [
      ["dnf", "dnf",
        "`dnf history undo` hoàn tác cả một lần cài. Rocky Linux và AlmaLinux tương thích với RHEL và miễn phí.",
        "`dnf history undo` reverses a whole transaction. Rocky Linux and AlmaLinux are free and compatible with RHEL.",
        [[`sudo dnf install nginx
dnf provides /usr/bin/dig
dnf history
sudo dnf history undo 42`, "", "sh"]]],
      ["SELinux", "SELinux",
        "Quyền file đúng mà vẫn bị từ chối thì thường do SELinux. Sửa nhãn hoặc bật đúng boolean, đừng tắt SELinux.",
        "If file permissions look right but access is denied, it's usually SELinux. Fix the label or enable the right boolean instead of turning SELinux off.",
        [[`getenforce
sudo ausearch -m avc -ts recent
sudo semanage fcontext -a -t httpd_sys_content_t "/srv/shop(/.*)?"
sudo restorecon -Rv /srv/shop
sudo setsebool -P httpd_can_network_connect on`, "", "sh"]]],
      ["firewalld", "firewalld",
        "Thay đổi chỉ giữ tới lần reload nếu thiếu `--permanent`.",
        "Without `--permanent`, changes last only until the next reload.",
        [[`sudo firewall-cmd --permanent --add-service=https
sudo firewall-cmd --reload
sudo firewall-cmd --list-all`, "", "sh"]]]
    ]]
];
