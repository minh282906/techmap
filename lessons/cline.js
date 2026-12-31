LESSONS["cline"] = [
    ["Dùng Cline", "Using Cline", [
      ["Bàn trước, làm sau", "Plan first, then act",
        "Ở Plan mode, Cline đọc code và hỏi lại chứ chưa sửa. Khi đã thống nhất thì chuyển sang Act mode. Mỗi lần sửa file hiện thành diff để bạn duyệt.",
        "In Plan mode Cline reads code and asks questions without editing. Once you agree, switch to Act mode. Each edit appears as a diff for you to approve.",
        [[`Plan: Customers want to pay with a gift card.
      Read the checkout code and list what has to change.
      Ask me about anything unclear.
Act:  Go ahead with steps 1 and 2 only.`, "", "text"]]],
      ["Ghi quy ước vào .clinerules", "Conventions in .clinerules",
        "Extension và CLI đều tự đọc file này. Chỉ ghi điều không thấy được từ code.",
        "The extension and the CLI both read this file. Record only what the code doesn't show.",
        [[`# Shop
- Run npm test before saying a task is done.
- Prices are stored in cents, never as decimals.
- Do not edit files in migrations/.`, "", "text"]]],
      ["Quay lại khi sai", "Going back after a mistake",
        "Checkpoint trả file về lúc trước khi sửa mà vẫn giữ hội thoại. Vẫn nên làm trên nhánh git riêng, vì checkpoint không hoàn tác được lệnh đã chạy ra ngoài như xóa dữ liệu.",
        "Checkpoints put files back while keeping the conversation. Still work on a separate git branch: a checkpoint can't undo outside effects such as deleted data.",
        [[`git switch -c gift-card
git status            # start from a clean tree
git diff main         # read everything before merging`, "", "sh"]]],
      ["Chạy trong terminal", "In the terminal",
        "CLI chạy được trong script. Kết quả JSON gồm nhiều sự kiện, câu trả lời cuối nằm ở sự kiện `run_result`. Tự duyệt thì nó sửa file và chạy lệnh mà không hỏi.",
        "The CLI works in scripts. JSON output has many events, and the final answer is in `run_result`. With auto-approve it edits files and runs commands without asking.",
        [[`npm i -g cline
cline auth
git diff | cline "review these changes"
cline --json "summarize this changelog" | jq -r 'select(.type == "run_result") | .text'`, "", "sh"]]]
    ]]
];
