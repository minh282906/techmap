LESSONS["codex"] = [
    ["Dùng Codex", "Using Codex", [
      ["Chạy và cấu hình", "Running and configuring",
        "Sandbox giới hạn lệnh được đụng vào đâu, approval policy quyết định khi nào phải hỏi. Đây là hai thứ riêng, cấu hình trong `~/.codex/config.toml`.",
        "The sandbox limits what commands can touch, and the approval policy decides when to ask. They're separate settings in `~/.codex/config.toml`.",
        [[`approval_policy = "on-request"
sandbox_mode = "workspace-write"
model_reasoning_effort = "medium"
web_search = "cached"`, ""],
        [`npm install -g @openai/codex
cd shop && codex`, "", "sh"]]],
      ["AGENTS.md", "AGENTS.md",
        "Codex đọc `AGENTS.md` ở repo và thư mục con. Nhiều agent khác cũng đọc file này, nên một file dùng được cho cả đội.",
        "Codex reads `AGENTS.md` in the repo and its subfolders. Many other agents read it too, so one file serves the whole team.",
        [[`# AGENTS.md
- Install with \`pnpm install\`, test with \`pnpm test\`.
- Use the existing helpers in \`src/lib\` before adding new ones.
- Do not change database migrations that are already merged.`, "", "text"]]],
      ["Chạy không tương tác", "Non-interactive runs",
        "`codex exec` nhận yêu cầu, làm xong thì thoát. Trong CI hãy bắt đầu với quyền chỉ đọc.",
        "`codex exec` takes a request and exits when done. Start with read-only access in CI.",
        [[`codex exec --sandbox read-only "List risky changes in the last commit"
codex exec --sandbox workspace-write "Fix the lint errors"`, "", "sh"]]]
    ]]
];
