LESSONS["uptime-kuma"] = [
    ["Dùng Uptime Kuma", "Using Uptime Kuma", [
      ["Cài và đặt monitor", "Installing and adding monitors",
        "Chạy trên máy khác với server cần theo dõi, nếu không server chết thì không ai báo. Không đặt thư mục dữ liệu trên ổ mạng NFS vì SQLite dễ hỏng.",
        "Run it on a different machine from what you monitor, or nobody gets told when that server dies. Keep the data folder off NFS, since SQLite can get corrupted.",
        [[`docker run -d --restart=always -p 127.0.0.1:3001:3001 \\
  -v uptime-kuma:/app/data --name uptime-kuma louislam/uptime-kuma:2`, "", "sh"]]],
      ["Loại kiểm tra", "Kinds of checks",
        "Kiểm tra từ khóa trong trang chắc hơn chỉ xem mã 200. Đặt vài lần thử lại để tránh báo nhầm. Bật cảnh báo chứng chỉ sắp hết hạn.",
        "Checking for a keyword is stronger than checking for a 200. Add a few retries to avoid false alarms. Turn on certificate expiry warnings.",
        [[`HTTP keyword   https://shop.example.com        "Add to cart"
TCP port       db.internal:5432
DNS            example.com  A
Push           cron job calls the URL when it finishes`, "", "text"]]],
      ["Theo dõi cron", "Monitoring cron jobs",
        "Loại Push làm ngược lại: tác vụ gọi về, quá giờ không gọi là báo động. Hợp cho sao lưu hằng đêm.",
        "Push works the other way round: the job calls in, and silence past the deadline raises an alert. It suits nightly backups.",
        [[`0 3 * * * /srv/backup.sh && curl -fsS "https://status.example.com/api/push/<token>?status=up"`, "", "sh"]]]
    ]]
];
