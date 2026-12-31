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
    ]],
    ["Harness là gì", "What a harness is", [
      ["Agent = model + harness", "Agent = model + harness",
        "Model chỉ nhận chữ và trả ra chữ. Harness là phần còn lại: đưa gì cho model đọc, model được gọi tool nào, lệnh nào bị chặn, khi nào dừng. Claude Code, Codex, OpenCode đều là harness.",
        "A model only takes text in and gives text out. The harness is everything else: what the model reads, which tools it may call, which commands are blocked, and when to stop. Claude Code, Codex and OpenCode are all harnesses.",
        [[`context      what the model sees: rules, files, shortened history
tools        read, edit, run, search
permissions  allow, ask or deny each action
sandbox      what a command can reach even when allowed
loop         call the model, run the tool, send the result back
checks       tests and linters that say whether it worked`, "", "text"]]],
      ["Một harness trong 27 dòng", "A harness in 27 lines",
        "Model ở đây là đồ giả để bạn thấy rõ vòng lặp. Nó đòi xóa file, nhưng quyền nằm trong code của harness nên lệnh bị chặn, không phụ thuộc model có nghe lời hay không.",
        "The model here is a stand-in so the loop is easy to see. It asks to delete a file, but permissions live in the harness code, so the call is denied whether or not the model behaves.",
        [[`import json

files = {"cart.py": "total = price - discount"}
allowed = {"read_file"}                      # permissions live outside the model

def read_file(name):
    return files.get(name, "no such file")

def fake_model(messages):                    # stands in for a real API call
    done = [m for m in messages if m["role"] == "tool"]
    steps = [
        {"tool": "read_file", "args": {"name": "cart.py"}},
        {"tool": "delete_file", "args": {"name": "cart.py"}},
        {"answer": "The discount is never checked."},
    ]
    return steps[len(done)]

messages = [{"role": "user", "content": "Find the bug in cart.py"}]
for turn in range(5):                        # a limit, so it cannot run forever
    reply = fake_model(messages)
    if "answer" in reply:
        print("answer:", reply["answer"])
        break
    name = reply["tool"]
    result = read_file(**reply["args"]) if name in allowed else "denied"
    print(name, "->", result)
    messages.append({"role": "tool", "content": json.dumps(result)})`, `read_file -> total = price - discount
delete_file -> denied
answer: The discount is never checked.`, "python"]]],
      ["Đo harness thì cẩn thận", "Measuring harnesses with care",
        "Cùng một model, đổi harness có thể ra kết quả khác. Nhưng chạy lại đúng harness cũ cũng ra khác. Một nghiên cứu tháng 10/2026 thử 7 model với 3 harness: không harness nào luôn dẫn đầu, và phần lớn chênh lệch chỉ cỡ một lần chạy lại.",
        "With the same model, a different harness can give a different result. So can simply rerunning the same harness. An October 2026 study ran 7 models through 3 harnesses: none led consistently, and most differences were about the size of a rerun.",
        [[`Same model, same tasks, same limits on time and money.
Run every setup several times, not once.
Write down: tasks passed, cost, time, how often you had to step in.
Use tasks from your own project. Ignore gaps smaller than a rerun.

Source: arxiv.org/abs/2610.04433`, "", "text"]]],
      ["Prompt, context, harness", "Prompt, context, harness",
        "Ba việc lồng nhau chứ không thay nhau. Việc ngắn thì prompt rõ là đủ. Agent chạy dài thì phần quanh nó quyết định nhiều hơn. Model giỏi lên thì phần hướng dẫn tỉ mỉ có thể thừa, còn quyền, sandbox và test vẫn cần.",
        "These nest inside each other rather than replace each other. For a short task a clear prompt is enough. For long agent runs, what surrounds it matters more. As models improve, detailed step-by-step guidance may become unnecessary; permissions, a sandbox and tests stay useful.",
        [[`prompt    how you word one request
context   everything the model sees for this step
harness   the system that runs the steps and checks them

Agent keeps repeating a mistake?
  1. can a test or linter catch it?      add the check
  2. can a permission rule stop it?      add the rule
  3. otherwise, one line in CLAUDE.md`, "", "text"]]]
    ]]
];
