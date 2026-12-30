LESSONS["android"] = [
    ["Nền tảng Android", "The Android platform", [
      ["Vòng đời và tiến trình", "Lifecycle and processes",
        "Hệ thống có thể hủy màn hình khi xoay máy hoặc thiếu bộ nhớ. State giao diện để trong `ViewModel`, dữ liệu phải lưu xuống đĩa. Bật Don't keep activities để thử.",
        "The system may destroy a screen on rotation or low memory. Keep UI state in a `ViewModel` and save data to disk. Turn on Don't keep activities to test this.",
        [[`adb shell am kill com.example.shop
adb shell am start -n com.example.shop/.MainActivity
adb shell dumpsys activity activities | grep mResumed`, "", "sh"]]],
      ["Quyền", "Permissions",
        "Quyền nhạy cảm phải hỏi lúc chạy, đúng lúc cần dùng. Chọn ảnh thì dùng Photo Picker, không cần xin quyền.",
        "Sensitive permissions are requested at runtime, when needed. Use the Photo Picker for images: it needs no permission.",
        [[`val ask = rememberLauncherForActivityResult(ActivityResultContracts.RequestPermission()) { granted ->
    if (granted) startCamera() else showWhy()
}
Button(onClick = { ask.launch(Manifest.permission.CAMERA) }) { Text("Scan") }`, ""]]],
      ["Việc nền", "Background work",
        "Android giới hạn chạy nền để giữ pin. Việc cần chắc chắn hoàn thành giao cho WorkManager.",
        "Android limits background work to save battery. Give work that must finish to WorkManager.",
        [[`val sync = PeriodicWorkRequestBuilder<SyncWorker>(6, TimeUnit.HOURS)
    .setConstraints(Constraints(requiredNetworkType = NetworkType.UNMETERED))
    .build()
WorkManager.getInstance(context)
    .enqueueUniquePeriodicWork("sync", ExistingPeriodicWorkPolicy.KEEP, sync)`, ""]]]
    ]]
];
