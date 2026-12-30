LESSONS["markdown"] = [
    ["Viết tài liệu", "Writing documents", [
      ["Cú pháp cơ bản", "Basic syntax",
        "Dấu `#` là tiêu đề, `**` là chữ đậm, `-` là danh sách. Nhớ để một dòng trống giữa các khối. Muốn xuống dòng trong cùng một đoạn thì kết thúc dòng bằng dấu `\\`.",
        "`#` makes a heading, `**` makes bold and `-` makes a list. Leave a blank line between blocks. To break a line inside a paragraph, end it with `\\`.",
        [[`# Shop

A small online shop built with **Django**.

## Run it locally

1. Install the dependencies
2. Start the server

- Docs: [setup guide](docs/setup.md)
- Screenshot: ![Home page](docs/home.png)

> Needs Python 3.12 or newer.`, "", "text"]]],
      ["Bảng, checklist, code", "Tables, checklists, code",
        "Phần này thuộc bản mở rộng của GitHub (GFM), nhiều nơi khác cũng hỗ trợ. Ghi tên ngôn ngữ sau ba dấu backtick để code được tô màu.",
        "These come from GitHub's extended version (GFM), which many other tools support too. Put the language name after the three backticks to get highlighting.",
        [[`| Command | What it does |
| --- | --- |
| \`uv sync\` | Install packages |
| \`uv run pytest\` | Run the tests |

- [x] Cart
- [ ] Payment

\`\`\`python
print("Hello")
\`\`\``, "", "text"]]],
      ["Sơ đồ, công thức", "Diagrams, formulas",
        "GitHub vẽ được sơ đồ Mermaid và công thức viết theo cú pháp LaTeX ngay trong Markdown. Nơi khác có thể chỉ hiện chữ thô, nên thử trước ở chỗ bạn sẽ đăng.",
        "GitHub draws Mermaid diagrams and LaTeX-style formulas inside Markdown. Other tools may show only the raw text, so test where you plan to publish.",
        [[`\`\`\`mermaid
flowchart LR
  Browser --> Caddy --> Django --> PostgreSQL
\`\`\`

Total: $\\sum_{i=1}^{n} p_i q_i$`, "", "text"]]]
    ]]
];
