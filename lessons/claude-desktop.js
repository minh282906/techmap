LESSONS["claude-desktop"] = [
    ["Dùng Claude Desktop", "Using Claude Desktop", [
      ["Ba chế độ", "Three modes",
        "Chat để hỏi đáp, Cowork cho việc với file và tài liệu, Code là Claude Code có giao diện: xem diff, chạy nhiều phiên. Trong repo Git, bật Worktree để mỗi phiên sửa một bản sao riêng, không đụng nhau.",
        "Chat answers questions, Cowork handles files and documents, and Code is Claude Code with a UI for diffs and parallel sessions. In a Git repo, turn on Worktree so each session edits its own copy.",
        []],
      ["Nối công cụ qua MCP", "Connecting tools with MCP",
        "MCP server cho Claude dùng dữ liệu và công cụ trên máy. Mở file cấu hình từ Settings, phần Developer. Chỉ cài server bạn tin và chỉ mở đúng thư mục cần.",
        "MCP servers give Claude local data and tools. Open the config file from Settings, under Developer. Install only servers you trust and expose only the folders you need.",
        [[`{
  "mcpServers": {
    "files": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-filesystem", "/Users/an/Documents/notes"]
    }
  }
}`, ""]]]
    ]]
];
