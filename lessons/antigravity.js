LESSONS["antigravity"] = [
    ["Dùng Antigravity IDE", "Using Antigravity IDE", [
      ["Nhận hay bỏ thay đổi", "Accepting or rejecting changes",
        "Bấm `Tab` để nhận completion. Khi agent sửa file, chỗ đổi được tô ngay trong editor: bấm Accept hoặc Reject từng chỗ, hoặc comment vào dòng để agent làm lại.",
        "Press `Tab` to take a completion. When the agent edits a file, changes are highlighted in the editor: Accept or Reject each one, or comment on a line to have it redone.",
        []],
      ["Rule", "Rules",
        "`AGENTS.md` ở gốc dự án luôn được nạp. Rule theo loại file để trong `.agents/rules`.",
        "`AGENTS.md` at the project root always loads. Rules for certain file types go in `.agents/rules`.",
        [[`---
trigger: glob
globs: "*.ts, *.tsx"
description: "TypeScript conventions"
---
- Avoid \`any\`; use \`unknown\` and narrow the type.
- Export explicit return types on public functions.`, ""]]],
      ["Giữ editor đang dùng", "Keeping your own editor",
        "VS Code, Visual Studio và Eclipse có extension với đủ bảng agent. JetBrains, Android Studio, Zed và Xcode gọi Antigravity trong khung agent có sẵn của chúng qua lệnh `agy acp`.",
        "VS Code, Visual Studio and Eclipse have extensions with the full agent panel. JetBrains, Android Studio, Zed and Xcode run Antigravity in their own agent panel through `agy acp`.",
        []]
    ]]
];
