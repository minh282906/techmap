LESSONS["vscode"] = [
    ["Dùng VS Code", "Using VS Code", [
      ["Phím tắt cần nhớ", "Shortcuts to know",
        "Command Palette mở được mọi lệnh. Trên macOS thay `Ctrl` bằng `Cmd`.",
        "The Command Palette reaches every command. On macOS use `Cmd` instead of `Ctrl`.",
        [[`Ctrl+Shift+P   Command Palette      Ctrl+P         open a file
F12            go to definition     Shift+F12      find references
F2             rename symbol        Ctrl+.         quick fix
Ctrl+D         select next match    Alt+Click      add a cursor
Ctrl+\`         terminal             Ctrl+Shift+F   search the project`, "", "text"]]],
      ["Thiết lập theo dự án", "Project settings",
        "Commit `.vscode/settings.json` và `extensions.json` để cả đội dùng chung format và được gợi ý đúng extension.",
        "Commit `.vscode/settings.json` and `extensions.json` so the team shares formatting and gets the right extension suggestions.",
        [[`{
  "editor.formatOnSave": true,
  "editor.defaultFormatter": "esbenp.prettier-vscode",
  "editor.codeActionsOnSave": { "source.fixAll.eslint": "explicit" },
  "[python]": { "editor.defaultFormatter": "charliermarsh.ruff" },
  "files.exclude": { "**/dist": true }
}`, ""]]],
      ["Debug", "Debugging",
        "Khai cách chạy trong `launch.json` rồi bấm F5. Chuột phải vào breakpoint để thêm điều kiện, hoặc đổi thành logpoint để in giá trị mà không sửa code.",
        "Describe the launch in `launch.json` and press F5. Right-click a breakpoint to add a condition, or make it a logpoint that prints without editing code.",
        [[`{
  "version": "0.2.0",
  "configurations": [
    { "name": "Server", "type": "node", "request": "launch", "program": "\${workspaceFolder}/server.js",
      "envFile": "\${workspaceFolder}/.env", "skipFiles": ["<node_internals>/**"] },
    { "name": "Browser", "type": "chrome", "request": "launch", "url": "http://localhost:5173" }
  ]
}`, ""]]],
      ["Làm việc từ xa", "Working remotely",
        "Remote SSH, WSL và Dev Containers chạy phần xử lý ở máy đích, giao diện vẫn ở máy bạn. Dev Container mô tả môi trường trong repo nên người mới mở lên là chạy được.",
        "Remote SSH, WSL and Dev Containers run the backend on the target while the UI stays local. A Dev Container describes the environment in the repo, so newcomers can open it and run.",
        [[`{
  "name": "shop",
  "image": "mcr.microsoft.com/devcontainers/typescript-node:22",
  "forwardPorts": [3000],
  "postCreateCommand": "npm ci",
  "customizations": { "vscode": { "extensions": ["dbaeumer.vscode-eslint"] } }
}`, ""]]]
    ]]
];
