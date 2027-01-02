LESSONS["linear"] = [
    ["Dùng Linear", "Using Linear", [
      ["Đóng việc bằng pull request", "Closing issues from a pull request",
        "Viết từ khóa trước mã việc trong tên hoặc mô tả pull request. `Refs` chỉ nối, không đóng.",
        "Put a magic word before the key in the pull request title or description. `Refs` links without closing.",
        [[`git commit -m "Fixes ENG-123: round the cart total"
git commit -m "Refs ENG-130: add a failing test"`, "", "sh"]]],
      ["Hỏi việc qua API và MCP", "Reading issues by API and MCP",
        "API key cá nhân gửi thẳng, không có chữ Bearer. Claude Code nối bằng MCP.",
        "A personal API key is sent as is, without Bearer. Claude Code connects through MCP.",
        [[`curl https://api.linear.app/graphql \\
  -H "Authorization: $LINEAR_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{"query": "{ issues { nodes { id title } } }"}'

claude mcp add --transport http linear-server https://mcp.linear.app/mcp`, "", "sh"]]]
    ]]
];
