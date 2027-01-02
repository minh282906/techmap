LESSONS["cursor"] = [
    ["Dùng Grok Build (trước là Cursor)", "Using Grok Build (formerly Cursor)", [
      ["Tab và agent", "Tab and the agent",
        "App mở ra ở Agents Window. Muốn vào IDE thì chọn Open IDE trong menu, hoặc bấm `Ctrl+Shift+N` trên Windows. Trong IDE, Tab gợi ý chỗ sửa kế tiếp, không chỉ phần đang gõ. Agent dành cho việc nhiều file. Dùng `@` để đưa đúng file vào yêu cầu, và xem từng phần diff trước khi nhận.",
        "The app opens in the Agents Window. For the IDE, choose Open IDE in the menu, or press `Ctrl+Shift+N` on Windows. In the IDE, Tab suggests the next edit, not just the text you're typing. The agent handles multi-file work. Use `@` to attach the right files, and read each diff before accepting it.",
        [[`@src/cart.ts @tests/cart.test.ts
Apply the discount before tax. Add a test for a 100% discount.`, "", "text"]]],
      ["Rule theo dự án", "Project rules",
        "Rule nằm trong `.cursor/rules` và phải có đuôi `.mdc`. `globs` tự gắn rule khi làm với file khớp. Muốn đơn giản thì dùng `AGENTS.md`.",
        "Rules live in `.cursor/rules` and need the `.mdc` extension. `globs` attaches a rule when matching files are in play. For something simpler, use `AGENTS.md`.",
        [[`---
description: API route conventions
globs: src/api/**/*.ts
alwaysApply: false
---
- Validate input with zod before touching the database.
- Return errors as { error: string } with the right status code.`, ""]]],
      ["Giữ quyền kiểm soát", "Staying in control",
        "Commit trước khi giao việc lớn để lùi lại dễ dàng. Chia thành bước nhỏ có test. Thêm file nhạy cảm vào `.cursorignore`, nhưng vẫn đừng để khóa thật trong repo, vì lệnh terminal của agent vẫn có thể đọc được.",
        "Commit before handing over a big job so you can roll back. Split work into small steps with tests. List sensitive files in `.cursorignore`, and still keep real keys out of the repo, because the agent's terminal commands can read them anyway.",
        [[`.env*
secrets/
*.pem`, ""]]]
    ]]
];
