LESSONS["swift"] = [
    ["Cú pháp và kiểu dữ liệu", "Syntax and types", [
      ["Chương trình đầu tiên", "A first program",
        "Swift là ngôn ngữ chính cho iOS, macOS và các hệ Apple khác, cũng chạy trên Linux và Windows. Code trong `main.swift` chạy thẳng từ trên xuống. Không cần dấu chấm phẩy.",
        "Swift is the main language for iOS, macOS and other Apple systems, and also runs on Linux and Windows. Code in `main.swift` runs from top to bottom. Semicolons aren't needed.",
        [[`let name = "Swift"
print("Hello \\(name)")`, `Hello Swift`]]],
      ["let, var và kiểu", "let, var and types",
        "`let` là hằng, `var` là biến; ưu tiên `let`. Kiểu tự suy ra và không tự ép: cộng `Int` với `Double` phải chuyển tường minh. Tràn số làm chương trình dừng, muốn quay vòng thì dùng `&+`.",
        "`let` is constant and `var` is variable; prefer `let`. Types are inferred and never converted for you: adding an `Int` and a `Double` needs an explicit conversion. Overflow stops the program; use `&+` to wrap.",
        [[`let a = 7
var total: Double = 0
total += Double(a) / 2
let byte: UInt8 = 255
let (x, y) = (1, "two")
print(a / 2, total, a % 2, byte &+ 1, x, y)
print(Int("42")! + 1, Int("4x") as Any)`, `3 3.5 1 0 1 two
43 nil`]]],
      ["Optional", "Optionals",
        "`String?` có thể là `nil`, `String` thì không. Lấy giá trị ra bằng `if let` hoặc `guard let`, đặt mặc định bằng `??`, gọi chuỗi bằng `?.`. Dấu `!` ép lấy ra và làm sập app nếu là `nil`.",
        "`String?` may be `nil` and `String` can't. Unwrap with `if let` or `guard let`, give a default with `??` and chain with `?.`. `!` forces it and crashes the app on `nil`.",
        [[`func find(_ id: Int) -> String? { id == 1 ? "An" : nil }

if let name = find(1) { print("found \\(name)") }
print(find(2)?.count ?? 0)

func greet(_ id: Int) -> String {
    guard let name = find(id) else { return "nobody" }
    return "Hi \\(name)"
}
print(greet(1), greet(2))`, `found An
0
Hi An nobody`],
        [`let name: String? = "An"
print(name.count)`, `<source>:2:7: error: value of optional type 'String?' must be unwrapped to refer to member 'count' of wrapped base type 'String'
1 | let name: String? = "An"
2 | print(name.count)
  |       |- error: value of optional type 'String?' must be unwrapped to refer to member 'count' of wrapped base type 'String'
  |       |- note: chain the optional using '?' to access member 'count' only for non-'nil' base values
  |       \`- note: force-unwrap using '!' to abort execution if the optional value contains 'nil'`, "err"]]],
      ["Chuỗi", "Strings",
        "Chuỗi là dãy ký tự Unicode thật, nên `count` đúng cả với chữ có dấu và emoji. Đổi lại không lấy `s[0]` được, phải dùng `prefix`, `suffix` hoặc `Array(s)`.",
        "A string is a sequence of real Unicode characters, so `count` is right even for accents and emoji. In exchange `s[0]` isn't allowed; use `prefix`, `suffix` or `Array(s)`.",
        [[`let city = "Hà Nội"
print(city.count, city.uppercased(), city.prefix(2), city.contains("Nội"), Array(city)[1])
print("a,b,c".split(separator: ",").joined(separator: "-"), String(repeating: "ab", count: 2))
print("""
    name: \\(city)
    done
    """)`, `6 HÀ NỘI Hà true à
a-b-c abab
name: Hà Nội
done`]]]
    ]],
    ["Điều kiện, vòng lặp, collection", "Conditions, loops, collections", [
      ["if, switch", "if and switch",
        "`switch` phải đủ mọi trường hợp, không rơi xuống nhánh dưới, khớp được khoảng, tuple và điều kiện `where`. `if` và `switch` trả về được giá trị.",
        "`switch` must be exhaustive, doesn't fall through, and matches ranges, tuples and `where` conditions. Both `if` and `switch` can return a value.",
        [[`let score = 72
let grade = switch score {
    case 80...: "A"
    case 65..<80: "B"
    default: "C"
}
print(grade, score >= 50 ? "pass" : "fail")

switch (0, 5) {
case (0, 0): print("origin")
case (0, let y) where y > 3: print("high on axis, \\(y)")
default: print("elsewhere")
}`, `B pass
high on axis, 5`]]],
      ["Vòng lặp", "Loops",
        "`for ... in` duyệt khoảng và collection. `0..<3` không gồm 3, `1...3` có gồm. `where` lọc ngay trong vòng lặp.",
        "`for ... in` walks ranges and collections. `0..<3` excludes 3 and `1...3` includes it. `where` filters inside the loop.",
        [[`var out = ""
for i in 1...6 where i % 2 == 0 { out += "\\(i) " }
for (i, s) in ["a", "b"].enumerated() { out += "\\(i)\\(s) " }
for i in stride(from: 10, to: 0, by: -4) { out += "\\(i) " }

var n = 27, steps = 0
while n != 1 {
    n = n % 2 == 0 ? n / 2 : 3 * n + 1
    steps += 1
}
print(out, steps)`, `2 4 6 0a 1b 10 6 2  111`]]],
      ["Array, Dictionary, Set", "Arrays, dictionaries, sets",
        "Đều là kiểu giá trị: gán là chép (chỉ chép thật khi có sửa). Đọc quá giới hạn mảng làm sập app. Tra dictionary trả về optional.",
        "All are value types: assigning copies them (the actual copy happens only on a change). Reading past the end of an array crashes. A dictionary lookup returns an optional.",
        [[`var nums = [3, 1, 2]
let copy = nums
nums.append(5)
nums.sort()
print(nums, copy, nums.first!, nums.contains(5))

var ages = ["An": 20]
ages["Binh"] = 25
print(ages["Chi"] ?? 0, ages.count)

var count: [String: Int] = [:]
for w in "to be or not to be".split(separator: " ") { count[String(w), default: 0] += 1 }
print(count.sorted { $0.key < $1.key }.map { "\\($0.key)=\\($0.value)" }, Set([1, 1, 2]).count)`, `[1, 2, 3, 5] [3, 1, 2] 1 true
0 2
["be=2", "not=1", "or=1", "to=2"] 2`]]],
      ["Closure và map, filter", "Closures, map and filter",
        "Closure cuối cùng đặt ngoài ngoặc. `$0` là tham số đầu. Closure giữ lâu mà nhắc tới `self` nên ghi `[weak self]` để tránh hai bên giữ nhau và rò rỉ bộ nhớ.",
        "A trailing closure goes outside the parentheses. `$0` is the first parameter. A long-lived closure that mentions `self` should use `[weak self]`, so the two don't keep each other alive and leak.",
        [[`let prices = ["pen": 2, "lamp": 30, "desk": 90]
print(prices.filter { $0.value > 10 }.keys.sorted())
print(prices.values.reduce(0, +), [1, 2, 3].map { $0 * $0 })
print(["1", "x", "3"].compactMap { Int($0) })

func makeCounter() -> () -> Int {
    var n = 0
    return { n += 1; return n }
}
let next = makeCounter()
_ = next()
print(next())`, `["desk", "lamp"]
122 [1, 4, 9]
[1, 3]
2`]]],
      ["guard và defer","guard and defer","`guard` kiểm tra điều kiện ở đầu hàm và bắt buộc thoát nếu sai, nên phần chính không bị lồng vào trong. `defer` chạy khi rời khỏi khối, dù thoát bằng cách nào.","`guard` checks conditions at the top and must exit if they fail, so the main code isn't nested. `defer` runs on leaving the block, however that happens.",[["func book(name: String?, seats: Int) -> String {\n    defer { print(\"checked\") }\n    guard let name, !name.isEmpty else { return \"no name\" }\n    guard (1...4).contains(seats) else { return \"bad seat count\" }\n    return \"\\(name): \\(seats)\"\n}\n\nprint(book(name: \"An\", seats: 2))\nprint(book(name: nil, seats: 2))\nprint(book(name: \"Binh\", seats: 9))","checked\nAn: 2\nchecked\nno name\nchecked\nbad seat count"]]],
      ["Xử lý mảng và dictionary","Working with arrays and dictionaries","`Dictionary(grouping:)` gom nhóm, `reduce(into:)` đếm mà không chép lại mỗi bước, `compactMap` vừa đổi vừa bỏ `nil`. `default:` khi đọc dictionary giúp khỏi kiểm tra khóa mới.","`Dictionary(grouping:)` groups, `reduce(into:)` counts without copying on each step, and `compactMap` converts while dropping `nil`. `default:` on a dictionary saves checking for new keys.",[["let words = [\"to\", \"be\", \"or\", \"not\", \"to\", \"be\"]\nlet count = words.reduce(into: [:]) { $0[$1, default: 0] += 1 }\nprint(count.sorted { ($1.value, $0.key) < ($0.value, $1.key) }.map { \"\\($0.key)=\\($0.value)\" })\n\nlet groups = Dictionary(grouping: [\"Kyoto\", \"Nara\", \"Osaka\"], by: \\.count)\nprint(groups[5]!, [\"1\", \"x\", \"3\"].compactMap(Int.init))\nprint(Array(zip(1..., [\"a\", \"b\"])).map { \"\\($0)\\($1)\" }, [3, 1, 2].sorted(by: >))","[\"be=2\", \"to=2\", \"not=1\", \"or=1\"]\n[\"Kyoto\", \"Osaka\"] [1, 3]\n[\"1a\", \"2b\"] [3, 2, 1]"]]]
    ]],
    ["Kiểu tự định nghĩa", "Custom types", [
      ["Hàm", "Functions",
        "Tham số có nhãn bên ngoài và tên bên trong, `_` bỏ nhãn. `inout` cho hàm sửa biến của nơi gọi, lúc gọi phải ghi `&`.",
        "Parameters have an outer label and an inner name; `_` drops the label. `inout` lets a function modify the caller's variable, marked with `&` at the call.",
        [[`func move(from start: Int, by step: Int = 1) -> Int { start + step }
func double(_ n: inout Int) { n *= 2 }
func stats(_ nums: Int...) -> (min: Int, max: Int) { (nums.min()!, nums.max()!) }

var x = move(from: 5, by: 3)
double(&x)
print(x, move(from: 1), stats(3, 9, 4).max)`, `16 2 9`]]],
      ["Struct và class", "Structs and classes",
        "`struct` là kiểu giá trị, `class` là kiểu tham chiếu. Mặc định chọn struct; dùng class khi cần chia sẻ một object hoặc kế thừa. Phương thức của struct muốn sửa trường phải có `mutating`.",
        "A `struct` is a value type and a `class` is a reference type. Choose structs by default and classes when an object must be shared or inherited. A struct method that changes fields needs `mutating`.",
        [[`struct Point {
    var x = 0, y = 0
    var sum: Int { x + y }
    mutating func shift(_ dx: Int) { x += dx }
}
class Account {
    let owner: String
    private(set) var balance = 0 { didSet { print("\\(oldValue) -> \\(balance)") } }
    init(owner: String) { self.owner = owner }
    func deposit(_ n: Int) { balance += n }
}

var a = Point(x: 3, y: 4), b = a
b.shift(10)
print(a.x, b.x, b.sum)

let acc = Account(owner: "An"), same = acc
same.deposit(50)
print(acc.balance, acc === same)`, `3 13 17
0 -> 50
50 true`]]],
      ["Enum", "Enums",
        "Mỗi case mang được dữ liệu riêng, rất hợp để mô tả trạng thái. Enum có phương thức và giá trị gốc.",
        "Each case can carry its own data, which suits describing states. Enums can have methods and raw values.",
        [[`enum LoadState {
    case loading
    case ready([String])
    case failed(code: Int)

    var text: String {
        switch self {
        case .loading: "..."
        case .ready(let items): items.joined(separator: ",")
        case .failed(let code): "error \\(code)"
        }
    }
}
enum Level: Int, CaseIterable { case low = 1, high = 5 }

print(LoadState.ready(["a", "b"]).text, LoadState.failed(code: 404).text)
print(Level(rawValue: 5)!, Level.allCases.count)`, `a,b error 404
high 2`]]],
      ["Protocol, extension, generic", "Protocols, extensions, generics",
        "Protocol mô tả khả năng, extension thêm phương thức cho kiểu có sẵn và cho protocol. `some P` là một kiểu cụ thể được giấu, `any P` là hộp chứa được mọi kiểu thỏa protocol.",
        "A protocol describes an ability, and an extension adds methods to existing types and protocols. `some P` is one hidden concrete type; `any P` is a box holding any conforming type.",
        [[`protocol Shape {
    var name: String { get }
    func area() -> Double
}
extension Shape {
    func info() -> String { "\\(name) \\(area())" }
}
struct Square: Shape, Equatable {
    let name = "Square"
    let side: Double
    func area() -> Double { side * side }
}
extension Int { var isEven: Bool { self % 2 == 0 } }

func largest<T: Comparable>(_ list: [T]) -> T? { list.max() }

let shapes: [any Shape] = [Square(side: 2), Square(side: 3)]
for s in shapes { print(s.info()) }
print(4.isEven, largest([3, 9, 4])!, Square(side: 2) == Square(side: 2))`, `Square 4.0
Square 9.0
true 9 true`]]],
      ["Property có tính toán và theo dõi","Computed and observed properties","Property tính toán không lưu gì, tính lại mỗi lần đọc. `didSet` chạy sau khi giá trị đổi, hợp để giới hạn hoặc cập nhật màn hình. `lazy` chỉ tạo khi được dùng lần đầu.","A computed property stores nothing and is worked out on every read. `didSet` runs after a value changes, good for limiting it or refreshing the screen. `lazy` creates a value only on first use.",[["struct Volume {\n    var level: Int {\n        didSet {\n            level = min(max(level, 0), 100)\n            print(\"\\(oldValue) -> \\(level)\")\n        }\n    }\n    var isMuted: Bool { level == 0 }\n}\n\nvar v = Volume(level: 30)\nv.level = 150\nv.level = -5\nprint(v.isMuted)","30 -> 100\n100 -> 0\ntrue"]]],
      ["Struct chép, class dùng chung","Structs copy, classes share","Gán struct là có bản riêng, gán class là hai tên cho một object. Swift khuyên dùng struct trước, class khi cần dùng chung hoặc kế thừa. Hàm sửa struct phải ghi `mutating`. Mảng và chuỗi cũng là struct, chỉ chép thật khi bị sửa.","Assigning a struct gives a separate copy; assigning a class gives two names for one object. Swift suggests structs first, and classes when you need sharing or inheritance. A method that changes a struct is marked `mutating`. Arrays and strings are structs too, copied only when changed.",[["struct Point {\n    var x = 0\n    mutating func move() { x += 1 }\n}\nfinal class Counter { var n = 0 }\n\nvar a = Point()\nvar b = a\nb.move()\nprint(a.x, b.x)\n\nlet c = Counter()\nlet d = c\nd.n += 1\nprint(c.n, c === d)","0 1\n1 true"]]],
      ["weak và vòng tham chiếu","weak and reference cycles","Swift giải phóng object khi không còn ai giữ. Hai object giữ lẫn nhau thì không bao giờ được giải phóng. Cho một bên thành `weak`; trong closure lưu lại lâu dài thì viết `[weak self]`.","Swift frees an object when nobody holds it. Two objects holding each other are never freed. Make one side `weak`; in closures kept for a long time, write `[weak self]`.",[["final class Station {\n    let name: String\n    var train: Train?\n    init(_ name: String) { self.name = name }\n    deinit { print(\"\\(name) freed\") }\n}\nfinal class Train {\n    weak var at: Station?                // without weak, nothing is freed\n    deinit { print(\"train freed\") }\n}\n\ndo {\n    let s = Station(\"Ueno\")\n    let t = Train()\n    s.train = t\n    t.at = s\n    print(t.at?.name ?? \"nowhere\")\n}\nprint(\"end\")","Ueno\nUeno freed\ntrain freed\nend"]]],
      ["Protocol có sẵn nên biết","Built-in protocols worth knowing","Khai báo `Hashable` để làm khóa của `Dictionary`, `Comparable` để sắp xếp, `CustomStringConvertible` để in đẹp. Phần lớn được Swift viết giúp. `Codable` đọc và ghi JSON mà không cần viết thêm code.","Declare `Hashable` to be a `Dictionary` key, `Comparable` to be sorted, `CustomStringConvertible` to print nicely. Swift writes most of it for you. `Codable` reads and writes JSON with no extra code.",[["import Foundation\n\nstruct Trip: Codable, Hashable, Comparable, CustomStringConvertible {\n    var city: String\n    var days: Int\n    static func < (a: Trip, b: Trip) -> Bool { (a.days, a.city) < (b.days, b.city) }\n    var description: String { \"\\(city)(\\(days))\" }\n}\n\nlet json = #\"[{\"city\":\"Osaka\",\"days\":3},{\"city\":\"Nara\",\"days\":1}]\"#\nlet trips = try JSONDecoder().decode([Trip].self, from: Data(json.utf8))\nprint(trips.sorted(), trips.max()!)\nprint(Set(trips + trips).count)","[Nara(1), Osaka(3)] Osaka(3)\n2"]]]
    ]],
    ["Lỗi, đồng thời, ứng dụng", "Errors, concurrency, apps", [
      ["Lỗi", "Errors",
        "Hàm có thể ném lỗi phải ghi `throws` và gọi bằng `try`. `try?` đổi lỗi thành `nil`. `defer` chạy khi ra khỏi phạm vi.",
        "A function that can fail is marked `throws` and called with `try`. `try?` turns an error into `nil`. `defer` runs on leaving the scope.",
        [[`enum PortError: Error { case notANumber(String), outOfRange(Int) }

func port(_ text: String) throws -> Int {
    defer { print("checked \\(text)") }
    guard let n = Int(text) else { throw PortError.notANumber(text) }
    guard (1...65535).contains(n) else { throw PortError.outOfRange(n) }
    return n
}

do {
    print(try port("80"))
    print(try port("99999"))
} catch PortError.outOfRange(let n) {
    print("\\(n) is out of range")
} catch {
    print("other: \\(error)")
}
print((try? port("x")) ?? 8080)`, `checked 80
80
checked 99999
99999 is out of range
checked x
8080`]]],
      ["async, await, actor", "async, await, actor",
        "`async let` chạy song song. `actor` bảo vệ dữ liệu của nó: bên ngoài phải `await` mới chạm vào được. Từ Swift 6, compiler báo lỗi khi có nguy cơ data race. Giao diện phải cập nhật trên `@MainActor`.",
        "`async let` runs things in parallel. An `actor` protects its data, so outsiders must `await` to touch it. Since Swift 6 the compiler rejects possible data races. Interface updates belong on `@MainActor`.",
        [[`func load(_ name: String, _ ms: Int) async throws -> String {
    try await Task.sleep(for: .milliseconds(ms))
    return "\\(name) done"
}
actor Counter {
    private var value = 0
    func add() { value += 1 }
    func current() -> Int { value }
}

async let a = load("a", 50)
async let b = load("b", 20)
print(try await a, try await b)

let counter = Counter()
await withTaskGroup(of: Void.self) { group in
    for _ in 0..<100 { group.addTask { await counter.add() } }
}
print(await counter.current())`, `a done b done
100`]]],
      ["Màn hình SwiftUI", "A SwiftUI screen",
        "SwiftUI mô tả giao diện theo state: `@State` đổi thì `body` tính lại. Dữ liệu dùng chung giữa nhiều màn hình đặt trong class có `@Observable`.",
        "SwiftUI describes the interface from state: when `@State` changes, `body` is recomputed. Data shared between screens goes in a class marked `@Observable`.",
        [[`import SwiftUI

struct TodoView: View {
    @State private var items = ["Buy milk"]
    @State private var draft = ""

    var body: some View {
        NavigationStack {
            List {
                TextField("New item", text: $draft)
                    .onSubmit {
                        items.append(draft)
                        draft = ""
                    }
                ForEach(items, id: \\.self) { Text($0) }
                    .onDelete { items.remove(atOffsets: $0) }
            }
            .navigationTitle("Todo")
        }
    }
}`, ""]]],
      ["Swift Package Manager", "Swift Package Manager",
        "Công cụ có sẵn để khai báo thư viện, build và test. Trong Xcode thêm thư viện bằng URL kho Git.",
        "The built-in tool for declaring libraries, building and testing. In Xcode you add libraries by Git repository URL.",
        [[`swift package init --type executable
swift run
swift test
swift build -c release`, "", "sh"]]]
    ]]
];
