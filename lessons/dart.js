LESSONS["dart"] = [
    ["Cú pháp và kiểu dữ liệu", "Syntax and types", [
      ["Chương trình đầu tiên", "A first program",
        "Dart là ngôn ngữ của Flutter. Khi phát triển nó chạy trên máy ảo để hot reload, khi phát hành thì biên dịch ra mã máy hoặc JavaScript. Chương trình bắt đầu ở `main`.",
        "Dart is the language of Flutter. During development it runs on a virtual machine for hot reload; for release it compiles to machine code or JavaScript. A program starts at `main`.",
        [[`void main() {
  final name = 'Dart';
  print('Hello $name');
}`, `Hello Dart`],
        [`dart create app
dart run
dart compile exe bin/app.dart`, "", "sh"]]],
      ["Biến và kiểu", "Variables and types",
        "`var` suy ra kiểu, `final` gán một lần, `const` là hằng lúc biên dịch. `int` và `double` cùng thuộc `num`; `/` luôn ra `double`, `~/` chia lấy nguyên. Mọi thứ đều là object.",
        "`var` infers the type, `final` is assigned once and `const` is a compile-time constant. `int` and `double` are both `num`; `/` always gives a `double` and `~/` divides to an integer. Everything is an object.",
        [[`void main() {
  var count = 3;
  final price = 9.5;
  const max = 100;
  print('\${7 / 2} \${7 ~/ 2} \${7 % 2} \${count * price} $max');
  print(int.parse('42') + 1);
  print(int.tryParse('4x'));
  print(3.14159.toStringAsFixed(2));
}`, `3.5 3 1 28.5 100
43
null
3.14`]]],
      ["Null safety", "Null safety",
        "`String` không nhận null, `String?` thì có. `?.`, `??`, `??=` xử lý giá trị thiếu. `late` hứa sẽ gán trước khi dùng, sai lời hứa thì lỗi lúc chạy.",
        "`String` can't be null and `String?` can. `?.`, `??` and `??=` deal with missing values. `late` promises a value before use, and breaking the promise is a runtime error.",
        [[`String? find(int id) => id == 1 ? 'An' : null;

void main() {
  print(find(2)?.length ?? 0);
  final name = find(1);
  if (name != null) print(name.toUpperCase()); // promoted to String

  String? title;
  title ??= 'guest';
  late final int size;
  size = title.length;
  print('$title $size');
}`, `0
AN
guest 5`]]],
      ["Chuỗi", "Strings",
        "Nháy đơn hay kép như nhau, chèn biểu thức bằng `${}`. `==` so sánh nội dung. Ba dấu nháy cho chuỗi nhiều dòng, `r'...'` không xử lý escape.",
        "Single and double quotes are the same, and `${}` embeds expressions. `==` compares contents. Triple quotes make multi-line text and `r'...'` ignores escapes.",
        [[`void main() {
  final city = 'tokyo';
  print('\${city.toUpperCase()} \${city.substring(0, 3)} \${city.contains('ky')} \${city.length}');
  print('a,b,c'.split(',').join('-') + 'ab' * 2);
  print(r'C:\\new' + ' ' + '7'.padLeft(3, '0'));
}`, `TOKYO tok true 5
a-b-cabab
C:\\new 007`]]]
    ]],
    ["Điều kiện, vòng lặp, collection", "Conditions, loops, collections", [
      ["if và switch", "if and switch",
        "Từ Dart 3, `switch` là biểu thức, khớp được khoảng, kiểu và cấu trúc, thêm điều kiện bằng `when`.",
        "Since Dart 3, `switch` can be an expression and matches ranges, types and structure, with conditions through `when`.",
        [[`String describe(Object o) => switch (o) {
      int n when n > 40 => 'big $n',
      int n => 'int $n',
      String(length: 2) => 'short text',
      [int first, ...] => 'list from $first',
      {'name': String name} => 'map of $name',
      _ => 'other',
    };

void main() {
  final score = 72;
  final grade = switch (score) { >= 80 => 'A', >= 65 => 'B', _ => 'C' };
  print('$grade \${score >= 50 ? 'pass' : 'fail'}');
  for (final o in [42, 7, 'hi', [1, 2], {'name': 'An'}]) print(describe(o));
}`, `B pass
big 42
int 7
short text
list from 1
map of An`]]],
      ["Vòng lặp", "Loops",
        "Có `for`, `for-in`, `while`, `do while`. `indexed` cho cả chỉ số lẫn giá trị.",
        "There are `for`, `for-in`, `while` and `do while`. `indexed` gives both index and value.",
        [[`import 'dart:io';

void main() {
  for (var i = 0; i < 3; i++) stdout.write('$i ');
  for (final (i, s) in ['a', 'b'].indexed) stdout.write('$i$s ');

  var n = 27, steps = 0;
  while (n != 1) {
    n = n.isEven ? n ~/ 2 : 3 * n + 1;
    steps++;
  }
  print(steps);
}`, `0 1 2 0a 1b 111`]]],
      ["List, Map, Set", "Lists, maps, sets",
        "Viết được `if`, `for` và `...` ngay trong collection, rất tiện khi dựng widget Flutter. `map`, `where` tính lười nên thường kết thúc bằng `toList`.",
        "You can put `if`, `for` and `...` inside a collection literal, which is handy for Flutter widgets. `map` and `where` are lazy, so usually finish with `toList`.",
        [[`void main() {
  final nums = [3, 1, 2]..add(5)..sort();
  final admin = true;
  final menu = ['home', if (admin) 'users', for (final n in nums.take(2)) 'p$n'];
  print('$nums $menu');
  print(nums.where((n) => n > 1).map((n) => n * n).toList());
  print('\${nums.reduce((a, b) => a + b)} \${nums.first} \${nums.any((n) => n > 4)}');

  final count = <String, int>{};
  for (final w in 'to be or not to be'.split(' ')) {
    count.update(w, (n) => n + 1, ifAbsent: () => 1);
  }
  print('$count \${{1, 1, 2}.length} \${count['xyz']}');
}`, `[1, 2, 3, 5] [home, users, p1, p2]
[4, 9, 25]
11 1 true
{to: 2, be: 2, or: 1, not: 1} 2 null`]]],
      ["Record và pattern","Records and patterns","Record trả về nhiều giá trị mà không cần class, pattern tách chúng ra. `switch` dạng biểu thức khớp được cả hình dạng của JSON và kèm điều kiện bằng `when`. Có từ Dart 3.","A record returns several values without a class, and patterns take them apart. A `switch` expression can match even the shape of JSON, with extra conditions after `when`. Available since Dart 3.",[["(int, int) range(List<int> a) {\n  final s = [...a]..sort();\n  return (s.first, s.last);\n}\n\nString describe(Object? json) => switch (json) {\n  {'type': 'click', 'at': [int x, int y]} => 'click $x,$y',\n  {'type': 'key', 'key': String k} when k.length == 1 => 'letter $k',\n  [] => 'empty',\n  _ => 'unknown',\n};\n\nvoid main() {\n  final (low, high) = range([4, 9, 2]);\n  print('$low..$high');\n  print(describe({'type': 'click', 'at': [3, 9]}));\n  print(describe({'type': 'key', 'key': 'Shift'}));\n  print(describe([]));\n}","2..9\nclick 3,9\nunknown\nempty"]]],
      ["if và for ngay trong list","if and for inside a list","Viết điều kiện và vòng lặp thẳng trong `[]` hoặc `{}`, kèm `...` để trải một list khác vào. Giao diện Flutter dùng cách này suốt để hiện widget có điều kiện.","Write conditions and loops right inside `[]` or `{}`, with `...` to spread another list. Flutter screens use this all the time to show widgets conditionally.",[["void main() {\n  const loggedIn = true;\n  const extra = ['Help'];\n  final menu = [\n    'Home',\n    if (loggedIn) 'Profile' else 'Sign in',\n    for (var i = 1; i <= 2; i++) 'Tab $i',\n    ...extra,\n  ];\n  print(menu);\n  print({for (final m in menu) m: m.length});\n  print(menu.where((m) => m.startsWith('T')).map((m) => m.toUpperCase()).toList());\n}","[Home, Profile, Tab 1, Tab 2, Help]\n{Home: 4, Profile: 7, Tab 1: 5, Tab 2: 5, Help: 4}\n[TAB 1, TAB 2]"]]]
    ]],
    ["Hàm và class", "Functions and classes", [
      ["Hàm", "Functions",
        "Tham số trong `{}` gọi theo tên, thêm `required` nếu bắt buộc; trong `[]` là tùy chọn theo vị trí. Record trả về nhiều giá trị.",
        "Parameters in `{}` are named, with `required` when mandatory; those in `[]` are optional by position. Records return several values.",
        [[`String greet(String name, {String prefix = 'Hi', required int age}) => '$prefix $name $age';
(int, int) range(List<int> v) => (v.reduce((a, b) => a < b ? a : b), v.reduce((a, b) => a > b ? a : b));

Function counter() {
  var n = 0;
  return () => ++n;
}

void main() {
  print(greet('An', age: 20, prefix: 'Yo'));
  final (lo, hi) = range([3, 9, 4]);
  final next = counter();
  next();
  print('$lo $hi \${next()}');
}`, `Yo An 20
3 9 2`]]],
      ["Class", "Classes",
        "Constructor gán thẳng bằng `this.x`. Có constructor đặt tên và `factory`. Tên bắt đầu bằng `_` là riêng trong file. `..` gọi nhiều phương thức trên cùng object.",
        "Constructors assign directly with `this.x`. There are named constructors and `factory`. A leading `_` makes a name private to its file. `..` calls several methods on one object.",
        [[`class Account {
  final String owner;
  int _balance = 0;

  Account(this.owner);
  Account.guest() : owner = 'guest';
  factory Account.fromJson(Map<String, dynamic> json) => Account(json['owner'] as String);

  int get balance => _balance;
  void deposit(int amount) {
    if (amount <= 0) throw ArgumentError.value(amount, 'amount', 'must be positive');
    _balance += amount;
  }
}

void main() {
  final acc = Account.fromJson({'owner': 'An'})..deposit(50)..deposit(20);
  print('\${acc.owner} \${acc.balance} \${Account.guest().owner}');
}`, `An 70 guest`]]],
      ["Kế thừa, mixin, extension", "Inheritance, mixins, extensions",
        "`extends` một class, `implements` nhiều class (class nào cũng là interface), `with` trộn thêm mixin. Extension thêm phương thức cho kiểu có sẵn.",
        "`extends` one class, `implements` many (every class is an interface) and `with` mixes in a mixin. Extensions add methods to existing types.",
        [[`mixin Loud {
  String get name;
  String shout() => '\${name.toUpperCase()}!';
}
abstract class Animal {
  String get name;
  String speak() => '$name: ...';
}
class Dog extends Animal with Loud {
  @override
  final name = 'Rex';
  @override
  String speak() => '\${super.speak()} woof';
}
extension on int {
  Duration get seconds => Duration(seconds: this);
}

void main() {
  final dog = Dog();
  print('\${dog.speak()} \${dog.shout()} \${90.seconds.inMinutes}');
}`, `Rex: ... woof REX! 1`]]],
      ["Enum và sealed class", "Enums and sealed classes",
        "Enum có trường và phương thức. `sealed` để `switch` kiểm tra đủ mọi lớp con, hợp để mô tả trạng thái màn hình.",
        "Enums can have fields and methods. `sealed` lets `switch` check that every subclass is handled, which suits screen states.",
        [[`enum Level {
  low(1), high(5);
  const Level(this.weight);
  final int weight;
}

sealed class LoadState {}
class Loading extends LoadState {}
class Ready extends LoadState { final List<String> items; Ready(this.items); }
class Failed extends LoadState { final int code; Failed(this.code); }

String render(LoadState s) => switch (s) {
      Loading() => '...',
      Ready(:final items) => items.join(','),
      Failed(:final code) => 'error $code',
    };

void main() {
  print('\${render(Ready(['a', 'b']))} | \${render(Failed(404))}');
  print('\${Level.high.name} \${Level.high.weight} \${Level.values.byName('low').index}');
}`, `a,b | error 404
high 5 0`]]],
      ["Lỗi", "Errors",
        "`on` bắt theo kiểu, `catch` lấy object lỗi, `rethrow` ném tiếp. `Exception` là lỗi dự kiến được, `Error` là lỗi lập trình nên thường không bắt.",
        "`on` catches by type, `catch` captures the object and `rethrow` passes it on. An `Exception` is expected; an `Error` is a programming mistake and usually isn't caught.",
        [[`class PortException implements Exception {
  final int value;
  PortException(this.value);
  @override
  String toString() => '$value is out of range';
}

int port(String text) {
  final n = int.parse(text);
  if (n < 1 || n > 65535) throw PortException(n);
  return n;
}

void main() {
  for (final t in ['80', 'x', '99999']) {
    try {
      print(port(t));
    } on FormatException {
      print('not a number: $t');
    } on PortException catch (e) {
      print(e);
    } finally {
      if (t == '80') print('checked');
    }
  }
}`, `80
checked
not a number: x
99999 is out of range`]]]
    ]],
    ["Bất đồng bộ và Flutter", "Async and Flutter", [
      ["Future và Stream", "Futures and Streams",
        "`Future` là một kết quả tới sau, `Stream` là nhiều kết quả theo thời gian. Dart chạy một luồng với event loop; việc tính nặng đưa sang `Isolate.run` để giao diện không giật.",
        "A `Future` is one later result and a `Stream` is many over time. Dart runs a single thread with an event loop; move heavy work to `Isolate.run` so the interface doesn't stutter.",
        [[`import 'dart:isolate';

Future<String> load(String name, int ms) async {
  await Future.delayed(Duration(milliseconds: ms));
  return '$name done';
}

Stream<int> ticks(int n) async* {
  for (var i = 1; i <= n; i++) {
    await Future.delayed(const Duration(milliseconds: 5));
    yield i * i;
  }
}

Future<void> main() async {
  print(await Future.wait([load('a', 40), load('b', 20)]));
  await for (final t in ticks(3)) print(t);
  print(await load('slow', 5000).timeout(const Duration(milliseconds: 20), onTimeout: () => 'timed out'));
  print(await Isolate.run(() => List.generate(1000, (i) => i).fold<int>(0, (a, b) => a + b)));
}`, `[a done, b done]
1
4
9
timed out
499500`]]],
      ["Widget Flutter", "A Flutter widget",
        "Giao diện là cây widget. `StatelessWidget` không có trạng thái, `StatefulWidget` có; gọi `setState` để vẽ lại. Luôn `dispose` controller.",
        "The interface is a tree of widgets. A `StatelessWidget` has no state and a `StatefulWidget` does; call `setState` to redraw. Always `dispose` controllers.",
        [[`class Counter extends StatefulWidget {
  const Counter({super.key});

  @override
  State<Counter> createState() => _CounterState();
}

class _CounterState extends State<Counter> {
  int count = 0;

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Counter')),
      body: Center(child: Text('$count')),
      floatingActionButton: FloatingActionButton(
        onPressed: () => setState(() => count++),
        child: const Icon(Icons.add),
      ),
    );
  }
}`, ""]]],
      ["pub", "pub",
        "`pubspec.yaml` khai báo thư viện từ pub.dev. Có sẵn công cụ format, phân tích và test.",
        "`pubspec.yaml` declares libraries from pub.dev. Formatting, analysis and testing are built in.",
        [[`dart pub add http
dart format .
dart analyze
dart test`, "", "sh"]]],
      ["Việc nặng đưa sang isolate","Moving heavy work to an isolate","`async` không làm cho tính toán nhẹ đi: vòng lặp dài vẫn làm giật màn hình. `Isolate.run` chạy hàm ở một luồng khác có bộ nhớ riêng rồi gửi kết quả về. Bản web của Dart không hỗ trợ cách này.","`async` doesn't make calculations lighter: a long loop still freezes the screen. `Isolate.run` runs a function on another thread with its own memory and sends the result back. Dart on the web doesn't support it.",[["import 'dart:isolate';\n\nint countPrimes(int max) {\n  var count = 0;\n  for (var n = 2; n <= max; n++) {\n    var prime = true;\n    for (var d = 2; d * d <= n; d++) {\n      if (n % d == 0) {\n        prime = false;\n        break;\n      }\n    }\n    if (prime) count++;\n  }\n  return count;\n}\n\nFuture<void> main() async {\n  print(await Isolate.run(() => countPrimes(100000)));\n}","9592"]]],
      ["Tạo Stream bằng async*","Making a Stream with async*","`async*` cùng `yield` đưa ra từng giá trị theo thời gian: tiến độ tải, tin nhắn mới. `StreamController` dành cho sự kiện do nơi khác đẩy vào, nhớ `close` khi xong.","`async*` with `yield` hands out values over time: download progress, new messages. A `StreamController` is for events pushed from elsewhere; remember to `close` it.",[["import 'dart:async';\n\nStream<int> countdown(int from) async* {\n  for (var i = from; i > 0; i--) {\n    await Future.delayed(const Duration(milliseconds: 5));\n    yield i;\n  }\n}\n\nFuture<void> main() async {\n  await for (final n in countdown(3)) {\n    print(n);\n  }\n  final total = await countdown(4).where((n) => n.isEven).fold(0, (a, b) => a + b);\n  print(total);\n}","3\n2\n1\n6"]]]
    ]],
    ["Đọc code AI viết", "Reading AI-written code", [
      ["Dấu ! là một lời hứa", "The ! is a promise",
        "`!` nói với compiler rằng giá trị chắc chắn không null. AI hay thêm nó để hết lỗi đỏ. Sai thì app sập lúc chạy. Hỏi xem khi nào giá trị có thể null, rồi xử lý bằng `??` hoặc `if`.",
        "`!` tells the compiler a value is never null. AI often adds it to silence an error. If that's wrong the app crashes at runtime. Ask when the value could be null and handle it with `??` or `if`.",
        [[`void main() {
  final ages = {'An': 30};
  print(ages['Binh'] ?? 'unknown');
  try {
    print(ages['Binh']! + 1);
  } catch (e) {
    print(e);
  }
}`, `unknown
Null check operator used on a null value`]]],
      ["Future không được chờ", "A Future nobody waits for",
        "Quên `await` thì hàm đi tiếp và lỗi bên trong không rơi vào `try`. Bật lint `unawaited_futures` để analyzer báo giúp.",
        "Without `await` the function moves on and errors inside skip the `try`. Enable the `unawaited_futures` lint so the analyzer reports it.",
        [[`Future<void> save(String name) async {
  await Future.delayed(Duration(milliseconds: 5));
  print('saved $name');
}

Future<void> main() async {
  save('draft');
  print('closed the screen');
  await save('final');
}`, `closed the screen
saved draft
saved final`]]],
      ["So sánh object", "Comparing objects",
        "Hai object cùng dữ liệu vẫn khác nhau nếu class không định nghĩa `==`. Vì vậy `contains` và so sánh state trong Riverpod hay Bloc cho kết quả lạ. Record có sẵn so sánh theo giá trị, class thì dùng freezed hoặc tự viết.",
        "Two objects with the same data differ unless the class defines `==`. That makes `contains` and state comparison in Riverpod or Bloc behave oddly. Records compare by value; for classes use freezed or write it yourself.",
        [[`class Point {
  final int x, y;
  Point(this.x, this.y);
}

void main() {
  print(Point(1, 2) == Point(1, 2));
  print((1, 2) == (1, 2));
  print([Point(1, 2)].contains(Point(1, 2)));
}`, `false
true
false`]]]
    ]]
];
