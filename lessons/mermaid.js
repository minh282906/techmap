LESSONS["mermaid"] = [
    ["Dùng Mermaid", "Using Mermaid", [
      ["Sơ đồ luồng trong README", "A flowchart in a README",
        "Dán vào file Markdown trên GitHub là hiện thành hình.",
        "Paste it into a Markdown file on GitHub and it renders.",
        [[`\`\`\`mermaid
flowchart LR
  A[Browser] --> B[API]
  B --> C[(Database)]
  B --> D{Paid?}
  D -->|Yes| E[Ship]
  D -->|No| F[Remind]
\`\`\``, "", "markdown"]]],
      ["Sơ đồ trình tự", "A sequence diagram",
        "Hợp để giải thích ai gọi ai, theo thứ tự nào.",
        "Good for showing who calls whom, in what order.",
        [[`sequenceDiagram
  Browser->>API: POST /orders
  API->>Database: INSERT
  Database-->>API: id 1042
  API-->>Browser: 201 Created`, "", "mermaid"]]]
    ]]
];
