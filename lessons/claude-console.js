LESSONS["claude-console"] = [
    ["Dùng Claude Console", "Using Claude Console", [
      ["Tạo key và cất đúng chỗ", "Creating a key and storing it",
        "SDK tự đọc biến `ANTHROPIC_API_KEY`, nên không phải viết key vào code.",
        "The SDK reads `ANTHROPIC_API_KEY` by itself, so the key never goes in the code.",
        [[`# macOS, Linux
export ANTHROPIC_API_KEY="your-key"

# Windows PowerShell
$env:ANTHROPIC_API_KEY = "your-key"`, "", "sh"]]],
      ["Thử trong Playground", "Trying the Playground",
        "Viết system prompt và vài câu hỏi thật, so kết quả giữa các model rồi mới đưa vào code.",
        "Write a system prompt and a few real questions, compare models, then move to code.",
        [[`System: You answer questions about our shop in two sentences.
User:   Can I return a sale item?`, "", "text"]]],
      ["Đặt trần chi tiêu", "Capping spend",
        "Đặt trước khi đưa app cho người khác dùng, để lỗi lặp vô hạn không đốt hết tiền.",
        "Set one before others use your app, so a runaway loop cannot burn your credits.",
        [[`Settings > Workspaces   one per project
Spending > Limits       monthly cap and email alert
Spending > Cost         what each model and key spent`, "", "text"]]],
      ["Khi key bị lộ", "When a key leaks",
        "Xóa key đó trong Console trước, tạo key mới sau. Gỡ khỏi git là chưa đủ vì lịch sử vẫn còn.",
        "Delete the key in the Console first, then make a new one. Removing it from git is not enough, since history keeps it.",
        [[`git log -p -S "sk-ant" --oneline   # find where it was committed`, "", "sh"]]]
    ]]
];
