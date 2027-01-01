LESSONS["nod"] = [
    ["Dùng Nod", "Using Nod", [
      ["Cài trên máy của bạn", "Installing on your computer",
        "Mac cần macOS 14 trở lên. Windows cần Windows 11 và WSL 2, trình cài đặt sẽ đề nghị cài WSL nếu máy chưa có. Lần đầu mở, bạn nối một model rồi nối các app.",
        "Macs need macOS 14 or later. Windows needs Windows 11 and WSL 2; the installer offers to set up WSL if it is missing. On first launch you connect a model, then your apps.",
        [[`macOS     https://github.com/n8n-io/nod/releases/latest
Windows   nod-Setup-x64.exe
Model     API key, ChatGPT sign-in, or a local server`, "", "text"]]],
      ["Giao việc cho rõ", "Giving clear instructions",
        "Nói kết quả bạn muốn, dùng app nào và điều gì phải hỏi lại. Lời bạn nói chính là giới hạn của nó: việc không nhắc tới thì nó sẽ hỏi.",
        "Say what result you want, which app to use and what needs a question first. Your words are its limits: it asks about anything you left out.",
        [[`Every Friday at 5 pm, list client emails from this week
that still need a reply, and draft the answers.
Do not send anything until I say yes.`, "", "text"]]],
      ["Chạy trên VPS cả ngày lẫn đêm", "Running day and night on a VPS",
        "Nên có 2 nhân CPU, 8 GB RAM, 50 GB ổ đĩa và Docker. Địa chỉ mặc định chỉ mở trong máy chủ, nên vào bằng đường hầm SSH. Mã đăng nhập là `NOD_AUTH_TOKEN` trong file `.env`.",
        "Plan for 2 CPU cores, 8 GB of memory, 50 GB of disk and Docker. By default the address opens only on the server itself, so reach it through an SSH tunnel. The sign-in code is `NOD_AUTH_TOKEN` in the `.env` file.",
        [[`git clone https://github.com/n8n-io/nod.git
cd nod/deployment/self-host
sh setup.sh
docker compose up -d --build --wait

# on your own computer, then open http://localhost:4310
ssh -L 4310:127.0.0.1:4310 user@your-server`, "", "sh"]]],
      ["Dùng model chạy trên máy mình", "Using a model on your own machine",
        "Model phải gọi được tool và có ít nhất 64.000 token ngữ cảnh, vì riêng phần hướng dẫn của Nod đã khoảng 20.000. Model nhỏ kiểm tra an toàn kém hơn.",
        "The model must support tool calls and at least 64,000 tokens of context, since the instructions Nod adds already take about 20,000. Smaller models are weaker at the safety check.",
        [[`ollama pull gpt-oss:20b
OLLAMA_CONTEXT_LENGTH=65536 ollama serve
# address to enter in Nod: http://localhost:11434/v1`, "", "sh"]]],
      ["Sao lưu trước khi cập nhật", "Backing up before an update",
        "Bản sao lưu chứa cả khóa giải mã mật khẩu, nên cất ở nơi đã mã hóa và ngoài máy chủ đó.",
        "The backup includes the key that unlocks your saved passwords, so store it encrypted and away from that server.",
        [[`cd nod/deployment/self-host
sh backup.sh /srv/backups/nod-2027-01-01
docker compose logs --tail 100 server`, "", "sh"]]]
    ]]
];
