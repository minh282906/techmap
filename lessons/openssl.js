LESSONS["openssl"] = [
    ["Lệnh openssl hay dùng", "Useful openssl commands", [
      ["Xem chứng chỉ của một web", "Reading a site's certificate",
        "In ra ngày hết hạn và nơi cấp.",
        "Prints the expiry date and the issuer.",
        [[`openssl s_client -connect example.com:443 -servername example.com </dev/null \\
  | openssl x509 -noout -dates -issuer`, "", "bash"]]],
      ["Tạo chuỗi bí mật", "Making a secret",
        "Dùng cho khóa phiên, khóa ký token. Đừng tự nghĩ ra chuỗi.",
        "For session keys and token signing. Don't make one up yourself.",
        [[`openssl rand -base64 32`, "", "sh"]]],
      ["Kiểm tra file tải về", "Checking a download",
        "So kết quả với mã SHA-256 mà trang chính thức công bố. Khác nhau thì đừng chạy file.",
        "Compare the result with the SHA-256 published on the official page. If they differ, don't run the file.",
        [[`openssl dgst -sha256 installer.zip`, "", "sh"]]]
    ]]
];
