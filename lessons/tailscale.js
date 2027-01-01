LESSONS["tailscale"] = [
    ["Dùng Tailscale", "Using Tailscale", [
      ["Cài trên Linux", "Installing on Linux",
        "Lệnh `up` in ra một đường link để đăng nhập. Windows, macOS và điện thoại thì cài app.",
        "The `up` command prints a sign-in link. On Windows, macOS and phones, install the app.",
        [[`curl -fsSL https://tailscale.com/install.sh | sh
sudo tailscale up`, "", "sh"]]],
      ["Vào máy khác", "Reaching another machine",
        "Gọi bằng tên máy, không cần nhớ địa chỉ.",
        "Use the machine's name; no address to remember.",
        [[`tailscale status
ssh me@home-server
curl http://home-server:3000`, "", "sh"]]],
      ["Đóng SSH với Internet", "Closing SSH to the Internet",
        "Vào được server qua Tailscale rồi thì chỉ cho SSH từ mạng riêng. Giữ một phiên đang mở trong lúc thử.",
        "Once you can reach the server over Tailscale, allow SSH only from the private network. Keep one session open while testing.",
        [[`sudo ufw allow in on tailscale0 to any port 22
sudo ufw delete allow OpenSSH
sudo ufw status`, "", "sh"]]]
    ]]
];
