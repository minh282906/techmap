LESSONS["slidev"] = [
    ["Dùng Slidev", "Using Slidev", [
      ["Tạo bài mới", "Starting a deck",
        "Cần Node.js 22.22 trở lên.",
        "Needs Node.js 22.22 or later.",
        [[`pnpm create slidev my-talk
cd my-talk
pnpm dev`, "", "sh"]]],
      ["Viết slide", "Writing slides",
        "Số trong ngoặc nhọn làm sáng từng dòng code mỗi lần bấm. Đoạn chú thích cuối slide là ghi chú cho người nói.",
        "Numbers in braces highlight code lines click by click. The comment at the end of a slide is your speaker notes.",
        [[`---
theme: seriph
title: Faster queries
---

# Faster queries

---
layout: center
---

## Add an index

\`\`\`sql {1|2}
CREATE INDEX ON orders (user_id);
SELECT * FROM orders WHERE user_id = 42;
\`\`\`

<!-- Mention the 3 s to 20 ms drop -->`, "", "markdown"]]],
      ["Xuất PDF", "Exporting a PDF",
        "Gói export tách riêng nên phải cài thêm.",
        "The export package is separate, so install it first.",
        [[`pnpm add -D @slidev/export playwright-chromium
pnpm slidev export
pnpm slidev export --format pptx`, "", "sh"]]]
    ]]
];
