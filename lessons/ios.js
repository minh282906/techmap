LESSONS["ios"] = [
    ["Nền tảng iOS", "The iOS platform", [
      ["Sandbox và quyền", "Sandbox and permissions",
        "Mỗi app chỉ thấy thư mục của mình. Dùng camera, vị trí phải có lời giải thích trong `Info.plist`, thiếu là app bị tắt ngay khi gọi.",
        "Each app sees only its own folder. Camera and location need an explanation in `Info.plist`; without it the app is terminated when it asks.",
        [[`<key>NSCameraUsageDescription</key>
<string>Scan product barcodes</string>`, ""],
        [`let granted = await AVCaptureDevice.requestAccess(for: .video)`, ""]]],
      ["Lưu dữ liệu", "Storing data",
        "Token để trong Keychain, thiết lập nhỏ để trong UserDefaults, file tạo lại được để trong Caches vì hệ thống có thể xóa.",
        "Put tokens in the Keychain, small settings in UserDefaults and re-creatable files in Caches, which the system may clear.",
        [[`let query: [String: Any] = [
    kSecClass as String: kSecClassGenericPassword,
    kSecAttrAccount as String: "token",
    kSecValueData as String: Data(token.utf8),
]
SecItemDelete(query as CFDictionary)
let status = SecItemAdd(query as CFDictionary, nil)`, ""]]],
      ["Chạy nền và thử nghiệm", "Background work and testing",
        "App bị treo vài giây sau khi rời màn hình. Việc định kỳ đăng ký qua BGTaskScheduler, hệ thống tự chọn thời điểm. TestFlight phát bản thử cho người dùng thật.",
        "Apps are suspended seconds after leaving the screen. Register periodic work with BGTaskScheduler and the system picks the time. TestFlight distributes beta builds to real users.",
        [[`BGTaskScheduler.shared.register(forTaskWithIdentifier: "com.example.sync", using: nil) { task in
    let work = Task { await sync(); task.setTaskCompleted(success: true) }
    task.expirationHandler = { work.cancel() }
}
let request = BGAppRefreshTaskRequest(identifier: "com.example.sync")
request.earliestBeginDate = .now + 3600
try? BGTaskScheduler.shared.submit(request)`, ""]]]
    ]]
];
