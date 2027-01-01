LESSONS["letsencrypt"] = [
    ["Bật HTTPS", "Turning on HTTPS", [
      ["Dùng Certbot với Nginx", "Certbot with Nginx",
        "Web phải đang chạy ở cổng 80 và tên miền đã trỏ về server. Certbot sửa luôn cấu hình Nginx giúp bạn.",
        "The site must already run on port 80 with the domain pointing to the server. Certbot edits the Nginx config for you.",
        [[`sudo snap install --classic certbot
sudo certbot --nginx -d example.com -d www.example.com`, "", "sh"]]],
      ["Thử gia hạn", "Testing renewal",
        "Chạy thử không đổi gì. Lệnh này qua được thì yên tâm.",
        "A rehearsal that changes nothing. If it passes, you're fine.",
        [[`sudo certbot renew --dry-run`, "", "sh"]]],
      ["Thời hạn đang ngắn dần", "Lifetimes are shrinking",
        "Lịch Let's Encrypt công bố tháng 12/2025. Chứng chỉ ngắn hạn thì khóa bị lộ cũng mau hết giá trị.",
        "The schedule Let's Encrypt published in December 2025. With short lifetimes, a leaked key soon becomes worthless.",
        [[`Until now       90 days
10 Feb 2027     64 days
16 Feb 2028     45 days`, "", "text"]]]
    ]]
];
