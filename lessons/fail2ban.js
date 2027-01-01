LESSONS["fail2ban"] = [
    ["Dùng Fail2ban", "Using Fail2ban", [
      ["Cài và bật", "Installing and enabling",
        "Ví dụ trên Ubuntu. Sai 5 lần trong 10 phút thì chặn 1 giờ.",
        "An Ubuntu example. Five failures in 10 minutes means a one-hour ban.",
        [[`sudo apt install fail2ban
sudo nano /etc/fail2ban/jail.local
sudo systemctl enable --now fail2ban`, "", "sh"],
        [`[DEFAULT]
ignoreip = 127.0.0.1/8 ::1

[sshd]
enabled  = true
maxretry = 5
findtime = 10m
bantime  = 1h`, "", "ini"]]],
      ["Xem và gỡ chặn", "Viewing and lifting bans",
        "Địa chỉ 203.0.113.7 chỉ là ví dụ.",
        "The address 203.0.113.7 is only an example.",
        [[`sudo fail2ban-client status sshd
sudo fail2ban-client set sshd unbanip 203.0.113.7`, "", "sh"]]],
      ["Việc nên làm trước", "What to do first",
        "Dùng khóa SSH và tắt đăng nhập bằng mật khẩu thì dò mật khẩu hết tác dụng. Thử đăng nhập bằng khóa ở cửa sổ khác rồi mới tắt.",
        "With SSH keys on and password sign-in off, guessing stops working. Test the key in another window before turning passwords off.",
        [[`# /etc/ssh/sshd_config
PasswordAuthentication no
PermitRootLogin no`, "", "text"]]]
    ]]
];
