LESSONS["java"] = [
    ["Cú pháp và kiểu dữ liệu", "Syntax and types", [
      ["Chương trình đầu tiên", "A first program",
        "Mọi code Java nằm trong class, chương trình bắt đầu ở phương thức `main`. `javac` biên dịch ra bytecode `.class`, JVM chạy bytecode đó trên mọi hệ điều hành. Từ Java 11 có thể chạy thẳng `java Main.java`. Từ Java 25 được phép viết gọn chỉ còn `void main()`. Các ví dụ sau bỏ phần khung class và `import` cho ngắn.",
        "All Java code lives in classes and a program starts at the `main` method. `javac` compiles to `.class` bytecode, which the JVM runs on any operating system. Since Java 11 you can run `java Main.java` directly, and since Java 25 a bare `void main()` is allowed. Later examples leave out the class wrapper and `import` lines.",
        [[`public class Main {
    public static void main(String[] args) {
        String name = "Java";
        System.out.println("Hello " + name);
    }
}`, `Hello Java`]]],
      ["Biến và kiểu nguyên thủy", "Variables and primitives",
        "Có 8 kiểu nguyên thủy, hay dùng nhất là `int`, `long`, `double`, `boolean`, `char`. Còn lại là object, biến chỉ giữ tham chiếu. `var` để compiler tự suy ra kiểu, `final` cấm gán lại. `int` tràn số một cách im lặng, dùng `Math.addExact` nếu cần báo lỗi.",
        "There are 8 primitives, most often `int`, `long`, `double`, `boolean` and `char`. Everything else is an object and variables hold a reference. `var` lets the compiler infer the type and `final` forbids reassignment. `int` overflows silently; use `Math.addExact` to get an error instead.",
        [[`int age = 20;
long big = 3_000_000_000L;
final double PI = 3.14159;
var list = new ArrayList<String>();   // inferred type

System.out.println(7 / 2 + " " + 7 / 2.0 + " " + 7 % 2);
System.out.println(Integer.MAX_VALUE + 1);
System.out.println((int) 3.99 + " " + Integer.parseInt("42"));`, `3 3.5 1
-2147483648
3 42`]]],
      ["String", "Strings",
        "Chuỗi không sửa được, mỗi phép biến đổi tạo chuỗi mới. So sánh nội dung bằng `equals`, vì `==` chỉ so tham chiếu. Ghép nhiều lần trong vòng lặp thì dùng `StringBuilder`. Ba dấu nháy kép tạo chuỗi nhiều dòng.",
        "Strings are immutable, so every change makes a new one. Compare contents with `equals`, because `==` compares references only. Use `StringBuilder` for repeated joins in a loop. Triple quotes make multi-line text.",
        [[`String a = "tokyo", b = new String("tokyo");
System.out.println((a == b) + " " + a.equals(b));
System.out.println(a.toUpperCase() + " " + a.substring(0, 3) + " " + a.contains("ky"));
System.out.println(String.join("-", "a", "b") + " " + " x ".strip() + "!");
System.out.println("%s: %.2f".formatted("total", 12.5));

var sb = new StringBuilder();
for (int i = 0; i < 3; i++) sb.append(i).append(',');
System.out.println(sb);`, `false true
TOKYO tok true
a-b x!
total: 12.50
0,1,2,`]]],
      ["null và Optional", "null and Optional",
        "Mọi biến kiểu object đều có thể là `null`, gọi phương thức trên đó sẽ ném `NullPointerException`. Dùng `Optional` làm kiểu trả về khi kết quả có thể không có, đừng dùng cho trường hay tham số.",
        "Any object variable may be `null`, and calling a method on it throws `NullPointerException`. Return `Optional` when a result may be missing; don't use it for fields or parameters.",
        [[`Map<String, Integer> ages = Map.of("An", 20);
Optional<Integer> found = Optional.ofNullable(ages.get("Binh"));

System.out.println(found.isPresent() + " " + found.orElse(0));
System.out.println(Optional.of("an").map(String::toUpperCase).get());`, `false 0
AN`]]],
      ["== và equals","== and equals","Với object, `==` hỏi có cùng một object không, `equals` mới so nội dung. Bẫy: `Integer` từ -128 tới 127 được dùng lại nên `==` có vẻ đúng, vượt qua là sai. Class tự viết phải có cả `equals` và `hashCode`; `record` có sẵn cả hai.","For objects, `==` asks whether it is the same object, while `equals` compares contents. The trap: `Integer` values from -128 to 127 are reused, so `==` seems to work until you go past them. Your own class needs both `equals` and `hashCode`; a `record` has them already.",[["import java.util.HashSet;\nimport java.util.List;\n\nclass Main {\n    public static void main(String[] args) {\n        Integer a = 127, b = 127, c = 1000, d = 1000;\n        System.out.println((a == b) + \" \" + (c == d) + \" \" + c.equals(d));\n\n        String s = \"tokyo\", t = new String(\"tokyo\");\n        System.out.println((s == t) + \" \" + s.equals(t));\n\n        var points = new HashSet<>(List.of(new Point(1, 2)));\n        System.out.println(points.contains(new Point(1, 2)));\n    }\n}\n\nrecord Point(int x, int y) {}","true false true\nfalse true\ntrue"]]],
      ["Text block và StringBuilder","Text blocks and StringBuilder","Ba dấu nháy kép viết được chuỗi nhiều dòng như JSON, SQL mà không cần `\\n`. `String` không sửa được, nên nối trong vòng lặp tạo ra rất nhiều chuỗi thừa; dùng `StringBuilder` thay thế.","Three double quotes let you write multi-line text such as JSON or SQL without `\\n`. A `String` can't change, so joining in a loop creates many throwaway strings; use `StringBuilder` instead.",[["class Main {\n    public static void main(String[] args) {\n        String json = \"\"\"\n            {\n              \"city\": \"%s\"\n            }\n            \"\"\".formatted(\"Kyoto\");\n        System.out.print(json);\n\n        var out = new StringBuilder();\n        for (int i = 1; i <= 5; i++) out.append(i).append(i < 5 ? \"-\" : \"\");\n        System.out.println(out);\n        System.out.println(out.reverse());\n        System.out.println(\"  a b \".strip() + \"|\" + \"ab\".repeat(3) + \"|\" + \" \".isBlank());\n    }\n}","{\n  \"city\": \"Kyoto\"\n}\n1-2-3-4-5\n5-4-3-2-1\na b|ababab|true"]]],
      ["Ngày giờ với java.time","Dates with java.time","Dùng `java.time`, đừng dùng `Date` và `Calendar` cũ. `LocalDate` là ngày không giờ, `Instant` là một thời điểm, `ZonedDateTime` có múi giờ. Mọi kiểu đều không sửa được: `plusDays` trả về ngày mới.","Use `java.time`, not the old `Date` and `Calendar`. `LocalDate` is a day with no time, `Instant` a point in time, `ZonedDateTime` has a zone. None of them can change: `plusDays` returns a new date.",[["import java.time.*;\nimport java.time.format.DateTimeFormatter;\nimport java.time.temporal.ChronoUnit;\n\nclass Main {\n    public static void main(String[] args) {\n        LocalDate day = LocalDate.of(2026, 12, 31);\n        System.out.println(day.plusDays(1) + \" \" + day.getDayOfWeek());\n        System.out.println(ChronoUnit.DAYS.between(day, LocalDate.of(2027, 2, 6)));\n\n        var hanoi = Instant.parse(\"2026-12-31T17:00:00Z\").atZone(ZoneId.of(\"Asia/Ho_Chi_Minh\"));\n        System.out.println(hanoi.format(DateTimeFormatter.ofPattern(\"dd/MM/yyyy HH:mm\")));\n    }\n}","2027-01-01 THURSDAY\n37\n01/01/2027 00:00"]]]
    ]],
    ["Điều kiện và vòng lặp", "Conditions and loops", [
      ["if và switch", "if and switch",
        "Điều kiện phải là `boolean`, không tự ép từ số. Từ Java 14, `switch` dùng mũi tên thì trả về được giá trị và không bị rơi xuống nhánh dưới.",
        "Conditions must be `boolean`; numbers aren't converted. Since Java 14, a `switch` with arrows returns a value and never falls through.",
        [[`int score = 72;
if (score >= 80) System.out.println("A");
else if (score >= 65) System.out.println("B");
else System.out.println("C");

String day = "SAT";
int hours = switch (day) {
    case "SAT", "SUN" -> 0;
    case "FRI" -> 6;
    default -> 8;
};
System.out.println(hours);`, `B
0`]]],
      ["for, for-each, while", "for, for-each, while",
        "Dùng for-each khi chỉ cần giá trị, `for` thường khi cần chỉ số. Không được xóa phần tử khỏi danh sách trong lúc for-each, hãy dùng `removeIf`. Nhãn cho phép `break` thoát khỏi vòng ngoài.",
        "Use for-each when you only need values and a plain `for` when you need the index. Don't remove items from a list during for-each; use `removeIf`. A label lets `break` leave an outer loop.",
        [[`for (int i = 0; i < 3; i++) System.out.print(i + " ");
for (String s : List.of("a", "b")) System.out.print(s + " ");

int n = 27, steps = 0;
while (n != 1) { n = n % 2 == 0 ? n / 2 : 3 * n + 1; steps++; }
System.out.println(steps);

outer:
for (int i = 1; i < 5; i++)
    for (int j = 1; j < 5; j++)
        if (i * j == 6) { System.out.println(i + "x" + j); break outer; }`, `0 1 2 a b 111
2x3`]]],
      ["Pattern matching", "Pattern matching",
        "`instanceof` kiểm tra kiểu và tạo luôn biến đã ép. Từ Java 21, `switch` khớp được theo kiểu và tách record ra từng phần, thêm điều kiện bằng `when`.",
        "`instanceof` checks the type and gives you a cast variable. Since Java 21, `switch` matches on types and takes records apart, with extra conditions through `when`.",
        [[`record Point(int x, int y) {}

for (Object o : new Object[]{42, "hi", new Point(0, 5), 3.5}) {
    String text = switch (o) {
        case Integer i when i > 40 -> "big " + i;
        case Integer i -> "int " + i;
        case String s -> "text " + s.length();
        case Point(int x, int y) -> "point " + (x + y);
        default -> "other";
    };
    System.out.println(text);
}`, `big 42
text 2
point 5
other`]]]
    ]],
    ["Collection và Stream", "Collections and streams", [
      ["Mảng và List", "Arrays and lists",
        "Mảng có độ dài cố định. `ArrayList` co giãn được và là lựa chọn mặc định. `List.of` tạo danh sách không sửa được. Generic chỉ nhận object nên phải viết `List<Integer>`, không phải `List<int>`.",
        "Arrays have a fixed length. `ArrayList` grows and is the default choice. `List.of` makes an unmodifiable list. Generics take only objects, so write `List<Integer>`, not `List<int>`.",
        [[`int[] nums = {3, 1, 2};
Arrays.sort(nums);
System.out.println(Arrays.toString(nums) + " " + nums.length);

List<String> names = new ArrayList<>(List.of("Binh", "An"));
names.add("Chi");
names.sort(Comparator.naturalOrder());
names.removeIf(s -> s.startsWith("B"));
System.out.println(names + " " + names.get(0) + " " + names.size());`, `[1, 2, 3] 3
[An, Chi] An 2`]]],
      ["Map và Set", "Maps and sets",
        "`HashMap`, `HashSet` nhanh nhưng không giữ thứ tự. `LinkedHashMap` giữ thứ tự thêm vào, `TreeMap` sắp theo khóa. Class tự viết muốn làm khóa phải có `equals` và `hashCode`, `record` có sẵn cả hai.",
        "`HashMap` and `HashSet` are fast but unordered. `LinkedHashMap` keeps insertion order and `TreeMap` sorts by key. Your own classes need `equals` and `hashCode` to act as keys; a `record` has both.",
        [[`Map<String, Integer> count = new TreeMap<>();
for (String w : "to be or not to be".split(" ")) count.merge(w, 1, Integer::sum);
System.out.println(count + " " + count.getOrDefault("xyz", 0));

for (var e : count.entrySet()) System.out.print(e.getKey() + "=" + e.getValue() + ";");
System.out.println(new HashSet<>(List.of(1, 2, 3)).contains(2));`, `{be=2, not=1, or=1, to=2} 0
be=2;not=1;or=1;to=2;true`]]],
      ["Stream", "Streams",
        "Chuỗi thao tác khai báo trên dữ liệu: `filter`, `map` chưa chạy gì cho tới khi gặp thao tác kết thúc như `toList`, `sum`. Mỗi stream chỉ dùng một lần. Đừng sửa biến bên ngoài trong stream.",
        "A declarative pipeline over data: `filter` and `map` do nothing until a final step such as `toList` or `sum`. Each stream works once. Don't modify outside variables inside it.",
        [[`record Item(String name, String type, double price) {}
var items = List.of(new Item("pen", "office", 2), new Item("lamp", "home", 30), new Item("desk", "office", 90));

System.out.println(items.stream().filter(i -> i.price() > 10).map(Item::name).toList());
System.out.println(items.stream().mapToDouble(Item::price).sum());
System.out.println(new TreeMap<>(items.stream().collect(
    Collectors.groupingBy(Item::type, Collectors.counting()))));`, `[lamp, desk]
122.0
{home=1, office=2}`]]],
      ["Gom nhóm và sắp xếp","Grouping and sorting","`Collectors.groupingBy` gom theo khóa, kèm luôn phép đếm hoặc cộng. `Comparator` ghép được nhiều tiêu chí, đọc gần như câu nói. `merge` là cách gọn nhất để đếm trong một `Map`.","`Collectors.groupingBy` groups by a key and can count or sum at once. `Comparator` chains several rules and reads almost like a sentence. `merge` is the neatest way to count in a `Map`.",[["import java.util.*;\nimport java.util.stream.Collectors;\n\nclass Main {\n    public static void main(String[] args) {\n        var trips = new ArrayList<>(List.of(\n            new Trip(\"Nara\", 1), new Trip(\"Osaka\", 3), new Trip(\"Kyoto\", 3)));\n\n        trips.sort(Comparator.comparingInt(Trip::days).reversed().thenComparing(Trip::city));\n        System.out.println(trips.stream().map(Trip::city).toList());\n\n        Map<Integer, Long> count = trips.stream()\n            .collect(Collectors.groupingBy(Trip::days, TreeMap::new, Collectors.counting()));\n        System.out.println(count);\n\n        var letters = new TreeMap<Character, Integer>();\n        for (char c : \"banana\".toCharArray()) letters.merge(c, 1, Integer::sum);\n        System.out.println(letters);\n    }\n}\n\nrecord Trip(String city, int days) {}","[Kyoto, Osaka, Nara]\n{1=1, 3=2}\n{a=3, b=1, n=2}"]]],
      ["Hàng đợi, ngăn xếp, ưu tiên","Queues, stacks, priorities","`ArrayDeque` dùng được làm cả hàng đợi lẫn ngăn xếp, nhanh hơn `Stack` và `LinkedList` cũ. `PriorityQueue` luôn lấy ra phần tử nhỏ nhất; in thẳng nó ra thì không theo thứ tự.","`ArrayDeque` works as both a queue and a stack, faster than the old `Stack` and `LinkedList`. `PriorityQueue` always gives the smallest item; printing it directly does not show sorted order.",[["import java.util.*;\n\nclass Main {\n    public static void main(String[] args) {\n        var line = new ArrayDeque<String>(List.of(\"An\", \"Binh\"));\n        line.addLast(\"Chi\");\n        System.out.println(line.pollFirst() + \" \" + line);\n\n        var undo = new ArrayDeque<String>();\n        undo.push(\"type\");\n        undo.push(\"delete\");\n        System.out.println(undo.pop());\n\n        var jobs = new PriorityQueue<Integer>(Comparator.reverseOrder());\n        jobs.addAll(List.of(3, 9, 1));\n        while (!jobs.isEmpty()) System.out.print(jobs.poll() + \" \");\n        System.out.println();\n    }\n}","An [Binh, Chi]\ndelete\n9 3 1"]]]
    ]],
    ["Hướng đối tượng", "Object-oriented programming", [
      ["Class và đóng gói", "Classes and encapsulation",
        "Trường nên để `private`, chỉ mở phương thức cần thiết. `static` thuộc về class chứ không thuộc object. Một file chỉ có một class `public` và tên file phải trùng tên class.",
        "Keep fields `private` and expose only the methods needed. `static` belongs to the class, not to an object. A file holds one `public` class and must share its name.",
        [[`static class Account {
    private static int created = 0;
    private final String owner;
    private long balance;

    Account(String owner) { this.owner = owner; created++; }

    void deposit(long amount) {
        if (amount <= 0) throw new IllegalArgumentException("amount must be positive");
        balance += amount;
    }
    long balance() { return balance; }

    @Override public String toString() { return owner + ": " + balance; }
}

public static void main(String[] args) {
    var acc = new Account("An");
    acc.deposit(50);
    System.out.println(acc + " " + acc.balance() + " " + Account.created);
}`, `An: 50 50 1`]]],
      ["Kế thừa, interface", "Inheritance and interfaces",
        "Một class kế thừa một class nhưng cài đặt được nhiều `interface`. Ưu tiên interface và ghép object hơn là kế thừa nhiều tầng. `abstract` là class chưa hoàn chỉnh, không tạo object được.",
        "A class extends one class but can implement many `interface`s. Prefer interfaces and composition over deep inheritance. An `abstract` class is incomplete and can't be instantiated.",
        [[`interface Shape {
    double area();
    default String info() { return getClass().getSimpleName() + " " + area(); }
}
static class Square implements Shape {
    final double side;
    Square(double side) { this.side = side; }
    public double area() { return side * side; }
}
static class Room extends Square {
    Room(double side) { super(side); }
    @Override public String info() { return "Room: " + super.info(); }
}

public static void main(String[] args) {
    for (Shape s : List.of(new Square(2), new Room(3))) System.out.println(s.info());
}`, `Square 4.0
Room: Room 9.0`]]],
      ["record, enum, sealed", "record, enum, sealed",
        "`record` là class dữ liệu bất biến, tự sinh constructor, `equals`, `toString`. `enum` là tập giá trị cố định, có thể kèm dữ liệu. `sealed` giới hạn ai được cài đặt interface, nhờ đó `switch` kiểm tra được đã xử lý đủ.",
        "A `record` is an immutable data class with a generated constructor, `equals` and `toString`. An `enum` is a fixed set of values that can carry data. `sealed` limits who may implement an interface, so `switch` can check that every case is handled.",
        [[`enum Level { LOW(1), HIGH(5); final int weight; Level(int w) { weight = w; } }

sealed interface Result permits Ok, Err {}
record Ok(String data) implements Result {}
record Err(int code) implements Result {}

static String show(Result r) {
    return switch (r) {              // no default needed
        case Ok ok -> "ok " + ok.data();
        case Err err -> "error " + err.code();
    };
}

public static void main(String[] args) {
    System.out.println(show(new Ok("map")) + ", " + show(new Err(404)));
    System.out.println(new Ok("a").equals(new Ok("a")) + " " + new Ok("a") + " " + Level.HIGH.weight);
}`, `ok map, error 404
true Ok[data=a] 5`]]],
      ["Generic và lambda", "Generics and lambdas",
        "Generic cho phép một class hay phương thức dùng với nhiều kiểu mà vẫn kiểm tra lúc biên dịch; kiểu bị xóa khi chạy (type erasure). Lambda là cách viết ngắn của interface có đúng một phương thức, như `Function`, `Predicate`, `Supplier`.",
        "Generics let one class or method work with many types while still being checked at compile time; the types are erased at runtime. A lambda is shorthand for an interface with exactly one method, such as `Function`, `Predicate` or `Supplier`.",
        [[`static <T extends Comparable<T>> T max(List<T> list) {
    T best = list.get(0);
    for (T x : list) if (x.compareTo(best) > 0) best = x;
    return best;
}

public static void main(String[] args) {
    System.out.println(max(List.of(3, 9, 4)) + " " + max(List.of("a", "c", "b")));

    Function<Integer, Integer> twice = x -> x * 2;
    Predicate<String> empty = String::isEmpty;
    System.out.println(twice.andThen(x -> x + 1).apply(5) + " " + empty.negate().test("x"));
}`, `9 c
11 true`]]]
    ]],
    ["Lỗi, file, đa luồng", "Errors, files, threads", [
      ["Exception", "Exceptions",
        "Checked exception như `IOException` bắt buộc phải bắt hoặc khai báo `throws`. Unchecked như `IllegalArgumentException` thì không. `try` có ngoặc tự đóng tài nguyên khi xong, kể cả khi lỗi. Đừng bắt `Exception` rồi bỏ trống.",
        "Checked exceptions such as `IOException` must be caught or declared with `throws`; unchecked ones such as `IllegalArgumentException` needn't be. `try` with parentheses closes resources afterwards, even on failure. Never catch `Exception` and ignore it.",
        [[`static class Conn implements AutoCloseable {
    void send(String s) { if (s.isEmpty()) throw new IllegalStateException("empty"); System.out.println("sent " + s); }
    public void close() { System.out.println("closed"); }
}

public static void main(String[] args) {
    try (var c = new Conn()) {
        c.send("a");
        c.send("");
    } catch (IllegalStateException e) {
        System.out.println("error: " + e.getMessage());
    } finally {
        System.out.println("done");
    }
}`, `sent a
closed
error: empty
done`]]],
      ["Đọc và ghi file", "Reading and writing files",
        "Dùng `Path` và `Files` trong `java.nio.file`, mặc định UTF-8. File lớn thì đọc từng dòng bằng `Files.lines` trong `try` để tự đóng.",
        "Use `Path` and `Files` from `java.nio.file`; the default is UTF-8. For large files stream lines with `Files.lines` inside a `try` so it closes.",
        [[`Path file = Files.createTempFile("notes", ".txt");
Files.writeString(file, "line 1\\nline 2\\n");
Files.writeString(file, "line 3\\n", StandardOpenOption.APPEND);

try (var lines = Files.lines(file)) {
    System.out.println(lines.filter(l -> !l.endsWith("2")).toList());
}
Files.delete(file);
System.out.println(Files.exists(file));`, `[line 1, line 3]
false`]]],
      ["Thread và virtual thread", "Threads and virtual threads",
        "Đừng tạo thread bằng tay mà giao việc cho `ExecutorService`. Virtual thread (Java 21) rất nhẹ, tạo hàng trăm nghìn cũng được, hợp với việc chờ I/O. Dữ liệu dùng chung phải bảo vệ bằng `synchronized`, `AtomicInteger` hoặc collection trong `java.util.concurrent`.",
        "Don't create threads by hand; give work to an `ExecutorService`. Virtual threads (Java 21) are light enough to create by the hundred thousand and suit I/O waits. Protect shared data with `synchronized`, `AtomicInteger` or the collections in `java.util.concurrent`.",
        [[`var total = new java.util.concurrent.atomic.AtomicInteger();
try (var pool = Executors.newVirtualThreadPerTaskExecutor()) {
    Future<String> f = pool.submit(() -> { Thread.sleep(50); return "loaded"; });
    for (int i = 0; i < 1000; i++) pool.submit(total::incrementAndGet);
    System.out.println(f.get());
}
System.out.println(total.get());

System.out.println(CompletableFuture.supplyAsync(() -> 20).thenApply(x -> x + 1).join());`, `loaded
1000
21`]]],
      ["CompletableFuture","CompletableFuture","Chạy việc ở luồng khác rồi nối tiếp bước sau mà không phải ngồi chờ. `thenCombine` ghép hai kết quả, `exceptionally` thay thế khi hỏng. Từ Java 21, code gọi lần lượt trên virtual thread thường dễ đọc hơn.","Runs work on another thread and attaches the next step without waiting. `thenCombine` joins two results and `exceptionally` supplies a fallback. Since Java 21, plain step-by-step code on virtual threads is often easier to read.",[["import java.util.concurrent.CompletableFuture;\n\nclass Main {\n    static int price() { return 200; }\n    static int broken() { throw new IllegalStateException(\"offline\"); }\n\n    public static void main(String[] args) {\n        var price = CompletableFuture.supplyAsync(Main::price);\n        var discount = CompletableFuture.supplyAsync(Main::broken).exceptionally(e -> 0);\n        System.out.println(price.thenCombine(discount, (p, d) -> p - d).join());\n    }\n}","200"]]],
      ["Đếm chung giữa nhiều luồng","Sharing a counter between threads","`count++` là ba bước nên hai luồng dễ ghi đè lên nhau, và `HashMap` hỏng khi nhiều luồng cùng ghi. Dùng `AtomicInteger`, `LongAdder` và `ConcurrentHashMap`. `ExecutorService` trong `try` sẽ tự chờ mọi việc xong.","`count++` is three steps, so two threads can overwrite each other, and `HashMap` breaks when several threads write. Use `AtomicInteger`, `LongAdder` and `ConcurrentHashMap`. An `ExecutorService` in a `try` waits for all its work.",[["import java.util.concurrent.*;\nimport java.util.concurrent.atomic.AtomicInteger;\n\nclass Main {\n    public static void main(String[] args) {\n        var total = new AtomicInteger();\n        var seen = new ConcurrentHashMap<Integer, Integer>();\n\n        try (var pool = Executors.newVirtualThreadPerTaskExecutor()) {\n            for (int i = 0; i < 1000; i++) {\n                int n = i;\n                pool.submit(() -> {\n                    total.incrementAndGet();\n                    seen.merge(n % 3, 1, Integer::sum);\n                });\n            }\n        }\n        System.out.println(total + \" \" + seen);\n    }\n}","1000 {0=334, 1=333, 2=333}"]]]
    ]],
    ["Dùng trong dự án thật", "In real projects", [
      ["Maven và Gradle", "Maven and Gradle",
        "Hai công cụ build phổ biến: tải thư viện từ Maven Central, biên dịch, test, đóng gói `.jar`. Maven khai báo bằng XML, Gradle bằng Kotlin hoặc Groovy và build nhanh hơn. Luôn chạy qua wrapper `./mvnw` hoặc `./gradlew` để cả nhóm dùng cùng phiên bản.",
        "The two main build tools fetch libraries from Maven Central, compile, test and package a `.jar`. Maven uses XML; Gradle uses Kotlin or Groovy and builds faster. Always run the `./mvnw` or `./gradlew` wrapper so the whole team uses one version.",
        [[`./gradlew build         # compile, test, package
./gradlew test
./mvnw package
java -jar target/app.jar`, "", "sh"]]],
      ["API với Spring Boot", "An API with Spring Boot",
        "Spring Boot là lựa chọn phổ biến nhất cho backend Java. Annotation khai báo đường dẫn, Spring tự tạo object và truyền phụ thuộc qua constructor.",
        "Spring Boot is the most common choice for Java backends. Annotations declare routes, and Spring creates objects and passes dependencies through the constructor.",
        [[`record NewUser(@NotBlank String name) {}

@RestController
@RequestMapping("/users")
class UserController {
    private final UserRepository users;

    UserController(UserRepository users) { this.users = users; }

    @GetMapping("/{id}")
    User one(@PathVariable long id) {
        return users.findById(id).orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND));
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    User create(@Valid @RequestBody NewUser body) {
        return users.save(new User(body.name()));
    }
}`, ""]]],
      ["Test với JUnit", "Testing with JUnit",
        "Mỗi phương thức có `@Test` là một bài test độc lập. Dùng Mockito để giả lập phụ thuộc và Testcontainers khi cần database thật.",
        "Each method marked `@Test` is an independent test. Use Mockito to fake dependencies and Testcontainers when you need a real database.",
        [[`class CartTest {
    @Test
    void addsUpPrices() {
        var cart = new Cart();
        cart.add("pen", 2);
        cart.add("book", 10);
        assertEquals(12, cart.total());
    }

    @Test
    void rejectsNegativePrice() {
        assertThrows(IllegalArgumentException.class, () -> new Cart().add("x", -1));
    }
}`, ""]]]
    ]]
];
