LESSONS["cpp"] = [
    ["Cú pháp và kiểu dữ liệu", "Syntax and types", [
      ["Chương trình đầu tiên", "A first program",
        "C++ gần như chứa trọn C và thêm class, template, thư viện chuẩn. Nên học thẳng C++ hiện đại (C++17 trở lên) thay vì kiểu C có con trỏ thô. `std::` là namespace của thư viện chuẩn; đừng viết `using namespace std;` trong header.",
        "C++ contains nearly all of C and adds classes, templates and a standard library. Learn modern C++ (C++17 and later) directly rather than C style with raw pointers. `std::` is the standard library namespace; never put `using namespace std;` in a header.",
        [[`#include <iostream>
#include <string>

int main() {
    std::string name = "C++";
    std::cout << "Hello " << name << '\\n';
}`, `Hello C++`],
        [`g++ -std=c++23 -Wall -Wextra -g main.cpp -o main && ./main`, "", "sh"]]],
      ["Biến, auto, const", "Variables, auto, const",
        "`auto` để compiler suy ra kiểu. Khởi tạo bằng `{}` chặn việc làm mất dữ liệu khi ép kiểu. `const` là không sửa được, `constexpr` là tính xong từ lúc biên dịch.",
        "`auto` lets the compiler infer the type. Initialising with `{}` blocks lossy conversions. `const` can't be modified, and `constexpr` is computed at compile time.",
        [[`#include <iostream>

constexpr int square(int x) { return x * x; }

int main() {
    auto count = 3;
    const double pi{3.14159};
    static_assert(square(4) == 16);       // checked while compiling
    std::cout << 7 / 2 << ' ' << 7 / 2.0 << ' ' << count * pi << '\\n';
}`, `3 3.5 9.42477`]]],
      ["Tham chiếu", "References",
        "`T&` là tên khác của một biến, không null và không đổi được đích. Truyền object lớn bằng `const T&` để khỏi chép. Đừng trả về tham chiếu tới biến cục bộ.",
        "`T&` is another name for a variable; it is never null and can't be redirected. Pass large objects as `const T&` to avoid copying. Never return a reference to a local variable.",
        [[`#include <iostream>
#include <string>

void shout(std::string& s) { s += "!"; }
std::size_t length(const std::string& s) { return s.size(); }

int main() {
    std::string text = "go";
    std::string& alias = text;
    shout(alias);
    std::cout << text << ' ' << length(text) << '\\n';
}`, `go! 3`]]],
      ["Chuỗi", "Strings",
        "`std::string` tự quản lý bộ nhớ. `std::string_view` là cửa sổ nhìn vào chuỗi có sẵn, không chép, nên không được sống lâu hơn chuỗi gốc. `std::format` (C++20) định dạng giống Python.",
        "`std::string` manages its own memory. `std::string_view` is a window onto existing text with no copy, so it must not outlive the original. `std::format` (C++20) formats much like Python.",
        [[`#include <format>
#include <iostream>
#include <string>
#include <string_view>

bool isPath(std::string_view s) { return s.starts_with('/'); }

int main() {
    std::string s = "tokyo";
    s[0] = 'T';
    std::cout << s.substr(0, 3) << ' ' << s.find("ky") << ' ' << isPath("/api") << '\\n';
    std::cout << std::format("{:>6}|{:.2f}|{:03}\\n", s, 3.14159, 7);
    std::cout << std::stoi("42") + 1 << ' ' << std::to_string(5) + "x" << '\\n';
}`, `Tok 2 1
 Tokyo|3.14|007
43 5x`]]]
    ]],
    ["Điều kiện, vòng lặp, hàm", "Conditions, loops, functions", [
      ["if và switch", "if and switch",
        "Giống C, thêm khả năng khai báo biến ngay trong `if`. `switch` chỉ nhận số nguyên và enum. `enum class` không lẫn với số và không làm bẩn tên bên ngoài.",
        "Same as C, plus the ability to declare a variable inside `if`. `switch` takes only integers and enums. An `enum class` doesn't mix with numbers or leak names.",
        [[`#include <iostream>
#include <map>

enum class Light { Red, Green };

int main() {
    std::map<std::string, int> ages{{"An", 20}};
    if (auto it = ages.find("An"); it != ages.end())
        std::cout << it->first << ' ' << it->second << '\\n';

    Light light = Light::Green;
    switch (light) {
        case Light::Red: std::cout << "stop\\n"; break;
        case Light::Green: std::cout << "go\\n"; break;
    }
}`, `An 20
go`]]],
      ["Vòng lặp", "Loops",
        "Vòng lặp theo phần tử dùng `const auto&` để đọc, `auto&` để sửa. Structured binding tách cặp giá trị ra hai tên.",
        "In range-based loops use `const auto&` to read and `auto&` to modify. Structured bindings split a pair into two names.",
        [[`#include <iostream>
#include <map>
#include <vector>

int main() {
    std::vector<int> nums{1, 2, 3};
    for (auto& n : nums) n *= 10;
    for (const auto& n : nums) std::cout << n << ' ';

    for (const auto& [name, age] : std::map<std::string, int>{{"An", 20}, {"Binh", 25}})
        std::cout << name << '=' << age << ' ';

    for (int i = 0; i < 10; i += 3) std::cout << i << ' ';
}`, `10 20 30 An=20 Binh=25 0 3 6 9`]]],
      ["Hàm và lambda", "Functions and lambdas",
        "Hàm nạp chồng được theo kiểu tham số. Lambda có phần bắt biến: `[&]` bắt bằng tham chiếu, `[=]` bằng bản sao, hoặc ghi rõ từng biến. Bắt bằng tham chiếu rồi dùng sau khi biến đã mất là lỗi nặng.",
        "Functions can be overloaded by parameter type. Lambdas have a capture list: `[&]` by reference, `[=]` by copy, or named variables. Capturing by reference and using it after the variable is gone is a serious bug.",
        [[`#include <functional>
#include <iostream>
#include <string>

int twice(int x) { return x * 2; }
std::string twice(const std::string& s) { return s + s; }

std::function<int()> counter() {
    return [n = 0]() mutable { return ++n; };
}

int main() {
    std::cout << twice(21) << ' ' << twice(std::string("ab")) << '\\n';
    auto next = counter();
    next();
    int base = 100;
    auto add = [base](int x) { return base + x; };
    std::cout << next() << ' ' << add(5) << '\\n';
}`, `42 abab
2 105`]]]
    ]],
    ["Thư viện chuẩn", "The standard library", [
      ["vector và array", "vector and array",
        "`std::vector` là lựa chọn mặc định cho danh sách, dữ liệu nằm liền nhau nên rất nhanh. `[]` không kiểm tra giới hạn, `at()` thì có. Khi vector lớn lên, mọi con trỏ và iterator cũ có thể hết hiệu lực.",
        "`std::vector` is the default list; its data is contiguous and therefore fast. `[]` checks no bounds, `at()` does. When a vector grows, old pointers and iterators may become invalid.",
        [[`#include <iostream>
#include <stdexcept>
#include <vector>

int main() {
    std::vector<int> v{3, 1};
    v.reserve(10);
    v.push_back(2);
    std::erase_if(v, [](int x) { return x == 1; });
    std::cout << v.size() << ' ' << v.front() << ' ' << v.back() << '\\n';
    try { std::cout << v.at(9); }
    catch (const std::out_of_range&) { std::cout << "out of range\\n"; }
}`, `2 3 2
out of range`]]],
      ["map, unordered_map, set", "map, unordered_map, set",
        "`map` sắp theo khóa, `unordered_map` dùng bảng băm nên nhanh hơn. `m[key]` tự tạo phần tử nếu chưa có, muốn chỉ kiểm tra thì dùng `contains`.",
        "`map` is sorted by key, and `unordered_map` uses hashing and is faster. `m[key]` creates the entry if missing; to only check, use `contains`.",
        [[`#include <iostream>
#include <map>
#include <set>
#include <sstream>

int main() {
    std::map<std::string, int> count;
    std::istringstream text("to be or not to be");
    for (std::string w; text >> w;) count[w]++;

    for (const auto& [w, n] : count) std::cout << w << n << ' ';
    std::cout << count.contains("xyz") << ' ' << std::set{3, 1, 1}.size() << '\\n';
}`, `be2 not1 or1 to2 0 2`]]],
      ["Thuật toán và ranges", "Algorithms and ranges",
        "`<algorithm>` có sẵn sắp xếp, tìm kiếm, đếm. Bản `std::ranges` (C++20) nhận thẳng container. View như `filter`, `transform` ghép bằng `|` và chỉ tính khi duyệt.",
        "`<algorithm>` provides sorting, searching and counting. The `std::ranges` versions (C++20) take containers directly. Views such as `filter` and `transform` chain with `|` and compute only when iterated.",
        [[`#include <algorithm>
#include <iostream>
#include <numeric>
#include <ranges>
#include <vector>

int main() {
    std::vector<int> v{5, 2, 8, 1};
    std::ranges::sort(v, std::greater{});
    std::cout << v[0] << ' ' << std::ranges::count_if(v, [](int x) { return x > 1; })
              << ' ' << std::accumulate(v.begin(), v.end(), 0) << '\\n';

    for (int x : v | std::views::filter([](int x) { return x % 2 == 0; })
                   | std::views::transform([](int x) { return x * x; }))
        std::cout << x << ' ';
}`, `8 3 16
64 4`]]],
      ["optional và variant", "optional and variant",
        "`std::optional` là có thể không có giá trị. `std::variant` là một trong vài kiểu, an toàn hơn `union`. `std::expected` (C++23) mang kết quả hoặc lỗi mà không cần exception.",
        "`std::optional` may hold no value. `std::variant` is one of several types, safer than a `union`. `std::expected` (C++23) carries a result or an error without exceptions.",
        [[`#include <expected>
#include <iostream>
#include <optional>
#include <string>
#include <variant>

std::optional<int> findAge(const std::string& name) {
    if (name == "An") return 20;
    return std::nullopt;
}
std::expected<int, std::string> divide(int a, int b) {
    if (b == 0) return std::unexpected("divide by zero");
    return a / b;
}

int main() {
    std::cout << findAge("Binh").value_or(-1) << ' ' << divide(1, 0).error() << '\\n';
    std::variant<int, std::string> v = "text";
    std::visit([](const auto& x) { std::cout << x << '\\n'; }, v);
}`, `-1 divide by zero
text`]]],
      ["stack, queue, priority_queue","stack, queue, priority_queue","Ba kiểu có sẵn, không phải tự viết như trong C. `stack` lấy ra phần tử vào sau cùng, `queue` lấy ra phần tử vào trước, `priority_queue` luôn đưa ra phần tử lớn nhất. Muốn lấy nhỏ nhất thì thêm `std::greater`. Hàm `pop` không trả về giá trị, phải đọc trước rồi mới xóa.","Three ready-made types, so no need to write them as in C. `stack` gives back the last item added, `queue` the first, and `priority_queue` always the largest. Add `std::greater` to get the smallest instead. `pop` returns nothing: read the value first, then remove it.",[["#include <functional>\n#include <iostream>\n#include <queue>\n#include <stack>\n#include <vector>\n\nint main() {\n    std::stack<int> s;\n    std::queue<int> q;\n    std::priority_queue<int> big;\n    std::priority_queue<int, std::vector<int>, std::greater<>> small;\n    for (int x : {3, 9, 1}) { s.push(x); q.push(x); big.push(x); small.push(x); }\n\n    std::cout << s.top() << ' ' << q.front() << ' ' << big.top() << ' ' << small.top() << '\\n';\n    while (!big.empty()) {\n        std::cout << big.top() << ' ';\n        big.pop();\n    }\n    std::cout << '\\n';\n}","1 3 9 1\n9 3 1"]]],
      ["multiset và multimap","multiset and multimap","Giống `set` và `map` nhưng cho phép trùng, dữ liệu luôn được sắp xếp sẵn. Bẫy hay gặp: `erase(giá trị)` xóa hết mọi phần tử bằng giá trị đó. Muốn xóa đúng một cái thì đưa vào vị trí lấy từ `find`.","Like `set` and `map` but duplicates are allowed, and the data stays sorted. A common trap: `erase(value)` removes every equal item. To remove just one, pass the position returned by `find`.",[["#include <iostream>\n#include <map>\n#include <set>\n#include <string>\n\nint main() {\n    std::multiset<int> scores{7, 9, 7, 5, 7};\n    scores.erase(scores.find(7));        // removes one 7\n    std::cout << scores.count(7) << '\\n';\n    scores.erase(7);                     // removes all of them\n    for (int x : scores) std::cout << x << ' ';\n    std::cout << '\\n';\n\n    std::multimap<std::string, std::string> lines{\n        {\"Tokyo\", \"Yamanote\"}, {\"Osaka\", \"Midosuji\"}, {\"Tokyo\", \"Chuo\"}};\n    auto [first, last] = lines.equal_range(\"Tokyo\");\n    for (auto it = first; it != last; ++it) std::cout << it->second << '\\n';\n}","2\n5 9\nYamanote\nChuo"]]],
      ["Đọc và ghi file","Reading and writing files","`ofstream` để ghi, `ifstream` để đọc, dùng `<<` và `>>` như với màn hình. File tự đóng khi biến ra khỏi phạm vi, không cần gọi `close`. Luôn kiểm tra xem file có mở được không.","Use `ofstream` to write and `ifstream` to read, with `<<` and `>>` just like the screen. The file closes itself when the variable goes out of scope, so no `close` is needed. Always check that it opened.",[["#include <filesystem>\n#include <fstream>\n#include <iostream>\n#include <string>\n\nint main() {\n    const std::filesystem::path path = \"stations.txt\";\n    {\n        std::ofstream out(path);\n        out << \"Shinjuku 3500000\\nKyoto 400000\\n\";\n    }                                    // closed here\n\n    std::ifstream in(path);\n    if (!in) { std::cerr << \"cannot open\\n\"; return 1; }\n\n    std::string name;\n    long people, total = 0;\n    while (in >> name >> people) total += people;\n    std::cout << total << ' ' << std::filesystem::file_size(path) << '\\n';\n    in.close();\n    std::filesystem::remove(path);\n}","3900000 30"]]],
      ["Tách chuỗi với stringstream","Splitting text with stringstream","`istringstream` biến một chuỗi thành luồng nhập, nên tách theo khoảng trắng bằng `>>`, tách theo dấu phẩy bằng `getline`. Đổi chuỗi thành số thì dùng `std::stoi`, hoặc `std::from_chars` khi cần nhanh và không muốn ném lỗi.","`istringstream` turns a string into an input stream: split on spaces with `>>`, or on commas with `getline`. Convert text to numbers with `std::stoi`, or with `std::from_chars` when you want speed and no exceptions.",[["#include <charconv>\n#include <iostream>\n#include <sstream>\n#include <string>\n\nint main() {\n    std::istringstream words(\"the last train\");\n    int count = 0;\n    for (std::string w; words >> w;) count++;\n\n    std::istringstream row(\"An,20,Hanoi\");\n    for (std::string cell; std::getline(row, cell, ',');) std::cout << '[' << cell << ']';\n    std::cout << ' ' << count << '\\n';\n\n    std::string text = \"42abc\";\n    int value = 0;\n    auto [end, error] = std::from_chars(text.data(), text.data() + text.size(), value);\n    std::cout << value << \", left over: \" << end << '\\n';\n}","[An][20][Hanoi] 3\n42, left over: abc"]]]
    ]],
    ["Class và bộ nhớ", "Classes and memory", [
      ["struct và class","struct and class","Trong C++, `struct` cũng có hàm và kế thừa như `class`. Khác nhau ở mặc định: `struct` là `public`, `class` là `private`. Thói quen chung: dữ liệu đơn giản thì dùng `struct`; cần giữ dữ liệu luôn hợp lệ thì dùng `class`, chỉ cho sửa qua hàm. Đó là tính đóng gói trong OOP.","In C++ a `struct` can have functions and inheritance just like a `class`. The difference is the default: `struct` is `public`, `class` is `private`. The usual habit: `struct` for plain data, `class` when data must stay valid and only change through functions. That is encapsulation in OOP.",[["#include <iostream>\n#include <stdexcept>\n\nstruct Point {               // public by default\n    int x = 0, y = 0;\n};\n\nclass Account {              // private by default\n    long balance = 0;\npublic:\n    void deposit(long amount) {\n        if (amount <= 0) throw std::invalid_argument(\"amount must be positive\");\n        balance += amount;\n    }\n    long total() const { return balance; }\n};\n\nint main() {\n    Point p{3, 4};\n    p.x = 10;\n    Account a;\n    a.deposit(500);\n    // a.balance = 999;      // error: 'balance' is private\n    std::cout << p.x << ' ' << p.y << ' ' << a.total() << '\\n';\n}","10 4 500","cpp"]]],
      ["Class và RAII", "Classes and RAII",
        "Destructor `~T` chạy tự động khi object ra khỏi phạm vi, kể cả khi có exception. RAII là nguyên tắc gắn tài nguyên với vòng đời object: mở trong constructor, đóng trong destructor. Đây là ý tưởng quan trọng nhất của C++.",
        "The destructor `~T` runs automatically when an object leaves scope, even during an exception. RAII ties a resource to an object's lifetime: acquire in the constructor, release in the destructor. It is the most important idea in C++.",
        [[`#include <iostream>
#include <string>
#include <utility>

class Conn {
public:
    explicit Conn(std::string host) : host_(std::move(host)) { std::cout << "open " << host_ << '\\n'; }
    ~Conn() { std::cout << "close " << host_ << '\\n'; }
    Conn(const Conn&) = delete;
    Conn& operator=(const Conn&) = delete;
    void send() const { std::cout << "send\\n"; }
private:
    std::string host_;
};

int main() {
    Conn a("a");
    { Conn b("b"); b.send(); }
    std::cout << "end\\n";
}`, `open a
open b
send
close b
end
close a`]]],
      ["Smart pointer", "Smart pointers",
        "Tránh `new` và `delete` trực tiếp. `unique_ptr` có đúng một chủ, tự giải phóng. `shared_ptr` đếm số chủ, chỉ dùng khi thật sự cần chia sẻ. Con trỏ thô vẫn dùng được với nghĩa mượn tạm.",
        "Avoid raw `new` and `delete`. `unique_ptr` has exactly one owner and frees itself. `shared_ptr` counts owners; use it only when sharing is really needed. Raw pointers are still fine for borrowing.",
        [[`#include <iostream>
#include <memory>

struct Node {
    int value;
    std::unique_ptr<Node> next;
};

int main() {
    auto head = std::make_unique<Node>(1, std::make_unique<Node>(2, nullptr));
    std::cout << head->next->value << '\\n';

    auto moved = std::move(head);
    std::cout << (head == nullptr) << ' ' << moved->value << '\\n';

    auto shared = std::make_shared<int>(5);
    auto other = shared;
    std::cout << shared.use_count() << '\\n';
}`, `2
1 1
2`]]],
      ["Move", "Move semantics",
        "`std::move` cho phép lấy luôn ruột của object thay vì chép, rất nhanh với vector hay chuỗi lớn. Object đã bị move vẫn hợp lệ nhưng không nên đọc giá trị của nó nữa. Trả về biến cục bộ thì compiler tự tối ưu, đừng `std::move`.",
        "`std::move` allows an object's contents to be taken instead of copied, which is fast for large vectors and strings. A moved-from object stays valid but don't read its value. When returning a local variable the compiler optimises it for you; don't use `std::move`.",
        [[`#include <iostream>
#include <string>
#include <utility>
#include <vector>

struct Tracker {
    Tracker() = default;
    Tracker(const Tracker&) { std::cout << "copy "; }
    Tracker(Tracker&&) noexcept { std::cout << "move "; }
};

int main() {
    Tracker t;
    Tracker a = t;
    Tracker b = std::move(t);

    std::vector<std::string> list;
    std::string big(1000, 'x');
    list.push_back(std::move(big));
    std::cout << list[0].size() << '\\n';
}`, `copy move 1000`]]],
      ["Kế thừa và virtual", "Inheritance and virtual",
        "Phương thức `virtual` được chọn theo kiểu thật lúc chạy. Class cha phải có destructor `virtual`. Luôn ghi `override` để compiler bắt lỗi sai tên. Lưu object con qua con trỏ hoặc tham chiếu, chép vào biến kiểu cha sẽ bị cắt mất phần con.",
        "`virtual` methods are chosen by the real type at runtime. A base class needs a `virtual` destructor. Always write `override` so the compiler catches misspellings. Hold derived objects through pointers or references; copying into a base variable slices off the derived part.",
        [[`#include <iostream>
#include <memory>
#include <vector>

struct Shape {
    virtual ~Shape() = default;
    virtual double area() const = 0;
};
struct Square : Shape {
    double side;
    explicit Square(double s) : side(s) {}
    double area() const override { return side * side; }
};
struct Circle : Shape {
    double r;
    explicit Circle(double r) : r(r) {}
    double area() const override { return 3.14 * r * r; }
};

int main() {
    std::vector<std::unique_ptr<Shape>> shapes;
    shapes.push_back(std::make_unique<Square>(2));
    shapes.push_back(std::make_unique<Circle>(1));
    for (const auto& s : shapes) std::cout << s->area() << ' ';
}`, `4 3.14`]]],
      ["Template và concept", "Templates and concepts",
        "Compiler sinh ra một bản code riêng cho từng kiểu, nên không tốn chi phí lúc chạy. Concept (C++20) ghi rõ kiểu cần có gì và cho thông báo lỗi dễ hiểu hơn. Template thường phải nằm trong header.",
        "The compiler generates separate code for each type, so there is no runtime cost. Concepts (C++20) state what a type needs and give clearer errors. Templates usually have to live in headers.",
        [[`#include <concepts>
#include <iostream>
#include <string>

template <typename T>
concept Addable = requires(T a, T b) { { a + b } -> std::convertible_to<T>; };

template <Addable T>
T sum(T a, T b) { return a + b; }

template <typename T, int N>
struct Buffer {
    T data[N]{};
    constexpr int size() const { return N; }
};

int main() {
    std::cout << sum(1, 2) << ' ' << sum(std::string("a"), std::string("b")) << ' ' << Buffer<int, 8>{}.size() << '\\n';
}`, `3 ab 8`]]]
    ]],
    ["Hướng đối tượng sâu hơn", "More object-oriented C++", [
      ["Nạp chồng toán tử","Operator overloading","Dạy cho `+`, `==`, `<<` hiểu kiểu của bạn, nên viết `a + b` thay vì `add(a, b)`. Từ C++20, một dòng `<=>` với `default` sinh ra đủ mọi phép so sánh. Chỉ nên dùng khi ý nghĩa của dấu thật rõ ràng.","Teach `+`, `==` and `<<` about your own type, so you write `a + b` instead of `add(a, b)`. Since C++20, one defaulted `<=>` line creates every comparison. Do it only when the meaning of the symbol is obvious.",[["#include <compare>\n#include <iostream>\n\nstruct Money {\n    long yen = 0;\n\n    Money& operator+=(Money other) { yen += other.yen; return *this; }\n    friend Money operator+(Money a, Money b) { return a += b; }\n    friend std::ostream& operator<<(std::ostream& out, Money m) {\n        return out << m.yen << \" yen\";\n    }\n    auto operator<=>(const Money&) const = default;\n};\n\nint main() {\n    Money ticket{210}, coffee{450};\n    std::cout << ticket + coffee << '\\n';\n    std::cout << std::boolalpha << (ticket < coffee) << ' ' << (ticket == Money{210}) << '\\n';\n}","660 yen\ntrue true"]]],
      ["static và friend","static and friend","Thành viên `static` thuộc về cả class chứ không thuộc từng object, hợp để đếm hoặc giữ thứ dùng chung. `friend` cho một hàm bên ngoài đọc phần `private`. Dùng ít thôi, vì mỗi `friend` là một chỗ phải sửa theo khi class đổi.","A `static` member belongs to the class, not to each object, good for counters or shared things. `friend` lets an outside function read the `private` part. Use it sparingly: every friend is one more place to fix when the class changes.",[["#include <iostream>\n#include <string>\n#include <utility>\n\nclass Train {\npublic:\n    explicit Train(std::string name) : name_(std::move(name)), id_(++made_) {}\n    static int made() { return made_; }\n    friend void inspect(const Train& t);\n\nprivate:\n    std::string name_;\n    int id_;\n    static inline int made_ = 0;\n};\n\nvoid inspect(const Train& t) { std::cout << t.id_ << \": \" << t.name_ << '\\n'; }\n\nint main() {\n    Train a(\"Hikari\"), b(\"Nozomi\");\n    inspect(b);\n    std::cout << Train::made() << \" trains\\n\";\n}","2: Nozomi\n2 trains"]]],
      ["Rule of zero và rule of five","The rule of zero and the rule of five","Class chỉ chứa `string`, `vector`, smart pointer thì không cần viết gì thêm: chép, chuyển, hủy đều tự đúng. Đó là rule of zero. Nếu phải tự viết hàm hủy vì giữ tài nguyên thô, hãy viết hoặc cấm cả năm hàm: hủy, chép, gán chép, chuyển, gán chuyển.","A class made only of `string`, `vector` and smart pointers needs nothing extra: copying, moving and destroying just work. That is the rule of zero. If you must write a destructor because you hold a raw resource, then write or forbid all five: destructor, copy, copy assignment, move, move assignment.",[["#include <cstdio>\n#include <iostream>\n#include <string>\n#include <utility>\n#include <vector>\n\nstruct Playlist {                        // rule of zero\n    std::string name;\n    std::vector<std::string> songs;\n};\n\nclass File {                             // rule of five\npublic:\n    explicit File(std::FILE* f) : f_(f) {}\n    ~File() { if (f_) std::fclose(f_); }\n    File(const File&) = delete;\n    File& operator=(const File&) = delete;\n    File(File&& other) noexcept : f_(std::exchange(other.f_, nullptr)) {}\n    File& operator=(File&& other) noexcept { std::swap(f_, other.f_); return *this; }\n    bool open() const { return f_ != nullptr; }\n\nprivate:\n    std::FILE* f_;\n};\n\nint main() {\n    Playlist a{\"night\", {\"one\", \"two\"}}, b = a;\n    b.songs.push_back(\"three\");\n    std::cout << a.songs.size() << ' ' << b.songs.size() << '\\n';\n\n    File x(std::tmpfile()), y = std::move(x);\n    std::cout << x.open() << ' ' << y.open() << '\\n';\n}","2 3\n0 1"]]],
      ["Exception và noexcept","Exceptions and noexcept","Ném lỗi bằng `throw`, bắt bằng `catch` theo tham chiếu `const`. Khi lỗi bay qua, mọi biến cục bộ vẫn được hủy đúng, nên RAII và exception đi cùng nhau. `noexcept` hứa hàm không ném lỗi; ném trong đó thì chương trình dừng ngay.","Raise an error with `throw` and catch it by `const` reference. As it passes, local variables are still destroyed properly, which is why RAII and exceptions go together. `noexcept` promises a function never throws; throwing there ends the program.",[["#include <iostream>\n#include <stdexcept>\n#include <string>\n\nstruct Gate {\n    ~Gate() { std::cout << \"gate closed\\n\"; }\n};\n\nint parse_age(const std::string& text) {\n    Gate gate;\n    int age = std::stoi(text);           // may throw std::invalid_argument\n    if (age < 0) throw std::out_of_range(\"age is negative\");\n    return age;\n}\n\nint main() {\n    for (std::string text : {\"20\", \"-5\", \"abc\"}) {\n        try {\n            std::cout << parse_age(text) << '\\n';\n        } catch (const std::out_of_range& e) {\n            std::cout << \"range: \" << e.what() << '\\n';\n        } catch (const std::exception&) {\n            std::cout << \"not a number\\n\";\n        }\n    }\n}","gate closed\n20\ngate closed\nrange: age is negative\ngate closed\nnot a number"]]]
    ]],
    ["C++ hiện đại", "Modern C++", [
      ["Structured binding","Structured binding","Tách `pair`, `tuple`, `struct` thành nhiều biến chỉ trong một dòng. Tiện nhất khi duyệt `map` và khi hàm trả về nhiều giá trị. Viết `auto&` nếu muốn sửa thẳng vào dữ liệu gốc.","Unpack a `pair`, `tuple` or `struct` into several variables on one line. Handy for looping over a `map` or when a function returns several values. Write `auto&` to change the original data.",[["#include <algorithm>\n#include <iostream>\n#include <map>\n#include <string>\n#include <vector>\n\nstruct Range { int low, high; };\n\nRange range_of(const std::vector<int>& v) {\n    auto [low, high] = std::minmax_element(v.begin(), v.end());\n    return {*low, *high};\n}\n\nint main() {\n    auto [low, high] = range_of({4, 9, 2});\n    std::cout << low << \"..\" << high << '\\n';\n\n    std::map<std::string, int> stock{{\"pen\", 3}, {\"book\", 7}};\n    for (auto& [name, count] : stock) count *= 2;\n    for (const auto& [name, count] : stock) std::cout << name << '=' << count << ' ';\n    if (auto [it, added] = stock.insert({\"pen\", 1}); !added) std::cout << \"pen exists\\n\";\n}","2..9\nbook=14 pen=6 pen exists"]]],
      ["constexpr: tính lúc biên dịch","constexpr: computing at compile time","Hàm `constexpr` có thể chạy ngay khi biên dịch, kết quả nằm sẵn trong file chạy nên lúc chạy không tốn gì. `static_assert` kiểm tra điều kiện lúc biên dịch: sai là không ra được file chạy.","A `constexpr` function can run during compilation, so its result is already inside the program and costs nothing at run time. `static_assert` checks a condition while compiling: if it is false, there is no program.",[["#include <array>\n#include <iostream>\n\nconstexpr std::array<int, 10> make_squares() {\n    std::array<int, 10> a{};\n    for (int i = 0; i < 10; i++) a[i] = i * i;\n    return a;\n}\n\nconstexpr auto squares = make_squares();\nstatic_assert(squares[9] == 81);\n\nint main() {\n    std::cout << squares[7] << '\\n';\n}","49"]]],
      ["Nối các bước với views","Chaining steps with views","`std::views` xử lý dữ liệu theo từng bước nối bằng dấu `|`, đọc từ trái sang phải. Không bước nào tạo mảng trung gian: mỗi phần tử chỉ được tính khi vòng lặp cần tới, nên duyệt được cả dãy vô hạn.","`std::views` processes data in steps joined by `|`, read left to right. No step builds a temporary array: each item is computed only when the loop asks, so even an endless sequence works.",[["#include <iostream>\n#include <ranges>\n\nint main() {\n    namespace v = std::views;\n    auto even = [](int x) { return x % 2 == 0; };\n    auto square = [](int x) { return x * x; };\n\n    for (int x : v::iota(1) | v::filter(even) | v::transform(square) | v::take(5))\n        std::cout << x << ' ';\n    std::cout << '\\n';\n}","4 16 36 64 100"]]],
      ["std::format","std::format","Định dạng chuỗi gọn như f-string của Python mà vẫn kiểm tra kiểu lúc biên dịch: sai kiểu là báo lỗi ngay, khác với `printf`. Có từ C++20. C++23 thêm `std::println` để in thẳng.","Text formatting as neat as Python's f-strings, yet checked at compile time: a wrong type is an error at once, unlike `printf`. Available since C++20. C++23 adds `std::println` to print directly.",[["#include <format>\n#include <iostream>\n\nint main() {\n    std::cout << std::format(\"{} left at {:02}:{:02}\\n\", \"Nozomi\", 9, 5);\n    std::cout << std::format(\"[{:>8}] [{:<8}] [{:^8}]\\n\", \"right\", \"left\", \"mid\");\n    std::cout << std::format(\"{:.2f} {:#x} {:b} {:>+6}\\n\", 3.14159, 255, 10, 42);\n}","Nozomi left at 09:05\n[   right] [left    ] [  mid   ]\n3.14 0xff 1010    +42"]]],
      ["std::expected: lỗi là một giá trị","std::expected: errors as values","Hàm trả về hoặc kết quả, hoặc lỗi, và người gọi nhìn kiểu là biết hàm có thể hỏng. Hợp với lỗi thường gặp như nhập sai; để exception cho chuyện hiếm. Có từ C++23, ý tưởng giống `Result` của Rust.","A function returns either a result or an error, and the type tells callers it can fail. It suits everyday failures such as bad input; keep exceptions for rare ones. Available since C++23, similar to Rust's `Result`.",[["#include <expected>\n#include <iostream>\n#include <string>\n\nstd::expected<double, std::string> divide(double a, double b) {\n    if (b == 0) return std::unexpected(\"division by zero\");\n    return a / b;\n}\n\nint main() {\n    std::cout << divide(9, 2).value_or(0) << '\\n';\n\n    if (auto r = divide(1, 0); !r) std::cout << \"error: \" << r.error() << '\\n';\n\n    auto twice = divide(10, 4).transform([](double x) { return x * 2; });\n    std::cout << *twice << '\\n';\n}","4.5\nerror: division by zero\n5"]]],
      ["Hàm nhận bao nhiêu tham số cũng được","Functions with any number of arguments","Khác `va_list` của C, template biến thiên biết rõ kiểu của từng tham số, sai là không biên dịch được. `(... + args)` là fold expression: đặt phép tính vào giữa mọi tham số.","Unlike C's `va_list`, a variadic template knows the type of every argument, and mistakes don't compile. `(... + args)` is a fold expression: it places the operator between all the arguments.",[["#include <iostream>\n\ntemplate <typename... T>\nauto sum(T... args) { return (args + ...); }\n\ntemplate <typename... T>\nvoid print(const T&... args) {\n    ((std::cout << args << ' '), ...);\n    std::cout << \"(\" << sizeof...(args) << \")\\n\";\n}\n\nint main() {\n    std::cout << sum(1, 2, 3.5) << '\\n';\n    print(\"line\", 'C', 14, 2.5);\n}","6.5\nline C 14 2.5 (4)"]]]
    ]],
    ["Giải thuật với STL", "Algorithms with the STL", [
      ["Sắp xếp theo nhiều tiêu chí","Sorting by several rules","Hàm so sánh trả lời đúng một câu: `a` có đứng trước `b` không. So nhiều tiêu chí thì gói vào `std::tie`. Đừng dùng `<=`: hai phần tử bằng nhau phải trả về `false`, nếu không `sort` có thể hỏng bộ nhớ.","A comparison function answers one question: does `a` come before `b`? For several rules, wrap them in `std::tie`. Never use `<=`: equal items must give `false`, or `sort` may corrupt memory.",[["#include <algorithm>\n#include <iostream>\n#include <string>\n#include <tuple>\n#include <vector>\n\nstruct Student { std::string name; int score; };\n\nint main() {\n    std::vector<Student> list{{\"Chi\", 8}, {\"An\", 9}, {\"Binh\", 8}};\n\n    // highest score first, then by name\n    std::sort(list.begin(), list.end(), [](const Student& a, const Student& b) {\n        return std::tie(b.score, a.name) < std::tie(a.score, b.name);\n    });\n    for (const auto& s : list) std::cout << s.name << ' ' << s.score << '\\n';\n\n    std::ranges::sort(list, {}, &Student::name);\n    std::cout << list.front().name << '\\n';\n}","An 9\nBinh 8\nChi 8\nAn"]]],
      ["lower_bound và upper_bound","lower_bound and upper_bound","Tìm nhị phân có sẵn, dùng trên dữ liệu đã sắp xếp. `lower_bound` là chỗ đầu tiên không nhỏ hơn `x`, `upper_bound` là chỗ đầu tiên lớn hơn `x`, hiệu của chúng là số lần xuất hiện. Với `set` và `map`, hãy gọi hàm của chính chúng, vì bản chung chạy rất chậm trên đó.","Built-in binary search for sorted data. `lower_bound` is the first place not less than `x`, `upper_bound` the first greater than `x`, and their difference is the count. For `set` and `map`, call their own member functions, because the general ones are very slow there.",[["#include <algorithm>\n#include <iostream>\n#include <set>\n#include <vector>\n\nint main() {\n    std::vector<int> v{1, 3, 3, 3, 7, 9};\n    auto low = std::lower_bound(v.begin(), v.end(), 3);\n    auto high = std::upper_bound(v.begin(), v.end(), 3);\n    std::cout << low - v.begin() << ' ' << high - low << '\\n';\n\n    std::set<int> trains{600, 720, 845};\n    if (auto next = trains.lower_bound(700); next != trains.end())\n        std::cout << \"next train \" << *next << '\\n';\n}","1 3\nnext train 720"]]],
      ["Đường đi ít ga nhất: BFS","Fewest stops: BFS","Đồ thị lưu bằng danh sách kề: mỗi ga giữ các ga nối với nó. BFS dùng `queue` để đi lan ra từng lớp, nên lần đầu chạm tới một ga luôn là đường ít chặng nhất.","Store a graph as adjacency lists: each station keeps the ones it connects to. BFS uses a `queue` to spread out layer by layer, so the first time it reaches a station is always with the fewest stops.",[["#include <iostream>\n#include <queue>\n#include <vector>\n\nint main() {\n    std::vector<std::vector<int>> next(6);\n    auto connect = [&](int a, int b) { next[a].push_back(b); next[b].push_back(a); };\n    connect(0, 1); connect(1, 2); connect(2, 3); connect(0, 4); connect(4, 3);\n\n    std::vector<int> stops(6, -1);       // -1: not reached\n    std::queue<int> q;\n    stops[0] = 0;\n    q.push(0);\n    while (!q.empty()) {\n        int at = q.front();\n        q.pop();\n        for (int to : next[at])\n            if (stops[to] == -1) { stops[to] = stops[at] + 1; q.push(to); }\n    }\n    for (int s : stops) std::cout << s << ' ';\n    std::cout << '\\n';\n}","0 1 2 2 1 -1"]]],
      ["Đường đi nhanh nhất: Dijkstra","Fastest route: Dijkstra","Khi mỗi chặng mất thời gian khác nhau thì BFS không đủ. Dijkstra luôn xử lý ga gần nhất chưa xét, lấy ra bằng `priority_queue`. Không dùng được khi có chặng mang giá trị âm.","When each hop takes a different time, BFS is not enough. Dijkstra always handles the nearest unprocessed station, taken from a `priority_queue`. It does not work with negative costs.",[["#include <functional>\n#include <iostream>\n#include <limits>\n#include <queue>\n#include <utility>\n#include <vector>\n\nint main() {\n    struct Edge { int to, minutes; };\n    std::vector<std::vector<Edge>> map{{{1, 7}, {2, 3}}, {{3, 2}}, {{1, 1}, {3, 8}}, {}};\n\n    const int far = std::numeric_limits<int>::max();\n    std::vector<int> best(map.size(), far);\n    using Item = std::pair<int, int>;    // minutes, station\n    std::priority_queue<Item, std::vector<Item>, std::greater<>> q;\n    best[0] = 0;\n    q.push({0, 0});\n    while (!q.empty()) {\n        auto [time, at] = q.top();\n        q.pop();\n        if (time > best[at]) continue;   // an old, slower entry\n        for (auto [to, minutes] : map[at])\n            if (time + minutes < best[to]) {\n                best[to] = time + minutes;\n                q.push({best[to], to});\n            }\n    }\n    std::cout << best[3] << \" minutes\\n\";\n}","6 minutes"]]],
      ["Hoán vị và bitset","Permutations and bitset","`next_permutation` đổi dãy sang hoán vị kế tiếp, bắt đầu từ dãy đã sắp xếp thì duyệt được hết. `bitset` giữ hàng nghìn cờ bật tắt, mỗi cờ một bit, và có sẵn các phép `&`, `|`, `count`.","`next_permutation` moves to the next ordering; start from sorted data to visit them all. `bitset` stores thousands of on/off flags at one bit each, with `&`, `|` and `count` built in.",[["#include <algorithm>\n#include <bitset>\n#include <iostream>\n#include <string>\n\nint main() {\n    std::string s = \"abc\";\n    do std::cout << s << ' ';\n    while (std::next_permutation(s.begin(), s.end()));\n    std::cout << '\\n';\n\n    std::bitset<8> mon(\"10110010\"), tue(\"11100001\");\n    std::cout << (mon & tue) << ' ' << (mon | tue).count() << '\\n';\n}","abc acb bac bca cab cba\n10100000 6"]]]
    ]],
    ["Đa luồng và dự án", "Threads and projects", [
      ["Thread và mutex", "Threads and mutexes",
        "`std::jthread` tự chờ thread xong khi hủy. Hai thread cùng ghi một biến không khóa là hành vi không xác định. Khóa bằng `scoped_lock` để tự mở, hoặc dùng `std::atomic` cho biến đơn.",
        "`std::jthread` waits for its thread when destroyed. Two threads writing one variable without a lock is undefined behaviour. Lock with `scoped_lock` so it releases itself, or use `std::atomic` for single variables.",
        [[`#include <atomic>
#include <future>
#include <iostream>
#include <mutex>
#include <thread>
#include <vector>

int main() {
    std::mutex m;
    int total = 0;
    std::atomic<int> hits = 0;
    {
        std::vector<std::jthread> pool;
        for (int i = 0; i < 4; i++)
            pool.emplace_back([&] {
                for (int k = 0; k < 1000; k++) { hits++; std::scoped_lock lock(m); total++; }
            });
    }
    auto f = std::async([] { return 42; });
    std::cout << total << ' ' << hits << ' ' << f.get() << '\\n';
}`, `4000 4000 42`]]],
      ["CMake và thư viện", "CMake and libraries",
        "CMake là chuẩn chung để build. vcpkg hoặc Conan quản lý thư viện. Bật AddressSanitizer khi phát triển và dùng clang-tidy để bắt lỗi thường gặp.",
        "CMake is the common build standard. vcpkg or Conan manage libraries. Enable AddressSanitizer in development and use clang-tidy to catch common mistakes.",
        [[`cmake_minimum_required(VERSION 3.25)
project(app LANGUAGES CXX)
set(CMAKE_CXX_STANDARD 23)

find_package(fmt CONFIG REQUIRED)
add_executable(app src/main.cpp)
target_link_libraries(app PRIVATE fmt::fmt)

enable_testing()
add_subdirectory(tests)`, ""]]]
    ]],
    ["Lỗi hay gặp", "Common mistakes", [
      ["Tham chiếu tới thứ đã mất","References to things that are gone","`string_view` và tham chiếu không giữ dữ liệu, chỉ trỏ tới. Trả về chúng cho một biến cục bộ là trỏ vào vùng nhớ đã hủy, có khi vẫn in đúng nên rất khó tìm. Trả về bản thân `string`: C++ tự chuyển đi, không tốn chép.","`string_view` and references don't keep data, they only point to it. Returning one to a local variable points at destroyed memory, and it may still print correctly, so it is hard to find. Return the `string` itself: C++ moves it out without copying.",[["#include <iostream>\n#include <string>\n#include <string_view>\n\n// std::string_view bad() { std::string s = \"gone\"; return s; }\n\nstd::string good() { std::string s = \"safe\"; return s; }\n\nstd::string_view first_word(std::string_view text) {   // fine: the caller owns it\n    return text.substr(0, text.find(' '));\n}\n\nint main() {\n    std::string line = \"last train home\";\n    std::cout << good() << ' ' << first_word(line) << '\\n';\n}","safe last"]]],
      ["Sửa vector khi đang duyệt","Changing a vector while looping","`push_back` có thể dời cả mảng sang chỗ khác, làm mọi iterator, con trỏ, tham chiếu cũ thành vô hiệu. `erase` làm vòng lặp bỏ sót phần tử. Muốn xóa theo điều kiện, hãy dùng `std::erase_if`.","`push_back` may move the whole array, which makes every old iterator, pointer and reference invalid. `erase` makes the loop skip items. To remove by condition, use `std::erase_if`.",[["#include <iostream>\n#include <vector>\n\nint main() {\n    std::vector<int> v{1, 2, 4, 5, 6};\n\n    // for (int x : v) if (x % 2 == 0) v.push_back(x);   // undefined behaviour\n    std::erase_if(v, [](int x) { return x % 2 == 0; });\n    for (int x : v) std::cout << x << ' ';\n    std::cout << '\\n';\n}","1 5"]]],
      ["size() - 1 khi vector rỗng","size() - 1 on an empty vector","`size()` là số không dấu, nên `0 - 1` không ra `-1` mà ra một số khổng lồ, và vòng lặp chạy ra ngoài mảng. Hãy viết `i + 1 < v.size()`, hoặc dùng `std::ssize` để có số có dấu.","`size()` is unsigned, so `0 - 1` is not `-1` but a huge number, and the loop runs outside the array. Write `i + 1 < v.size()`, or use `std::ssize` for a signed size.",[["#include <iostream>\n#include <vector>\n\nint main() {\n    std::vector<int> empty;\n    std::cout << empty.size() - 1 << '\\n';\n    std::cout << std::ssize(empty) - 1 << '\\n';\n\n    for (std::size_t i = 0; i + 1 < empty.size(); i++) std::cout << \"never\\n\";\n}","18446744073709551615\n-1"]]],
      ["Mất phần của class con","Losing the derived part","Truyền object class con vào tham số kiểu class cha theo giá trị thì chỉ phần cha được chép, gọi là slicing. Hàm `virtual` lúc đó chạy bản của cha. Hãy truyền bằng tham chiếu, và giữ nhiều loại chung một chỗ bằng `unique_ptr`.","Pass a derived object to a base parameter by value and only the base part is copied, called slicing. A `virtual` function then runs the base version. Pass by reference, and keep mixed types together with `unique_ptr`.",[["#include <iostream>\n\nstruct Train {\n    virtual ~Train() = default;\n    virtual int speed() const { return 100; }\n};\nstruct Shinkansen : Train {\n    int speed() const override { return 320; }\n};\n\nint by_value(Train t) { return t.speed(); }\nint by_reference(const Train& t) { return t.speed(); }\n\nint main() {\n    Shinkansen s;\n    std::cout << by_value(s) << ' ' << by_reference(s) << '\\n';\n}","100 320"]]]
    ]]
];
