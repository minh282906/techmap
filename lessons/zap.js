LESSONS["zap"] = [
    ["Dùng ZAP", "Using ZAP", [
      ["Quét nhẹ bằng Docker", "A light scan with Docker",
        "Baseline đi qua web khoảng một phút, chỉ đọc chứ không tấn công. Đổi địa chỉ thành web của bạn.",
        "The baseline scan crawls for about a minute and only reads. Replace the address with your own site.",
        [[`docker run -t ghcr.io/zaproxy/zaproxy:stable zap-baseline.py \\
  -t https://staging.example.com`, "", "sh"]]],
      ["Đọc mã kết thúc", "Reading the exit code",
        "CI dựa vào số này để cho qua hay dừng lại.",
        "CI uses this number to pass or stop.",
        [[`0   no problems
1   at least one FAIL
2   at least one WARN, no FAIL
3   the scan itself went wrong`, "", "text"]]],
      ["Vá lỗi hay gặp: thiếu header", "Fixing a common finding: missing headers",
        "Vài dòng trong Nginx xử lý được nhiều cảnh báo. CSP cần thử kỹ vì có thể chặn nhầm script của chính bạn.",
        "A few Nginx lines clear many warnings. Test the CSP carefully, because it can block your own scripts.",
        [[`add_header Strict-Transport-Security "max-age=31536000" always;
add_header X-Content-Type-Options "nosniff" always;
add_header Content-Security-Policy "default-src 'self'" always;`, "", "text"]]]
    ]]
];
