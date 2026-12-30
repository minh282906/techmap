LESSONS["kali"] = [
    ["Dùng Kali Linux", "Using Kali Linux", [
      ["Dựng phòng thí nghiệm", "Building a lab",
        "Chỉ kiểm tra hệ thống của mình hoặc nơi đã cho phép bằng văn bản. Chạy Kali trong máy ảo, thực hành với mục tiêu cố ý có lỗi như Juice Shop, đặt trong mạng nội bộ.",
        "Test only systems you own or have written permission for. Run Kali in a virtual machine and practise on deliberately vulnerable targets such as Juice Shop, kept on an internal network.",
        [[`docker run --rm -p 127.0.0.1:3000:3000 bkimminich/juice-shop
sudo apt update && sudo apt full-upgrade
sudo apt install kali-tools-web`, "", "sh"]]],
      ["Kiểm tra web của mình", "Checking your own site",
        "nmap cho biết cổng nào đang mở, ZAP tìm lỗi web phổ biến, testssl kiểm tra TLS. Kết quả tự động có báo nhầm nên cần kiểm tra lại từng mục.",
        "nmap shows open ports, ZAP finds common web flaws and testssl checks TLS. Automated results include false positives, so verify each one.",
        [[`nmap -sV localhost
zaproxy -cmd -quickurl http://localhost:3000 -quickprogress
testssl https://staging.example.com`, "", "sh"]]]
    ]]
];
