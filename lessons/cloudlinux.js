LESSONS["cloudlinux"] = [
    ["Hiểu CloudLinux", "Understanding CloudLinux", [
      ["Nhận ra hosting dùng CloudLinux", "Spotting CloudLinux hosting",
        "Nếu được cấp SSH, xem thông tin hệ thống. Bản 10 có thể vẫn báo là AlmaLinux.",
        "If you have SSH access, read the system information. Version 10 may still report AlmaLinux.",
        [[`cat /etc/os-release
uname -r`, "", "sh"]]],
      ["Giới hạn LVE là gì", "What LVE limits are",
        "Mỗi tài khoản có trần riêng. Chạm trần thì chỉ trang đó chậm.",
        "Every account has its own ceiling. Hitting it slows only that site.",
        [[`SPEED   CPU share
PMEM    physical memory
EP      concurrent requests (508 when full)
NPROC   number of processes
IO      disk speed`, "", "text"]]],
      ["Đổi phiên bản PHP", "Changing the PHP version",
        "Trong cPanel mở \"Select PHP Version\" rồi kiểm tra lại từ dòng lệnh. Phiên bản trên web và trên SSH có thể khác nhau.",
        "In cPanel open \"Select PHP Version\", then check from the shell. The web and SSH versions can differ.",
        [[`php -v
php -m      # loaded extensions`, "", "sh"]]],
      ["Dành cho người quản trị server", "For server administrators",
        "Xem tài khoản nào đang chạm giới hạn trong một ngày qua.",
        "See which accounts hit their limits over the past day.",
        [[`sudo lveinfo --period=1d --by-fault=any
sudo cagefsctl --list-enabled`, "", "sh"]]]
    ]]
];
