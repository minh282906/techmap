LESSONS["tor-browser"] = [
    ["Hiểu và dùng Tor đúng cách", "Using Tor properly", [
      ["Kiểm tra đường đi", "Checking the route",
        "Mở Tor Browser trước, nó lắng nghe ở cổng 9150. Lệnh đầu đi thẳng, lệnh sau đi qua Tor nên IP phải khác.",
        "Open Tor Browser first; it listens on port 9150. The first command goes direct, the second through Tor, so the IPs should differ.",
        [[`curl https://check.torproject.org/api/ip
curl --socks5-hostname 127.0.0.1:9150 https://check.torproject.org/api/ip`, "", "sh"]]],
      ["Mở thêm địa chỉ .onion cho trang của bạn", "Giving your site a .onion address",
        "Thêm vào torrc trên server rồi khởi động lại Tor. Địa chỉ nằm trong file hostname của thư mục này.",
        "Add this to torrc on the server and restart Tor. The address is in the hostname file in that folder.",
        [[`HiddenServiceDir /var/lib/tor/my_site/
HiddenServicePort 80 127.0.0.1:80`, "", "text"]]]
    ]]
];
