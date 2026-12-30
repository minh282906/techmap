LESSONS["ktor"] = [
    ["Dùng Ktor", "Using Ktor", [
      ["Routing và plugin", "Routing and plugins",
        "Server chỉ có những gì bạn `install`. Handler là coroutine nên gọi hàm `suspend` trực tiếp.",
        "A server has only what you `install`. Handlers are coroutines, so they call `suspend` functions directly.",
        [[`@Serializable data class User(val id: Int, val name: String)

fun main() {
    embeddedServer(Netty, port = 8080, module = Application::module).start(wait = true)
}

fun Application.module() {
    install(ContentNegotiation) { json() }
    routing {
        get("/users/{id}") {
            val id = call.parameters["id"]?.toIntOrNull()
                ?: return@get call.respond(HttpStatusCode.BadRequest)
            call.respond(repo.find(id) ?: return@get call.respond(HttpStatusCode.NotFound))
        }
    }
}`, ""]]],
      ["Xử lý lỗi", "Error handling",
        "`StatusPages` đổi exception thành phản hồi ở một chỗ. Code chặn thread như JDBC phải bọc trong `Dispatchers.IO`.",
        "`StatusPages` maps exceptions to responses in one place. Wrap thread-blocking code such as JDBC in `Dispatchers.IO`.",
        [[`install(StatusPages) {
    exception<IllegalArgumentException> { call, e ->
        call.respond(HttpStatusCode.BadRequest, mapOf("error" to e.message))
    }
}
suspend fun find(id: Int): User? = withContext(Dispatchers.IO) { jdbcFind(id) }`, ""]]],
      ["Test và client", "Tests and the client",
        "`testApplication` chạy app trong bộ nhớ, không mở cổng. HTTP client của Ktor dùng chung được với Android và iOS.",
        "`testApplication` runs the app in memory with no open port. Ktor's HTTP client can be shared with Android and iOS.",
        [[`@Test
fun missingUser() = testApplication {
    application { module() }
    assertEquals(HttpStatusCode.NotFound, client.get("/users/999").status)
}`, ""]]]
    ]]
];
