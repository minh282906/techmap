LESSONS["mcp"] = [
    ["Dùng MCP", "Using MCP", [
      ["Viết một server", "Writing a server",
        "Tên hàm, kiểu tham số và docstring được gửi cho model. Ví dụ dùng SDK Python bản 2, hướng dẫn cũ viết là `FastMCP`.",
        "The function name, types and docstring are sent to the model. This uses version 2 of the Python SDK; older guides call it `FastMCP`.",
        [[`from mcp.server import MCPServer

mcp = MCPServer("shop")
STOCK = {"pen": 12, "book": 0}


@mcp.tool()
def check_stock(item: str) -> str:
    """Return how many units of an item are in stock."""
    if item not in STOCK:
        return f"Unknown item: {item}"
    return f"{item}: {STOCK[item]}"


if __name__ == "__main__":
    mcp.run()`, "", "python"]]],
      ["Thử server", "Testing the server",
        "Inspector là trang web để bấm thử từng công cụ trước khi đưa cho AI.",
        "The Inspector is a web page for trying each tool before an AI uses it.",
        [[`uv add "mcp[cli]"
uv run mcp dev server.py`, "", "sh"]]],
      ["Nối vào app AI", "Connecting it to an AI app",
        "Claude Code thêm bằng lệnh. Nhiều app khác đọc file JSON dạng dưới.",
        "Claude Code adds it with a command. Many other apps read JSON like this.",
        [[`claude mcp add shop -- uv --directory /path/to/shop run server.py
claude mcp list`, "", "sh"],
        [`{
  "mcpServers": {
    "shop": {
      "command": "uv",
      "args": ["--directory", "/path/to/shop", "run", "server.py"]
    }
  }
}`, "", "json"]]]
    ]]
];
