LESSONS["docusaurus"] = [
    ["Dùng Docusaurus", "Using Docusaurus", [
      ["Dựng trang đầu tiên", "Your first site",
        "Cần Node.js 20 trở lên. Trang chạy ở http://localhost:3000.",
        "Needs Node.js 20 or later. The site runs at http://localhost:3000.",
        [[`npx create-docusaurus@latest my-docs classic --typescript
cd my-docs
npm run start
npm run build`, "", "sh"]]],
      ["Một trang tài liệu", "A docs page",
        "Lưu thành `docs/install.md`. Khối `:::` thành hộp lưu ý.",
        "Save it as `docs/install.md`. A `:::` block becomes a callout.",
        [[`---
sidebar_position: 2
title: Install
---

Run the installer:

\`\`\`bash
npm install my-lib
\`\`\`

:::tip
Use Node.js 20 or later.
:::`, "", "markdown"]]]
    ]]
];
