LESSONS["gemini-cli"] = [
    ["Dùng Gemini CLI", "Using Gemini CLI", [
      ["Kiểm tra bạn có dùng được không", "Check whether you can use it",
        "Từ 18/6/2026, tài khoản Google cá nhân phải dùng Antigravity CLI. Gemini CLI nay dành cho công ty có license Gemini Code Assist Standard hoặc Enterprise: khai báo project trên Google Cloud như dưới đây rồi đăng nhập. API key trả phí vẫn dùng được qua biến `GEMINI_API_KEY`.",
        "Since June 18, 2026, personal Google accounts have to use Antigravity CLI. Gemini CLI is now for companies with a Gemini Code Assist Standard or Enterprise license: set your Google Cloud project as below, then sign in. Paid API keys still work through `GEMINI_API_KEY`.",
        [[`npm install -g @google/gemini-cli
export GOOGLE_CLOUD_PROJECT="my-company-project"
cd shop && gemini
gemini -r latest      # continue the latest session`, "", "sh"]]],
      ["Dặn trước bằng GEMINI.md", "Standing instructions in GEMINI.md",
        "Nội dung file này được gửi kèm mỗi câu hỏi. File ở `~/.gemini/GEMINI.md` áp dụng cho mọi dự án, file trong dự án chỉ áp dụng cho dự án đó. Sửa xong thì gõ `/memory reload`.",
        "This file is sent along with every prompt. The one at `~/.gemini/GEMINI.md` covers all projects, and one inside a project covers that project only. Type `/memory reload` after editing.",
        [[`# Shop
- Run npm test before saying a task is done.
- Prices are stored in cents, never as decimals.
- Do not edit files in migrations/.`, "", "md"]]],
      ["Xem kế hoạch trước khi cho sửa", "See the plan before allowing edits",
        "Plan mode chỉ đọc nên an toàn để tìm hiểu code. Trong lúc chạy, Shift+Tab đổi qua lại giữa các chế độ duyệt lệnh.",
        "Plan mode is read-only, so it is safe for exploring code. While it runs, Shift+Tab cycles through the approval modes.",
        [[`gemini --approval-mode=plan
gemini --approval-mode=auto_edit
gemini --sandbox`, "", "sh"]]],
      ["Dùng trong script", "In scripts",
        "`-p` trả lời rồi thoát. Kết quả JSON có câu trả lời ở `response` và số token ở `stats`. Exit code 53 nghĩa là agent đã hết số lượt cho phép.",
        "`-p` answers and exits. The JSON holds the answer in `response` and token counts in `stats`. Exit code 53 means the agent ran out of allowed turns.",
        [[`git diff | gemini -p "Review this diff for bugs" \\
  --output-format json | jq -r '.response'`, "", "sh"]]]
    ]]
];
