LESSONS["kmp"] = [
    ["Dùng Kotlin Multiplatform", "Using Kotlin Multiplatform", [
      ["Cấu trúc dự án", "Project layout",
        "Tạo dự án ở trang kmp.jetbrains.com hoặc trong Android Studio. Phần chung nằm ở `commonMain`.",
        "Create a project at kmp.jetbrains.com or in Android Studio. Shared code lives in `commonMain`.",
        [[`shared/src/commonMain/kotlin    code for every platform
shared/src/androidMain/kotlin   only Android
shared/src/iosMain/kotlin       only iOS
androidApp/                     the Android app
iosApp/                         the Xcode project`, "", "text"]]],
      ["expect và actual", "expect and actual",
        "Phần chung nói \"cần cái này\", mỗi nền tảng tự trả lời.",
        "Shared code says \"I need this\" and each platform answers.",
        [[`// commonMain
expect fun platformName(): String
fun greeting() = "Hello from \${platformName()}"

// androidMain
actual fun platformName() = "Android \${android.os.Build.VERSION.SDK_INT}"

// iosMain
import platform.UIKit.UIDevice
actual fun platformName() = "iOS \${UIDevice.currentDevice.systemVersion}"`, "", "text"]]],
      ["Gọi API chung cho hai app", "One API client for both apps",
        "Viết một lần, cả hai app dùng. Swift thấy hàm này như một hàm `async`.",
        "Written once and used by both apps. Swift sees it as an `async` function.",
        [[`import io.ktor.client.HttpClient
import io.ktor.client.call.body
import io.ktor.client.plugins.contentnegotiation.ContentNegotiation
import io.ktor.client.request.get
import io.ktor.serialization.kotlinx.json.json
import kotlinx.serialization.Serializable

@Serializable
data class Product(val id: Int, val name: String)

class ShopApi {
    private val client = HttpClient { install(ContentNegotiation) { json() } }

    @Throws(Exception::class)
    suspend fun products(): List<Product> =
        client.get("https://api.example.com/products").body()
}`, "", "text"]]]
    ]]
];
