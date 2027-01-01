LESSONS["wireshark"] = [
    ["Dùng Wireshark", "Using Wireshark", [
      ["Lọc cho dễ đọc", "Filtering",
        "Gõ vào thanh lọc phía trên. Chỉ bắt gói tin trên máy và mạng bạn được phép.",
        "Type into the filter bar at the top. Only capture on machines and networks you're allowed to.",
        [[`dns                              name lookups only
ip.addr == 192.168.1.10          one machine
tcp.port == 443                  HTTPS connections
http.request.method == "POST"    unencrypted form posts`, "", "text"]]],
      ["Thấy vì sao cần HTTPS", "Seeing why HTTPS matters",
        "Gửi form bằng HTTP tới app trên máy bạn, bấm Follow TCP Stream là đọc được cả mật khẩu. Đổi sang HTTPS thì chỉ còn chuỗi vô nghĩa.",
        "Post a form over HTTP to an app on your machine and choose Follow TCP Stream: the password is right there. Switch to HTTPS and only noise remains.",
        [[`POST /login HTTP/1.1
Host: localhost:3000

email=an@example.com&password=mypassword`, "", "text"]]],
      ["Dùng trên server", "On a server",
        "Server không có màn hình thì dùng TShark, đi kèm Wireshark. Ghi ra file rồi mở trên máy mình.",
        "On a server without a screen, use TShark, which comes with Wireshark. Save to a file and open it on your own machine.",
        [[`sudo tshark -i eth0 -f "port 53" -c 100 -w dns.pcapng`, "", "sh"]]]
    ]]
];
