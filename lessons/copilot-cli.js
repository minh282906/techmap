LESSONS["copilot-cli"] = [
    ["Dùng GitHub Copilot CLI", "Using GitHub Copilot CLI", [
      ["Cài và mở", "Installing and starting",
        "Bản npm cần Node.js 22 trở lên. Lần đầu mở, gõ `/login` để đăng nhập GitHub.",
        "The npm version needs Node.js 22 or later. The first time, type `/login` to sign in to GitHub.",
        [[`npm install -g @github/copilot
cd my-project
copilot`, "", "sh"]]],
      ["Chạy một việc rồi thoát", "Running one task and exiting",
        "`-p` hợp để đưa vào script. `--allow-tool` cho phép sẵn đúng một lệnh.",
        "`-p` suits scripts. `--allow-tool` approves just one command in advance.",
        [[`copilot -p "Show me this week's commits and summarize them" --allow-tool='shell(git log)'`, "", "sh"]]],
      ["Vài lệnh trong phiên", "Commands inside a session",
        "Gõ dấu / để xem đủ danh sách.",
        "Type / to see the full list.",
        [[`/model            choose a model
/compact          summarise the conversation to free up context
/context          see how much context is used
/sandbox enable   limit what commands can touch`, "", "text"]]]
    ]]
];
