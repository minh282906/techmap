LESSONS["android-studio"] = [
    ["Dùng Android Studio", "Using Android Studio", [
      ["Dự án và emulator", "Projects and emulators",
        "Thiết lập app nằm trong `app/build.gradle.kts`. `minSdk` là bản Android thấp nhất, `targetSdk` là bản đã kiểm tra. Emulator nhanh khi dùng image đúng kiến trúc CPU của máy.",
        "App settings live in `app/build.gradle.kts`. `minSdk` is the oldest Android supported and `targetSdk` the version you tested. The emulator is fast when the image matches your CPU architecture.",
        [[`android {
    namespace = "com.example.shop"
    compileSdk = 36
    defaultConfig {
        applicationId = "com.example.shop"
        minSdk = 26
        targetSdk = 36
        versionCode = 12
        versionName = "1.4.0"
    }
}`, ""]]],
      ["Logcat và công cụ", "Logcat and tools",
        "Lọc Logcat theo app để khỏi lẫn log hệ thống. Layout Inspector xem cây giao diện đang chạy, Profiler đo CPU và bộ nhớ.",
        "Filter Logcat by app to hide system noise. Layout Inspector shows the live UI tree and the Profiler measures CPU and memory.",
        [[`package:mine level:error
package:mine tag:Checkout`, ""]]],
      ["adb và bản phát hành", "adb and release builds",
        "Google Play nhận file `.aab` đã ký. Giữ keystore ngoài repo và sao lưu.",
        "Google Play takes a signed `.aab`. Keep the keystore out of the repo and back it up.",
        [[`adb devices
adb install -r app/build/outputs/apk/debug/app-debug.apk
adb logcat --pid=$(adb shell pidof -s com.example.shop)
./gradlew bundleRelease`, "", "sh"]]]
    ]]
];
