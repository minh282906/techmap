LESSONS["openmausbot"] = [
    ["Dùng OpenMausBot", "Using OpenMausBot", [
      ["Cài và nối model", "Installing and connecting a model",
        "Cài Claude Code hoặc Codex rồi đăng nhập trước, app sẽ tự nhận ra. Bản Windows chưa ký số nên Windows cảnh báo không rõ nhà phát hành, chỉ tải từ trang GitHub của dự án.",
        "Install Claude Code or Codex and sign in first; the app finds them by itself. The Windows installer is not signed yet, so Windows warns about an unknown publisher. Download it only from the project page on GitHub.",
        [[`claude --version     # or: codex --version

# without the desktop app, needs Node.js 24 or newer
npm install -g openmausbot
openmausbot`, "", "sh"]]],
      ["Hạ quyền trước khi giao việc", "Lowering access before the first task",
        "Bot mới bắt đầu ở Full access, tức là tự chạy lệnh và sửa file mà không hỏi. Đổi sang Ask trong phần cài đặt của bot, khi đã tin thì nới dần.",
        "A new bot starts at Full access, so it runs commands and edits files without asking. Switch it to Ask in its settings, then loosen it as you come to trust it.",
        [[`Ask             ask before acting
Approve for me  fewer questions
Full access     never asks, the default`, "", "text"]]],
      ["Chia vai cho từng bot", "Giving each bot a role",
        "Mỗi bot một việc thì dễ kiểm tra hơn. Ghi rõ nó được làm gì, phải giao lại thứ gì và điều gì cần hỏi.",
        "One job per bot is easier to check. Say what it may do, what it hands back and what needs a question.",
        [[`Name: Research
Read the three competitor sites I list.
Report price changes in a table, with links.
Hand the table to Writer. Do not email anyone.`, "", "text"]]],
      ["Chạy từ script", "Running it from a script",
        "Lệnh `run` giao một việc cho bot, chờ xong rồi lưu kết quả vào thư mục. Khóa API đọc từ biến môi trường, đừng gõ thẳng vào lệnh.",
        "The `run` command gives a bot one job, waits, and saves the result to a folder. The API key is read from an environment variable, so never type it into the command.",
        [[`openmausbot serve --no-pair &
openmausbot engine set claude --key-env ANTHROPIC_API_KEY
openmausbot run "Research" "Summarise this week's changes" --export ./out`, "", "sh"]]]
    ]]
];
