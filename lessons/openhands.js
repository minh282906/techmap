LESSONS["openhands"] = [
    ["Dùng OpenHands", "Using OpenHands", [
      ["Chạy trong Docker", "Running in Docker",
        "Agent chỉ thấy thư mục projects. Xong thì mở http://localhost:8000/canvas. Trên Linux, thư mục này phải cho user 10001 trong container đọc và ghi.",
        "The agent sees only the projects folder. Then open http://localhost:8000/canvas. On Linux, user 10001 in the container must be able to read and write that folder.",
        [[`docker run -it --rm \\
  -p 127.0.0.1:8000:8000 \\
  -e AGENT_CANVAS_ALLOW_LAN_SESSION_KEY=true \\
  -v openhands-state:/home/openhands/.openhands \\
  -v "$HOME/projects:/projects" \\
  ghcr.io/openhands/agent-canvas:1.60.1`, "", "sh"]]],
      ["Cài thẳng trên máy", "Installing directly",
        "Cần Node.js 24 trở lên và uv. Cách này không có sandbox: agent đụng được mọi file của bạn.",
        "Needs Node.js 24 or newer and uv. There is no sandbox this way: the agent can reach all your files.",
        [[`npm install -g @openhands/agent-canvas
agent-canvas`, "", "sh"]]]
    ]]
];
