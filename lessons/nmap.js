LESSONS["nmap"] = [
    ["Dùng Nmap", "Using Nmap", [
      ["Nơi được phép quét thử", "Where you may practise",
        "Dự án Nmap dựng sẵn máy scanme.nmap.org cho mọi người tập quét, với điều kiện nhẹ nhàng, tối đa khoảng chục lần một ngày và không tấn công.",
        "The Nmap project keeps scanme.nmap.org for anyone to practise scanning, as long as you go easy: about a dozen scans a day at most, and no attacks.",
        [[`nmap scanme.nmap.org`, "", "sh"]]],
      ["Kiểm tra server của mình", "Checking your own server",
        "`-sV` hỏi thêm phiên bản phần mềm, `-p-` quét đủ 65535 cổng. Web bình thường chỉ cần mở 80, 443 và cổng SSH.",
        "`-sV` also asks for software versions and `-p-` scans all 65535 ports. A normal website needs only 80, 443 and the SSH port open.",
        [[`nmap -sV -p- your-server.example.com`, "", "sh"]]],
      ["Đóng cổng thừa", "Closing extra ports",
        "Trên Ubuntu, ufw chặn hết trừ cổng bạn cho phép. Cho phép SSH trước khi bật, không thì tự khóa mình ở ngoài.",
        "On Ubuntu, ufw blocks everything except what you allow. Allow SSH before turning it on or you will lock yourself out.",
        [[`sudo ufw allow OpenSSH
sudo ufw allow 80,443/tcp
sudo ufw enable
sudo ufw status`, "", "sh"]]]
    ]]
];
