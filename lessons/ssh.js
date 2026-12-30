LESSONS["ssh"] = [
    ["Dùng SSH", "Using SSH", [
      ["Khóa và cấu hình", "Keys and config",
        "Tạo khóa Ed25519 có passphrase, chỉ chép phần `.pub` lên server. `~/.ssh/config` đặt tên ngắn cho từng máy.",
        "Create an Ed25519 key with a passphrase and copy only the `.pub` part to servers. `~/.ssh/config` gives each host a short name.",
        [[`ssh-keygen -t ed25519
ssh-copy-id deploy@203.0.113.10
ssh web`, "", "sh"],
        [`Host web
  HostName 203.0.113.10
  User deploy
  IdentityFile ~/.ssh/id_ed25519
  IdentitiesOnly yes

Host db
  HostName 10.0.0.5
  ProxyJump web`, ""]]],
      ["Chuyển tiếp cổng", "Port forwarding",
        "`-L` mang cổng ở phía server về máy mình, hợp để vào database không mở ra Internet. `-R` làm chiều ngược lại.",
        "`-L` brings a remote port to your machine, useful for a database that isn't exposed to the Internet. `-R` goes the other way.",
        [[`ssh -N -L 5433:localhost:5432 web      # then psql -h localhost -p 5433
ssh -N -R 8080:localhost:3000 web
rsync -avz --delete dist/ web:/srv/app/`, "", "sh"]]],
      ["Khóa chặt server", "Hardening the server",
        "Tắt đăng nhập bằng mật khẩu và root. Giữ một phiên đang mở khi khởi động lại dịch vụ, để còn đường vào nếu cấu hình sai.",
        "Turn off password and root logins. Keep one session open while reloading, so you still have a way in if the config is wrong.",
        [[`# /etc/ssh/sshd_config.d/10-hardening.conf
PasswordAuthentication no
PermitRootLogin no
AllowUsers deploy`, ""],
        [`sudo sshd -t && sudo systemctl reload ssh`, "", "sh"]]]
    ]]
];
