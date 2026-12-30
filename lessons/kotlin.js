LESSONS["kotlin"] = [
    ["Cú pháp và kiểu dữ liệu", "Syntax and types", [
      ["Chương trình đầu tiên", "A first program",
        "Kotlin chạy trên JVM và dùng chung thư viện với Java, là ngôn ngữ chính để viết app Android. Kotlin Multiplatform chia sẻ code với iOS, web, desktop. Hàm không cần nằm trong class, không cần dấu chấm phẩy.",
        "Kotlin runs on the JVM and shares Java's libraries, and it is the main language for Android apps. Kotlin Multiplatform shares code with iOS, web and desktop. Functions needn't live in a class and semicolons aren't needed.",
        [[`fun main() {
    val name = "Kotlin"
    println("Hello $name")
}`, `Hello Kotlin`]]],
      ["val, var và kiểu", "val, var and types",
        "`val` không gán lại được, `var` thì được; ưu tiên `val`. Kiểu tự suy ra. Không có ép kiểu ngầm, phải gọi `toLong`, `toDouble`.",
        "`val` can't be reassigned and `var` can; prefer `val`. Types are inferred. There is no implicit conversion, so call `toLong` or `toDouble`.",
        [[`fun main() {
    val a = 7
    var count: Int = 0
    count += a
    println("\${a / 2} \${a / 2.0} \${a.toLong()} $count")
    println("42".toInt() + 1)
    println("4x".toIntOrNull())
    println("%.2f".format(3.14159))
}`, `3 3.5 7 7
43
null
3.14`]]],
      ["Null safety", "Null safety",
        "`String` không bao giờ null, `String?` thì có thể. `?.` gọi an toàn, `?:` cho giá trị thay thế, `!!` ép và ném lỗi nếu null nên hạn chế dùng. `?.let` chạy khối lệnh khi có giá trị.",
        "`String` is never null and `String?` may be. `?.` calls safely, `?:` gives a fallback, and `!!` forces and throws on null, so avoid it. `?.let` runs a block when there is a value.",
        [[`fun find(id: Int): String? = if (id == 1) "An" else null

fun main() {
    println(find(2)?.length ?: 0)
    find(1)?.let { println("found $it") }

    val name = find(1)
    if (name != null) println(name.uppercase())   // smart cast
}`, `0
found An
AN`],
        [`fun main() {
    val name: String? = null
    println(name.length)
}`, `line 3: Only safe (?.) or non-null asserted (!!.) calls are allowed on a nullable receiver of type 'String?'.`, "err"]]],
      ["Chuỗi", "Strings",
        "`\"$x\"` và `\"${...}\"` chèn giá trị. `==` so sánh nội dung, `===` so tham chiếu. Ba dấu nháy kép cho chuỗi nhiều dòng.",
        "`\"$x\"` and `\"${...}\"` insert values. `==` compares contents and `===` references. Triple quotes make multi-line text.",
        [[`fun main() {
    val city = "tokyo"
    println("\${city.replaceFirstChar { it.uppercase() }} \${city.take(3)} \${city.last()} \${"ky" in city}")
    println("a,b,c".split(",").joinToString("-") { it.uppercase() })
    println("""
        |name: $city
        |size: \${city.length}
    """.trimMargin())
}`, `Tokyo tok o true
A-B-C
name: tokyo
size: 5`]]]
    ]],
    ["Điều kiện, vòng lặp, collection", "Conditions, loops, collections", [
      ["if và when", "if and when",
        "Cả hai đều trả về giá trị nên không cần toán tử ba ngôi. `when` khớp theo giá trị, khoảng, kiểu hoặc điều kiện.",
        "Both return values, so there is no ternary operator. `when` matches values, ranges, types or conditions.",
        [[`fun describe(x: Any) = when (x) {
    in 1..9 -> "digit"
    is String -> "text \${x.length}"
    42, 43 -> "special"
    else -> "other"
}

fun main() {
    val score = 72
    val grade = when {
        score >= 80 -> "A"
        score >= 65 -> "B"
        else -> "C"
    }
    println(grade + " " + if (score >= 50) "pass" else "fail")
    println(listOf(5, "hi", 42, 3.5).map(::describe))
}`, `B pass
[digit, text 2, special, other]`]]],
      ["Vòng lặp", "Loops",
        "`1..5` gồm cả 5, `0..<5` thì không. Có `step`, `downTo`, `withIndex`.",
        "`1..5` includes 5 and `0..<5` doesn't. There are also `step`, `downTo` and `withIndex`.",
        [[`fun main() {
    for (i in 0..<3) print("$i ")
    for (i in 10 downTo 1 step 4) print("$i ")
    for ((i, s) in listOf("a", "b").withIndex()) print("$i$s ")

    var n = 27
    var steps = 0
    while (n != 1) {
        n = if (n % 2 == 0) n / 2 else 3 * n + 1
        steps++
    }
    println(steps)
}`, `0 1 2 10 6 2 0a 1b 111`]]],
      ["Collection", "Collections",
        "`listOf`, `mapOf` chỉ đọc; `mutableListOf`, `mutableMapOf` sửa được. Có sẵn rất nhiều phép biến đổi. Dữ liệu lớn nhiều bước thì gọi `asSequence` để tính lười.",
        "`listOf` and `mapOf` are read-only; `mutableListOf` and `mutableMapOf` can change. Many transformations are built in. For large data with many steps call `asSequence` to compute lazily.",
        [[`data class Item(val name: String, val type: String, val price: Int)

fun main() {
    val items = listOf(Item("pen", "office", 2), Item("lamp", "home", 30), Item("desk", "office", 90))
    println(items.filter { it.price > 10 }.sortedByDescending { it.price }.map { it.name })
    println("\${items.sumOf { it.price }} \${items.maxBy { it.price }.name} \${items.any { it.price > 50 }}")
    println(items.groupBy { it.type }.mapValues { (_, v) -> v.size })

    val count = mutableMapOf<String, Int>()
    for (w in "to be or not to be".split(" ")) count[w] = (count[w] ?: 0) + 1
    println(count)
    println(setOf(1, 1, 2) + 5)
}`, `[desk, lamp]
122 desk true
{office=2, home=1}
{to=2, be=2, or=1, not=1}
[1, 2, 5]`]]],
      ["Gom nhóm, cửa sổ, sequence","Grouping, windows, sequences","Thư viện collection của Kotlin rất rộng: `groupBy`, `associateWith`, `chunked`, `windowed`, `zipWithNext`. Dữ liệu lớn hoặc vô hạn thì dùng `sequence`: mỗi phần tử đi hết các bước rồi mới tới phần tử sau.","Kotlin's collection library is wide: `groupBy`, `associateWith`, `chunked`, `windowed`, `zipWithNext`. For large or endless data use a `sequence`: each item goes through every step before the next one starts.",[["fun main() {\n    val cities = listOf(\"Kyoto\", \"Nara\", \"Osaka\", \"Kobe\")\n    println(cities.groupBy { it.length })\n    println(cities.associateWith { it.first() })\n    println((1..7).chunked(3))\n    println(listOf(600, 720, 845).zipWithNext { a, b -> b - a })\n\n    val fib = generateSequence(0 to 1) { (a, b) -> b to a + b }.map { it.first }\n    println(fib.filter { it % 2 == 0 }.take(5).toList())\n}","{5=[Kyoto, Osaka], 4=[Nara, Kobe]}\n{Kyoto=K, Nara=N, Osaka=O, Kobe=K}\n[[1, 2, 3], [4, 5, 6], [7]]\n[120, 125]\n[0, 2, 8, 34, 144]"]]]
    ]],
    ["Hàm và class", "Functions and classes", [
      ["Hàm và lambda", "Functions and lambdas",
        "Hàm một biểu thức viết bằng `=`. Tham số có mặc định và gọi theo tên. Lambda cuối cùng đặt được ngoài ngoặc, `it` là tham số duy nhất. Extension function thêm phương thức cho kiểu có sẵn.",
        "Single-expression functions use `=`. Parameters have defaults and can be named. A trailing lambda goes outside the parentheses, and `it` is the single parameter. Extension functions add methods to existing types.",
        [[`fun greet(name: String, prefix: String = "Hi") = "$prefix $name"
fun String.shout() = uppercase() + "!"

fun <T> repeatTo(n: Int, make: (Int) -> T): List<T> {
    val out = mutableListOf<T>()
    for (i in 0..<n) out += make(i)
    return out
}

fun main() {
    println(greet(prefix = "Yo", name = "An") + " " + "go".shout())
    println(repeatTo(3) { it * it })
    val add: (Int, Int) -> Int = { a, b -> a + b }
    println(add(2, 3))
}`, `Yo An GO!
[0, 1, 4]
5`]]],
      ["Class và data class", "Classes and data classes",
        "Constructor chính đặt ngay sau tên class. Class mặc định không kế thừa được, cần `open`. `data class` tự có `equals`, `toString`, `copy`. `object` là singleton.",
        "The primary constructor follows the class name. Classes are closed by default and need `open` to be extended. A `data class` gets `equals`, `toString` and `copy`. `object` is a singleton.",
        [[`class Account(val owner: String) {
    var balance = 0
        private set

    fun deposit(amount: Int) = apply {
        require(amount > 0) { "amount must be positive" }
        balance += amount
    }
    companion object { const val CURRENCY = "VND" }
}

data class User(val name: String, val age: Int = 18)
object Registry { val names = mutableListOf<String>() }

fun main() {
    println(Account("An").deposit(50).deposit(20).balance)
    val a = User("An")
    val (name, age) = a
    println("\${a.copy(age = 21)} \${a == User("An")} $name $age \${Account.CURRENCY}")
    Registry.names += "x"
    println(Registry.names)
}`, `70
User(name=An, age=21) true An 18 VND
[x]`]]],
      ["Interface và sealed class", "Interfaces and sealed classes",
        "`sealed` giới hạn các class con trong cùng module, nên `when` kiểm tra đủ mọi trường hợp mà không cần `else`. Mẫu này rất hay dùng cho trạng thái màn hình Android.",
        "`sealed` limits subclasses to the same module, so `when` checks every case with no `else`. It is a common pattern for Android screen state.",
        [[`sealed interface UiState {
    data object Loading : UiState
    data class Ready(val items: List<String>) : UiState
    data class Failed(val reason: String) : UiState
}

fun render(s: UiState) = when (s) {
    UiState.Loading -> "..."
    is UiState.Ready -> s.items.joinToString()
    is UiState.Failed -> "error: \${s.reason}"
}

interface Shape { val name: String; fun area(): Double; fun info() = "$name \${area()}" }
class Square(private val side: Double) : Shape {
    override val name = "Square"
    override fun area() = side * side
}

fun main() {
    println(render(UiState.Ready(listOf("a", "b"))) + " | " + render(UiState.Failed("timeout")))
    println(Square(3.0).info())
}`, `a, b | error: timeout
Square 9.0`]]],
      ["Scope function", "Scope functions",
        "`let` để xử lý giá trị và trả kết quả khác, `apply` để cấu hình object rồi trả lại chính nó, `also` để làm thêm việc phụ, `run` và `with` để gọi nhiều phương thức. Lồng nhiều tầng sẽ khó đọc.",
        "`let` transforms a value, `apply` configures an object and returns it, `also` adds a side effect, and `run` and `with` call several methods. Nesting them makes code hard to read.",
        [[`fun main() {
    val text = StringBuilder().apply {
        append("a")
        append("b")
    }.toString()
    val size = text.let { it.length * 10 }
    val list = mutableListOf(3, 1, 2).also { println("before $it") }.apply { sort() }
    println("$text $size $list \${with(list) { first() + last() }}")
}`, `before [3, 1, 2]
ab 20 [1, 2, 3] 4`]]],
      ["Lỗi", "Errors",
        "Không có checked exception. `try` là biểu thức. `use` tự đóng tài nguyên. `runCatching` gói kết quả hoặc lỗi vào `Result`.",
        "There are no checked exceptions. `try` is an expression. `use` closes resources. `runCatching` wraps a result or an error in a `Result`.",
        [[`fun port(text: String): Int {
    val n = text.toInt()
    require(n in 1..65535) { "$n is out of range" }
    return n
}

fun main() {
    val p = try { port("x") } catch (e: NumberFormatException) { 8080 }
    println(p)
    println(runCatching { port("99999") }.getOrElse { "error: \${it.message}" })
    println("a\\nb".reader().buffered().use { it.readLine() })
}`, `8080
error: 99999 is out of range
a`]]],
      ["Extension function","Extension functions","Thêm hàm cho kiểu có sẵn, kể cả kiểu của thư viện, mà không cần kế thừa. Gọi như phương thức bình thường. Nếu class đã có phương thức trùng tên thì phương thức của class được ưu tiên.","Add functions to existing types, even from libraries, without inheritance. Call them like normal methods. If the class already has a method with that name, the class wins.",[["fun String.initials() = split(\" \").map { it.first().uppercase() }.joinToString(\"\")\n\nval List<Int>.median: Double\n    get() = sorted().let { (it[(size - 1) / 2] + it[size / 2]) / 2.0 }\n\ninfix fun Int.minutesAfter(hour: Int) = \"%02d:%02d\".format(hour, this)\n\nfun main() {\n    println(\"grace hopper\".initials())\n    println(listOf(9, 1, 4, 2).median)\n    println(5 minutesAfter 9)\n}","GH\n3.0\n09:05"]]],
      ["Delegate với by","Delegation with by","`by lazy` chỉ tính giá trị ở lần đọc đầu tiên rồi nhớ luôn. `by map` lấy giá trị từ một map. Class cũng giao việc được: `by` chuyển mọi phương thức của interface cho một object khác, chỉ viết lại phần cần đổi.","`by lazy` computes a value on first read and remembers it. `by map` reads it from a map. Classes can delegate too: `by` forwards every interface method to another object, and you write only what differs.",[["class Config(values: Map<String, Any>) {\n    val host: String by values\n    val summary by lazy { println(\"computing\"); \"host=$host\" }\n}\n\nclass LoudList(private val inner: MutableList<String>) : MutableList<String> by inner {\n    override fun add(element: String) = inner.add(element.uppercase())\n}\n\nfun main() {\n    val c = Config(mapOf(\"host\" to \"localhost\"))\n    println(c.summary)\n    println(c.summary)\n\n    val list = LoudList(mutableListOf())\n    list.add(\"hi\")\n    println(\"${list.first()} ${list.size}\")\n}","computing\nhost=localhost\nhost=localhost\nHI 1"]]],
      ["Hàm tạo DSL","Building a small language","Lambda có người nhận cho phép viết cấu trúc lồng nhau như một ngôn ngữ riêng. Gradle và Jetpack Compose đọc được như vậy là nhờ cách này. `buildString`, `buildList` có sẵn cũng cùng kiểu.","A lambda with a receiver lets you write nested structures like a small language of your own. That is how Gradle and Jetpack Compose read so naturally. The built-in `buildString` and `buildList` work the same way.",[["class Menu {\n    private val lines = mutableListOf<String>()\n    fun item(name: String, price: Int) { lines += \"$name: $price\" }\n    fun section(title: String, block: Menu.() -> Unit) {\n        lines += \"[$title]\"\n        lines += Menu().apply(block).lines.map { \"  $it\" }\n    }\n    override fun toString() = lines.joinToString(\"\\n\")\n}\n\nfun menu(block: Menu.() -> Unit) = Menu().apply(block)\n\nfun main() {\n    println(menu {\n        item(\"tea\", 200)\n        section(\"noodles\") { item(\"ramen\", 900) }\n    })\n}","tea: 200\n[noodles]\n  ramen: 900"]]],
      ["Value class và operator","Value classes and operators","`value class` bọc một giá trị để không truyền nhầm số phút vào chỗ cần số tiền, mà lúc chạy thường không tạo thêm object. `operator` cho kiểu của bạn dùng được `+`, `[]`, `in`.","A `value class` wraps one value so minutes can't be passed where money is expected, usually without creating an extra object. `operator` lets your types use `+`, `[]` and `in`.",[["@JvmInline\nvalue class Yen(val amount: Int) {\n    operator fun plus(other: Yen) = Yen(amount + other.amount)\n    override fun toString() = \"$amount yen\"\n}\n\ndata class Line(val stops: List<String>) {\n    operator fun get(i: Int) = stops[i]\n    operator fun contains(name: String) = name in stops\n}\n\nfun main() {\n    println(Yen(210) + Yen(450))\n    val line = Line(listOf(\"Ueno\", \"Tokyo\"))\n    println(\"${line[1]} ${\"Kyoto\" in line}\")\n}","660 yen\nTokyo false"]]]
    ]],
    ["Coroutine và dự án", "Coroutines and projects", [
      ["Coroutine", "Coroutines",
        "Hàm `suspend` tạm dừng được mà không chặn thread. `launch` chạy không lấy kết quả, `async` trả về `Deferred` để `await`. Coroutine luôn thuộc một scope, scope bị hủy thì mọi việc bên trong dừng theo.",
        "A `suspend` function can pause without blocking its thread. `launch` runs without a result and `async` returns a `Deferred` to `await`. A coroutine always belongs to a scope, and cancelling the scope stops everything inside.",
        [[`import kotlinx.coroutines.*

suspend fun load(name: String, ms: Long): String {
    delay(ms)
    return "$name done"
}

fun main() = runBlocking {
    val a = async { load("a", 60) }
    val b = async { load("b", 30) }
    println("\${a.await()}, \${b.await()}")
    println(withTimeoutOrNull(20) { load("slow", 5000) })
    launch { println("launched") }
    println("first")
}`, `a done, b done
null
first
launched`]]],
      ["Flow", "Flow",
        "Flow là dòng dữ liệu bất đồng bộ, chỉ chạy khi có người `collect`. `StateFlow` giữ giá trị mới nhất, thường nối dữ liệu từ ViewModel ra giao diện.",
        "A Flow is an asynchronous stream that runs only when collected. `StateFlow` holds the latest value and typically links a ViewModel to the interface.",
        [[`import kotlinx.coroutines.*
import kotlinx.coroutines.flow.*

fun ticks() = flow {
    for (i in 1..5) {
        delay(5)
        emit(i)
    }
}

fun main() = runBlocking {
    ticks().filter { it % 2 == 1 }.map { it * 10 }.collect { print("$it ") }
    val state = MutableStateFlow(0)
    state.update { it + 1 }
    println(state.value)
}`, `10 30 50 1`]]],
      ["Màn hình Compose", "A Compose screen",
        "Jetpack Compose dựng giao diện Android bằng hàm `@Composable`. State đổi thì phần liên quan tự vẽ lại. `remember` giữ giá trị qua các lần vẽ.",
        "Jetpack Compose builds Android interfaces from `@Composable` functions. When state changes, the affected parts redraw. `remember` keeps a value between redraws.",
        [[`@Composable
fun Counter(modifier: Modifier = Modifier) {
    var count by rememberSaveable { mutableIntStateOf(0) }

    Column(modifier.padding(16.dp)) {
        Text("Count: $count", style = MaterialTheme.typography.titleLarge)
        Button(onClick = { count++ }) {
            Text("Add")
        }
    }
}`, ""]]],
      ["Gradle", "Gradle",
        "Dự án Kotlin build bằng Gradle, file cấu hình cũng viết bằng Kotlin.",
        "Kotlin projects build with Gradle, whose configuration is also Kotlin.",
        [[`plugins {
    kotlin("jvm") version "2.4.21"
    application
}

repositories { mavenCentral() }

dependencies {
    implementation("org.jetbrains.kotlinx:kotlinx-coroutines-core:1.10.2")
    testImplementation(kotlin("test"))
}

application { mainClass = "MainKt" }`, ""]]]
    ]]
];
