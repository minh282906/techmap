LESSONS["vps"] = [
    ["Dùng VPS", "Using a VPS", [
      ["Việc đầu tiên", "First steps",
        "Tạo user thường có sudo, đăng nhập bằng khóa, bật tường lửa và tự cập nhật bản vá. Mở cổng SSH trước khi bật tường lửa để không tự khóa mình ở ngoài.",
        "Create a sudo user, sign in with a key, enable the firewall and automatic security updates. Allow SSH before turning the firewall on, or you'll lock yourself out.",
        [[`adduser deploy && usermod -aG sudo deploy
rsync --archive --chown=deploy:deploy ~/.ssh /home/deploy
ufw allow OpenSSH && ufw allow 80,443/tcp && ufw enable
apt install unattended-upgrades`, "", "sh"]]],
      ["Chạy app bằng systemd", "Running an app with systemd",
        "systemd khởi động lại khi app chết và khi máy reboot. App nghe ở `127.0.0.1`, reverse proxy lo phần HTTPS.",
        "systemd restarts the app after a crash or reboot. Let the app listen on `127.0.0.1` and a reverse proxy handle HTTPS.",
        [[`# /etc/systemd/system/shop.service
[Unit]
After=network-online.target
[Service]
User=deploy
WorkingDirectory=/srv/shop
EnvironmentFile=/etc/shop.env
ExecStart=/usr/bin/node server.js
Restart=on-failure
[Install]
WantedBy=multi-user.target`, ""],
        [`sudo systemctl daemon-reload
sudo systemctl enable --now shop
journalctl -u shop -f`, "", "sh"]]],
      ["Sao lưu và theo dõi", "Backups and monitoring",
        "Sao lưu phải nằm ở nơi khác với server, và thử khôi phục định kỳ. Đầy ổ đĩa là lỗi hay gặp nhất.",
        "Keep backups somewhere other than the server and test restoring them. A full disk is the most common failure.",
        [[`df -h && du -xh / --max-depth=2 2>/dev/null | sort -h | tail
free -h
restic -r s3:s3.amazonaws.com/shop-backup backup /srv/shop /var/backups
restic -r s3:s3.amazonaws.com/shop-backup restore latest --target /tmp/restore`, "", "sh"]]]
    ]]
];
