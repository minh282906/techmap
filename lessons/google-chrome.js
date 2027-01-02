LESSONS["google-chrome"] = [
    ["Dùng Chrome khi làm web", "Chrome for web work", [
      ["Chụp trang, xuất PDF bằng lệnh", "Screenshots and PDFs by command",
        "Chế độ headless chạy Chrome không mở cửa sổ. Trên Windows, thay `google-chrome` bằng đường dẫn tới chrome.exe.",
        "Headless mode runs Chrome without a window. On Windows, replace `google-chrome` with the path to chrome.exe.",
        [[`google-chrome --headless --print-to-pdf=page.pdf https://example.com
google-chrome --headless --screenshot=page.png --window-size=1280,800 https://example.com
google-chrome --headless --dump-dom https://example.com`, "", "sh"]]],
      ["Mở profile sạch để thử", "A clean profile for testing",
        "Thư mục riêng nên không đụng tới tab, mật khẩu hay tiện ích bạn đang dùng.",
        "It uses its own folder, so your tabs, passwords and extensions stay untouched.",
        [[`google-chrome --user-data-dir=/tmp/chrome-test --no-first-run http://localhost:3000`, "", "sh"]]]
    ]]
];
