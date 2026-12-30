LESSONS["tauri"] = [
    ["Dùng Tauri", "Using Tauri", [
      ["Command", "Commands",
        "Phần lõi viết bằng Rust, giao diện là web chạy trong webview của hệ điều hành. Hàm gắn `#[tauri::command]` gọi được từ JavaScript, `Err` trả về thành Promise bị reject.",
        "The core is Rust and the UI is web content in the OS webview. Functions marked `#[tauri::command]` are callable from JavaScript, and an `Err` rejects the Promise.",
        [[`#[tauri::command]
fn read_note(name: String) -> Result<String, String> {
    std::fs::read_to_string(format!("notes/{name}.md")).map_err(|e| e.to_string())
}

pub fn run() {
    tauri::Builder::default()
        .invoke_handler(tauri::generate_handler![read_note])
        .run(tauri::generate_context!())
        .expect("failed to start");
}`, ""],
        [`import { invoke } from "@tauri-apps/api/core";
const text = await invoke("read_note", { name: "todo" });`, ""]]],
      ["Quyền", "Permissions",
        "Từ Tauri 2, mỗi cửa sổ chỉ được dùng API của plugin đã khai trong file capability. Cấp đúng quyền cần, giới hạn đường dẫn khi mở filesystem.",
        "Since Tauri 2 each window can use only the plugin APIs listed in a capability file. Grant exactly what's needed and scope paths when opening the filesystem.",
        [[`{
  "identifier": "main",
  "windows": ["main"],
  "permissions": [
    "core:default",
    { "identifier": "fs:allow-read-text-file", "allow": [{ "path": "$APPDATA/notes/*" }] }
  ]
}`, ""]]],
      ["Chạy và đóng gói", "Running and bundling",
        "Bộ cài nhỏ vì không kèm trình duyệt. Đổi lại phải thử trên từng hệ: WebView2 ở Windows, WebKit ở macOS và Linux.",
        "Installers are small because no browser is bundled. In return, test on every OS: WebView2 on Windows, WebKit on macOS and Linux.",
        [[`npm create tauri-app@latest
npm run tauri dev
npm run tauri build`, "", "sh"]]]
    ]]
];
