LESSONS["claude-code"] = [
    ["Dùng Claude Code", "Using Claude Code", [
      ["Phiên làm việc đầu tiên", "The first session",
        "Chạy `claude` trong thư mục dự án. Nói rõ kết quả cần có và cách kiểm tra. Việc lớn thì dùng plan mode để duyệt hướng làm trước khi sửa file.",
        "Run `claude` in the project folder. State the result you want and how to check it. For large jobs use plan mode to approve the approach before files change.",
        [[`cd shop && claude
claude --continue
claude --resume`, "", "sh"],
        [`> /init
> The cart total ignores discounts. Write a failing test first, then fix it and run npm test.
> /clear`, "", "text"]]],
      ["CLAUDE.md", "CLAUDE.md",
        "File này được nạp vào đầu mỗi phiên. Ghi lệnh build, lệnh test và quy ước không thấy được từ code. Giữ ngắn, vì dòng nào cũng chiếm context.",
        "This file loads at the start of every session. Record build and test commands and conventions the code doesn't show. Keep it short, since every line uses context.",
        [[`# Shop
- Run \`npm test -- <file>\` for one test file. Run \`npm run typecheck\` before finishing.
- Money is stored in cents as integers.
- Never edit files in \`src/generated/\`.`, "", "text"]]],
      ["Quyền và hook", "Permissions and hooks",
        "Luật quyền cho phép lệnh an toàn và chặn thứ nguy hiểm. Hook là lệnh luôn chạy ở một thời điểm, dùng cho việc không được phép quên như format.",
        "Permission rules allow safe commands and block dangerous ones. Hooks are commands that always run at a given moment, for things that must not be forgotten, such as formatting.",
        [[`{
  "permissions": {
    "allow": ["Bash(npm test:*)", "Bash(git diff:*)"],
    "deny": ["Read(./.env)"]
  },
  "hooks": {
    "PostToolUse": [{
      "matcher": "Edit|Write",
      "hooks": [{ "type": "command", "command": "jq -r '.tool_input.file_path' | xargs npx prettier --write --ignore-unknown" }]
    }]
  }
}`, ""]]],
      ["Chạy trong script", "Running in scripts",
        "`claude -p` trả lời một lần rồi thoát, hợp cho CI. Chỉ mở đúng công cụ cần bằng `--allowedTools`. Với repo lạ, thêm `--bare` để không nạp hook và MCP của repo đó.",
        "`claude -p` answers once and exits, which suits CI. Allow only the tools it needs with `--allowedTools`. For unfamiliar repos add `--bare` so their hooks and MCP servers aren't loaded.",
        [[`claude -p "What does the auth module do?"
git diff main | claude -p "Review this diff for bugs" --output-format json
claude -p "Fix the failing test" --allowedTools "Read,Edit,Bash(npm test:*)"`, "", "sh"]]]
    ]],
    ["Đọc code AI viết", "Reading AI-written code", [
      ["Hỏi để hiểu", "Asking to understand",
        "Không cần đọc từng dòng, nhưng cần trả lời được: dữ liệu đi từ đâu tới đâu, ai được làm, và hỏng thì sao. Yêu cầu AI chỉ rõ file và dòng để bạn kiểm chứng, thay vì chỉ nghe tóm tắt.",
        "You don't have to read every line, but you should be able to answer where data comes from and goes, who may do it, and what happens on failure. Ask for files and line numbers so you can verify instead of trusting a summary.",
        [[`Trace what happens when a user uploads a file, from the form to the disk.
Give file and line for each step. Then list what can fail at each step
and what the user sees. Do not change anything.`, "", "text"]]],
      ["Giao việc để dễ kiểm tra", "Asking for work you can check",
        "Yêu cầu test thất bại trước rồi mới sửa. Giới hạn phạm vi file. Câu \"đã xong\" chỉ đáng tin khi có output của lệnh kiểm tra đi kèm.",
        "Ask for a failing test before the fix. Limit which files may change. \"Done\" is only worth believing when it comes with the output of the check.",
        [[`Bug: a 100% discount shows a negative total.
1. Write a test that fails because of this. Show me the failure.
2. Fix it in src/cart.py only.
3. Run the whole test suite and paste the summary line.`, "", "text"]]],
      ["Danh sách soát nhanh", "A quick review list",
        "Chạy danh sách này với mọi thay đổi lớn. Mục nào không trả lời được thì hỏi tiếp, đừng merge.",
        "Go through this list for every large change. If you can't answer an item, keep asking rather than merging.",
        [[`Files      any file changed that I did not ask for?
Tests      any test deleted, skipped or loosened?
Errors     any catch that hides a failure?
Data       any delete, migration or overwrite? is there a backup?
Access     does every endpoint check who is asking?
Secrets    any key or password in the code?
Packages   any new dependency? is it real and needed?`, "", "text"]]]
    ]]
];
