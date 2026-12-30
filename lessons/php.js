LESSONS["php"] = [
    ["Cú pháp và kiểu dữ liệu", "Syntax and types", [
      ["Chạy PHP", "Running PHP",
        "Code PHP nằm sau thẻ `<?php`, có thể trộn với HTML. Trên server, mỗi request chạy script từ đầu rồi xóa sạch, nên không có trạng thái giữ lại giữa các request. Thử nhanh bằng `php -S`. Các ví dụ sau bỏ thẻ mở `<?php`.",
        "PHP code follows a `<?php` tag and can be mixed with HTML. On a server each request runs the script from scratch and discards everything, so no state survives between requests. Try things quickly with `php -S`. Later examples leave out the `<?php` tag.",
        [[`$name = "PHP";
echo "Hello $name\\n";`, `Hello PHP`],
        [`php app.php
php -S localhost:8000 -t public`, "", "sh"]]],
      ["Biến và kiểu", "Variables and types",
        "Biến bắt đầu bằng `$`, kiểu đi theo giá trị. PHP hay tự ép kiểu; đặt `declare(strict_types=1)` ở đầu file để tham số sai kiểu báo lỗi. Dùng `===` thay cho `==`.",
        "Variables start with `$` and the type follows the value. PHP converts types freely; put `declare(strict_types=1)` at the top of a file so wrong argument types raise errors. Use `===` rather than `==`.",
        [[`$count = 3;
$price = 9.5;
$ok = true;
$none = null;
var_dump($count * $price, "5" + 3, "5" == 5, "5" === 5, 7 / 2, intdiv(7, 2));
echo $none ?? "default", " ", gettype($ok), "\\n";`, `float(28.5)
int(8)
bool(true)
bool(false)
float(3.5)
int(3)
default boolean`]]],
      ["Chuỗi", "Strings",
        "Nháy kép thay biến vào chuỗi, nháy đơn thì không. Nối chuỗi bằng dấu chấm. Chữ có dấu phải dùng hàm `mb_`, vì hàm thường đếm byte.",
        "Double quotes expand variables and single quotes don't. Join with a dot. Accented text needs the `mb_` functions, since the plain ones count bytes.",
        [[`$city = "tokyo";
$user = ["name" => "An"];
echo "Hi {$user['name']}", ' $city', " " . strtoupper($city), "\\n";
echo substr($city, 0, 3), " ", str_contains($city, "ky") ? "yes" : "no", " ", str_replace("o", "0", $city), "\\n";
echo strlen("Hà"), " ", sprintf("%05.1f|%03d", 3.14159, 7), "\\n";
echo implode("-", explode(",", "a,b,c")), "\\n";`, `Hi An $city TOKYO
tok yes t0ky0
3 003.1|007
a-b-c`],
        [`mb_strlen("Hà");          // 2, needs the mbstring extension
mb_strtoupper("hà nội");  // HÀ NỘI`, ""]]]
    ]],
    ["Điều kiện và vòng lặp", "Conditions and loops", [
      ["if và match", "if and match",
        "Giá trị coi là sai: `false`, `0`, `\"\"`, `\"0\"`, `[]`, `null`. `match` (PHP 8) so sánh bằng `===`, trả về giá trị và báo lỗi khi không nhánh nào khớp, an toàn hơn `switch`.",
        "Falsy values are `false`, `0`, `\"\"`, `\"0\"`, `[]` and `null`. `match` (PHP 8) compares with `===`, returns a value and throws if nothing matches, which makes it safer than `switch`.",
        [[`$score = 72;
$grade = match (true) {
    $score >= 80 => "A",
    $score >= 65 => "B",
    default => "C",
};
echo $grade, "\\n";

if ($score >= 50 && !empty($grade)) {
    echo "pass\\n";
} elseif ($score > 40) {
    echo "retry\\n";
}
echo match ("SUN") { "SAT", "SUN" => "rest", "MON" => "work" }, "\\n";`, `B
pass
rest`]]],
      ["Vòng lặp", "Loops",
        "`foreach` là vòng lặp dùng nhiều nhất, lấy được cả khóa. Khi lặp bằng tham chiếu `&$x`, nhớ `unset($x)` sau vòng lặp vì biến vẫn trỏ vào phần tử cuối.",
        "`foreach` is the workhorse and can yield keys too. When looping by reference with `&$x`, call `unset($x)` afterwards, because the variable still points at the last element.",
        [[`foreach (["An" => 20, "Binh" => 25] as $name => $age) {
    echo "$name=$age ";
}
for ($i = 0; $i < 3; $i++) echo $i;

$n = 27;
$steps = 0;
while ($n !== 1) {
    $n = $n % 2 === 0 ? intdiv($n, 2) : 3 * $n + 1;
    $steps++;
}
echo " $steps\\n";

$nums = [1, 2, 3];
foreach ($nums as &$x) $x *= 10;
unset($x);
echo implode(",", $nums), "\\n";`, `An=20 Binh=25 012 111
10,20,30`]]]
    ]],
    ["Mảng và hàm", "Arrays and functions", [
      ["Mảng", "Arrays",
        "Một kiểu `array` duy nhất vừa là danh sách vừa là map có thứ tự. Gán mảng là chép. Truy cập khóa không có chỉ cảnh báo, dùng `??` để đặt mặc định.",
        "A single `array` type is both a list and an ordered map. Assigning copies. Reading a missing key only warns; use `??` for a default.",
        [[`$list = [3, 1, 2];
$list[] = 5;
sort($list);
echo implode(",", $list), " ", count($list), " ", in_array(5, $list) ? "has 5" : "", "\\n";

$user = ["name" => "An", "age" => 20];
$user["city"] = "Hue";
unset($user["age"]);
["name" => $name] = $user;
echo $name, " ", $user["phone"] ?? "none", " ", json_encode([...$user, "vip" => true]), "\\n";`, `1,2,3,5 4 has 5
An none {"name":"An","city":"Hue","vip":true}`]]],
      ["array_map, array_filter", "array_map, array_filter",
        "Thứ tự tham số không thống nhất: `array_map` nhận hàm trước, `array_filter` nhận mảng trước. `array_filter` giữ nguyên khóa cũ, gọi `array_values` để đánh số lại.",
        "Argument order is inconsistent: `array_map` takes the function first and `array_filter` the array first. `array_filter` keeps the old keys; call `array_values` to renumber.",
        [[`$items = [
    ["name" => "pen", "price" => 2],
    ["name" => "lamp", "price" => 30],
    ["name" => "desk", "price" => 90],
];
$big = array_values(array_filter($items, fn($i) => $i["price"] > 10));
echo implode(",", array_column($big, "name")), "\\n";
echo array_sum(array_map(fn($i) => $i["price"], $items)), "\\n";

usort($items, fn($a, $b) => $b["price"] <=> $a["price"]);
echo $items[0]["name"], "\\n";`, `lamp,desk
122
desk`]]],
      ["Hàm", "Functions",
        "Nên khai báo kiểu tham số và kiểu trả về. Gọi được bằng tên tham số. Closure thường phải `use` biến bên ngoài, arrow function `fn` tự thấy.",
        "Declare parameter and return types. Arguments can be passed by name. Regular closures need `use` for outside variables, while `fn` arrow functions see them automatically.",
        [[`function greet(string $name, string $prefix = "Hi", string ...$tags): string {
    return "$prefix $name" . ($tags ? " #" . implode(" #", $tags) : "");
}
echo greet(prefix: "Yo", name: "An"), " | ", greet("Binh", "Hi", "a", "b"), "\\n";

function find(int $id): ?string { return $id === 1 ? "An" : null; }
echo find(2) ?? "not found", "\\n";

$rate = 1.1;
$tax = function (float $x) use ($rate) { return round($x * $rate, 2); };
$twice = fn($x) => $x * 2;
echo $tax(10), " ", $twice(21), " ", implode(",", array_map(strtoupper(...), ["a", "b"])), "\\n";`, `Yo An | Hi Binh #a #b
not found
11 42 A,B`]]],
      ["Sắp xếp và gom nhóm","Sorting and grouping","`usort` sắp theo hàm so sánh, dấu `<=>` trả về âm, 0 hoặc dương, nên so được nhiều tiêu chí bằng cách so hai mảng. Chú ý họ hàm sắp xếp: `sort` bỏ khóa, `asort` giữ khóa và xếp theo giá trị, `ksort` xếp theo khóa.","`usort` sorts with a comparison function, and `<=>` gives a negative, zero or positive number, so comparing two arrays handles several rules. Mind the family: `sort` drops keys, `asort` keeps them and sorts by value, `ksort` sorts by key.",[["<?php\n$trips = [\n    ['city' => 'Nara', 'days' => 1],\n    ['city' => 'Osaka', 'days' => 3],\n    ['city' => 'Kyoto', 'days' => 3],\n];\nusort($trips, fn($a, $b) => [$b['days'], $a['city']] <=> [$a['days'], $b['city']]);\necho implode(' ', array_column($trips, 'city')), \"\\n\";\n\n$groups = [];\nforeach ($trips as ['city' => $city, 'days' => $days]) {\n    $groups[$days][] = $city;\n}\necho json_encode($groups), \"\\n\";\n\n$stock = ['pen' => 3, 'book' => 7];\narsort($stock);\necho json_encode($stock), ' ', array_sum($stock), \"\\n\";","Kyoto Osaka Nara\n{\"3\":[\"Kyoto\",\"Osaka\"],\"1\":[\"Nara\"]}\n{\"book\":7,\"pen\":3} 10"]]],
      ["Generator","Generators","`yield` đưa ra từng giá trị rồi tạm dừng, nên đọc file vài GB hay duyệt bảng lớn mà bộ nhớ gần như không tăng. Generator chỉ đi được một lượt.","`yield` hands out one value and pauses, so you can read a huge file or a big table with almost no extra memory. A generator can be walked only once.",[["<?php\nfunction evens(iterable $numbers): Generator {\n    foreach ($numbers as $n) {\n        if ($n % 2 === 0) yield $n;\n    }\n}\n\nfunction naturals(): Generator {\n    for ($n = 1; ; $n++) yield $n;\n}\n\nforeach (evens(naturals()) as $n) {\n    if ($n > 10) break;\n    echo $n, ' ';\n}\necho \"\\n\";","2 4 6 8 10"]]]
    ]],
    ["Hướng đối tượng và lỗi", "Objects and errors", [
      ["Class", "Classes",
        "Khai báo thuộc tính ngay trong constructor cho gọn. `readonly` chỉ gán được một lần. `->` cho object, `::` cho static và hằng số.",
        "Declare properties right in the constructor for brevity. `readonly` can be set only once. Use `->` for objects and `::` for static members and constants.",
        [[`class Account {
    const CURRENCY = "VND";
    private int $balance = 0;

    public function __construct(public readonly string $owner) {}

    public function deposit(int $amount): static {
        if ($amount <= 0) throw new InvalidArgumentException("amount must be positive");
        $this->balance += $amount;
        return $this;
    }
    public function balance(): int { return $this->balance; }
}

$acc = (new Account("An"))->deposit(50)->deposit(20);
echo $acc->owner, " ", $acc->balance(), " ", Account::CURRENCY, "\\n";`, `An 70 VND`]]],
      ["Interface, trait, enum", "Interfaces, traits, enums",
        "Kế thừa một class, cài nhiều interface. `trait` chép phương thức vào nhiều class. `enum` (PHP 8.1) có thể gắn giá trị để lưu database.",
        "Extend one class and implement many interfaces. A `trait` copies methods into several classes. An `enum` (PHP 8.1) can carry a value for storing in a database.",
        [[`enum Status: string {
    case Draft = "draft";
    case Live = "live";
    public function label(): string { return ucfirst($this->value); }
}
interface HasArea { public function area(): float; }
trait Describes {
    public function describe(): string { return static::class . " " . $this->area(); }
}
class Square implements HasArea {
    use Describes;
    public function __construct(private float $side) {}
    public function area(): float { return $this->side ** 2; }
}
echo (new Square(3))->describe(), " ", Status::from("live")->label(), " ", Status::tryFrom("x")?->label() ?? "unknown", "\\n";`, `Square 9 Live unknown`]]],
      ["Exception", "Exceptions",
        "`Throwable` là gốc chung của `Exception` và `Error`. Bắt được nhiều loại trong một `catch`.",
        "`Throwable` is the common root of `Exception` and `Error`. One `catch` can take several types.",
        [[`function parse(string $json): array {
    return json_decode($json, true, flags: JSON_THROW_ON_ERROR);
}
try {
    echo parse('{"port": 80}')["port"], "\\n";
    parse("{oops");
} catch (JsonException | TypeError $e) {
    echo $e::class, ": ", $e->getMessage(), "\\n";
} finally {
    echo "done\\n";
}`, `80
JsonException: Syntax error
done`]]],
      ["readonly và tham số có tên","readonly and named arguments","Khai báo thuộc tính ngay trong hàm tạo giúp class dữ liệu còn vài dòng. `readonly` không cho sửa sau khi tạo. Gọi bằng tên tham số thì đọc là hiểu, và bỏ qua được các giá trị mặc định.","Declaring properties right in the constructor makes data classes a few lines long. `readonly` forbids changes after creation. Named arguments read clearly and let you skip defaults.",[["<?php\nfinal readonly class Trip {\n    public function __construct(\n        public string $city,\n        public int $days = 1,\n        public bool $paid = false,\n    ) {}\n}\n\n$t = new Trip(city: 'Kyoto', paid: true);\necho $t->city, ' ', $t->days, ' ', var_export($t->paid, true), \"\\n\";\ntry {\n    $t->days = 5;\n} catch (Error $e) {\n    echo $e->getMessage(), \"\\n\";\n}","Kyoto 1 true\nCannot modify readonly property Trip::$days"]]]
    ]],
    ["Web và dự án", "Web and projects", [
      ["Form và bảo mật", "Forms and security",
        "Dữ liệu gửi lên nằm trong `$_GET`, `$_POST`. Luôn escape khi in ra bằng `htmlspecialchars` để chặn XSS. Mật khẩu phải qua `password_hash`, không bao giờ lưu thẳng.",
        "Submitted data arrives in `$_GET` and `$_POST`. Always escape output with `htmlspecialchars` to block XSS. Passwords go through `password_hash` and are never stored as is.",
        [[`$input = '<script>alert(1)</script>';
echo htmlspecialchars($input), "\\n";

$hash = password_hash("secret", PASSWORD_DEFAULT);
var_dump(password_verify("secret", $hash), password_verify("wrong", $hash));
var_dump(filter_var("a@example.com", FILTER_VALIDATE_EMAIL), filter_var("x", FILTER_VALIDATE_INT));`, `&lt;script&gt;alert(1)&lt;/script&gt;
bool(true)
bool(false)
string(13) "a@example.com"
bool(false)`]]],
      ["Database với PDO", "Databases with PDO",
        "PDO nói chuyện với nhiều loại database. Luôn dùng prepared statement với tham số, không nối chuỗi vào SQL, để chặn SQL injection.",
        "PDO talks to many databases. Always use prepared statements with parameters and never concatenate into SQL, which prevents SQL injection.",
        [[`$db = new PDO("mysql:host=localhost;dbname=app;charset=utf8mb4", $user, $password, [
    PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
    PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
]);

$stmt = $db->prepare("SELECT id, name FROM users WHERE age > ? AND city = ?");
$stmt->execute([18, $city]);
foreach ($stmt as $row) {
    echo htmlspecialchars($row["name"]);
}`, ""]]],
      ["Composer và Laravel", "Composer and Laravel",
        "Composer quản lý thư viện và tự nạp class theo namespace (PSR-4). Laravel là framework phổ biến nhất, có sẵn routing, ORM Eloquent, queue.",
        "Composer manages libraries and autoloads classes by namespace (PSR-4). Laravel is the most popular framework, with routing, the Eloquent ORM and queues built in.",
        [[`composer require guzzlehttp/guzzle
composer create-project laravel/laravel shop
php artisan make:model Product -mc
php artisan migrate`, "", "sh"],
        [`Route::post('/products', function (Request $request) {
    $data = $request->validate([
        'name'  => 'required|string|max:100',
        'price' => 'required|integer|min:0',
    ]);
    return Product::create($data);
});`, ""]]]
    ]],
    ["Đọc code AI viết", "Reading AI-written code", [
      ["So sánh lỏng ==","Loose comparison ==","`==` tự đổi kiểu trước khi so nên ra kết quả bất ngờ. Nguy hiểm nhất là `strpos` trả về `0` khi tìm thấy ở đầu chuỗi, mà `0` lại coi như sai. Dùng `===`, hoặc `str_contains`. Thêm `strict_types` để PHP không tự đổi kiểu tham số.","`==` converts types before comparing, with surprising results. The worst case is `strpos` returning `0` for a match at the start, and `0` counts as false. Use `===`, or `str_contains`. Add `strict_types` so PHP stops converting arguments.",[["<?php\ndeclare(strict_types=1);\n\nvar_dump('1e3' == '1000', '1e3' === '1000', null == false);\n\n$found = strpos('tokyo', 'to');\necho $found ? 'found' : 'missing (wrong!)', \"\\n\";\necho $found !== false ? 'found' : 'missing', \"\\n\";\necho str_contains('tokyo', 'to') ? 'found' : 'missing', \"\\n\";","bool(true)\nbool(false)\nbool(true)\nmissing (wrong!)\nfound\nfound"]]]
    ]]
];
