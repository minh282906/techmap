LESSONS["electron"] = [
    ["Dùng Electron", "Using Electron", [
      ["Main và renderer", "Main and renderer",
        "Main process chạy Node.js, tạo cửa sổ và gọi hệ điều hành. Renderer là trang web. Giữ `contextIsolation` bật và `nodeIntegration` tắt, đó là mặc định và là hàng rào chính.",
        "The main process runs Node.js, creates windows and talks to the OS. The renderer is a web page. Keep `contextIsolation` on and `nodeIntegration` off: those defaults are your main protection.",
        [[`const { app, BrowserWindow } = require("electron");
const path = require("node:path");

app.whenReady().then(() => {
  const win = new BrowserWindow({
    width: 1000, height: 700,
    webPreferences: { preload: path.join(__dirname, "preload.js") }
  });
  win.loadFile("index.html");
});`, ""]]],
      ["IPC qua preload", "IPC through preload",
        "Preload mở đúng vài hàm cho trang web. Không đưa nguyên `ipcRenderer` ra, và main phải kiểm tra tham số vì trang có thể bị chèn mã.",
        "Preload exposes only a few functions to the page. Never expose `ipcRenderer` itself, and validate arguments in main, since the page could be compromised.",
        [[`// preload.js
const { contextBridge, ipcRenderer } = require("electron");
contextBridge.exposeInMainWorld("files", { open: () => ipcRenderer.invoke("files:open") });

// main.js
ipcMain.handle("files:open", async () => {
  const { canceled, filePaths } = await dialog.showOpenDialog();
  return canceled ? null : fs.readFile(filePaths[0], "utf8");
});`, ""]]],
      ["Đóng gói", "Packaging",
        "Electron Forge tạo bộ cài cho từng hệ điều hành. Muốn tự cập nhật và không bị cảnh báo thì phải ký code, trên macOS còn cần notarize.",
        "Electron Forge builds installers per OS. Code signing is needed for auto-update and to avoid warnings, plus notarisation on macOS.",
        [[`npm create electron-app@latest notes
cd notes && npm start
npm run make`, "", "sh"]]]
    ]]
];
