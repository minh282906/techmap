LESSONS["notion"] = [
    ["Dùng Notion", "Using Notion", [
      ["Tạo trang bằng API", "Creating a page with the API",
        "Tạo một integration để lấy token, rồi cho nó quyền vào trang cha. Để token trong biến môi trường, không ghi vào code.",
        "Create an integration to get a token and give it access to the parent page. Keep the token in an environment variable, never in code.",
        [[`curl -X POST https://api.notion.com/v1/pages \\
  -H "Authorization: Bearer $NOTION_API_KEY" \\
  -H "Notion-Version: 2026-12-01" \\
  -H "Content-Type: application/json" \\
  -d '{"parent": {"page_id": "YOUR_PAGE_ID"}, "markdown": "# Hello from the API"}'`, "", "sh"]]],
      ["Một bảng việc gọn", "A tidy task database",
        "Năm cột này đủ cho đa số đội nhỏ. Thêm cột khi thật sự cần lọc theo nó.",
        "These five columns cover most small teams. Add one only when you really need to filter by it.",
        [[`Name      title
Status    Todo / Doing / Done
Owner     person
Due       date
Project   relation to the Projects database

View 1    board grouped by Status
View 2    calendar by Due
View 3    table where Owner = me`, "", "text"]]]
    ]]
];
