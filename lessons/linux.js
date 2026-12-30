LESSONS["linux"] = [
    ["Dùng Linux", "Using Linux", [
      ["File và quyền", "Files and permissions",
        "Mỗi file có quyền đọc, ghi, chạy cho chủ, nhóm và người khác. `640` nghĩa là chủ đọc ghi, nhóm chỉ đọc. Thư mục cần quyền `x` mới vào được. `chmod 777` gần như luôn là cách sửa sai.",
        "Each file has read, write and execute permissions for owner, group and others. `640` means the owner reads and writes and the group reads. Entering a folder needs `x`. `chmod 777` is almost always the wrong fix.",
        [[`ls -l /etc/shop.env
sudo chown root:deploy /etc/shop.env
sudo chmod 640 /etc/shop.env
namei -l /srv/shop/public/index.html`, "", "sh"]]],
      ["Tiến trình và cổng", "Processes and ports",
        "Gửi SIGTERM trước để app kịp dọn dẹp, chỉ dùng `-9` khi không còn cách khác. `ss` cho biết ai đang giữ cổng.",
        "Send SIGTERM first so the app can clean up, and use `-9` only as a last resort. `ss` shows what holds a port.",
        [[`ps aux --sort=-%mem | head
sudo ss -tlnp
kill 1234
lsof -p 1234
nohup ./job.sh > job.log 2>&1 &`, "", "sh"]]],
      ["Service và log", "Services and logs",
        "systemd quản lý dịch vụ, journald giữ log. Lọc log theo thời gian và mức độ cho nhanh.",
        "systemd manages services and journald keeps logs. Filter by time and priority to get to the point.",
        [[`systemctl status nginx
systemctl list-units --failed
journalctl -u nginx --since "1 hour ago" -p warning
systemctl list-timers`, "", "sh"]]],
      ["Khi server chậm", "When a server is slow",
        "Xem lần lượt CPU, bộ nhớ, đĩa, mạng. Load cao mà CPU rảnh thường là do chờ đĩa. Tiến trình bị tắt bất ngờ thì tìm OOM killer trong log của kernel.",
        "Check CPU, memory, disk and network in turn. High load with idle CPU usually means waiting on disk. If a process died unexpectedly, look for the OOM killer in the kernel log.",
        [[`uptime
vmstat 1 5
free -h
df -h && df -i
sudo dmesg -T | grep -i "out of memory"`, "", "sh"]]]
    ]]
];
