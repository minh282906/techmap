LESSONS["opencode"] = [
    ["Dùng OpenCode", "Using OpenCode", [
      ["Chọn model", "Choosing a model",
        "Chạy `opencode` trong dự án, kết nối nhà cung cấp rồi chọn model theo dạng `provider/model`. Chi phí tính theo khóa API của bạn, nên đặt hạn mức ở phía nhà cung cấp.",
        "Run `opencode` in a project, connect a provider and pick a model as `provider/model`. Costs go to your own API key, so set a spending limit with the provider.",
        [[`npm install -g @opencode/cli
cd shop && opencode`, "", "sh"],
        [`/connect
/models`, "", "text"]]],
      ["Quyền", "Permissions",
        "Luật xét theo thứ tự, luật khớp cuối cùng thắng, nên đặt luật chung trước rồi tới ngoại lệ. Bản 1 dùng tên trường khác, xem hướng dẫn chuyển đổi nếu có cấu hình cũ.",
        "Rules apply in order and the last match wins, so put the general rule first and exceptions after. Version 1 used different field names; see the migration guide for old configs.",
        [[`{
  "$schema": "https://opencode.ai/config.json",
  "permissions": [
    { "action": "shell", "resource": "*", "effect": "ask" },
    { "action": "shell", "resource": "git diff *", "effect": "allow" },
    { "action": "shell", "resource": "git push *", "effect": "deny" }
  ]
}`, ""]]],
      ["Subagent riêng", "Custom subagents",
        "Khai agent bằng file Markdown. Ví dụ này chỉ đọc và nhận xét, không sửa được file.",
        "Define an agent in a Markdown file. This one can read and comment but not edit files.",
        [[`---
description: Reviews the current changes
mode: subagent
permissions:
  - action: edit
    resource: "*"
    effect: deny
---
Review the current changes. List findings by severity with file and line.`, ""]]]
    ]]
];
