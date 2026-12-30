LESSONS["rust"] = [
    ["Cú pháp và kiểu dữ liệu", "Syntax and types", [
      ["Chương trình đầu tiên", "A first program",
        "`cargo` lo mọi việc: tạo dự án, tải thư viện, build, test. `println!` có dấu chấm than vì là macro, sinh code lúc biên dịch. Bản debug build nhanh nhưng chạy chậm, đo tốc độ phải dùng `--release`.",
        "`cargo` handles everything: creating projects, fetching libraries, building and testing. `println!` has an exclamation mark because it is a macro that generates code at compile time. Debug builds compile fast but run slowly; measure speed with `--release`.",
        [[`fn main() {
    let name = "Rust";
    println!("Hello {name}");
}`, `Hello Rust`],
        [`cargo new app && cd app
cargo run
cargo build --release`, "", "sh"]]],
      ["Biến và kiểu", "Variables and types",
        "Biến mặc định không sửa được, thêm `mut` để sửa. Khai báo lại cùng tên (shadowing) được phép và có thể đổi kiểu. Số ghi rõ kích thước: `i32`, `u8`, `f64`, `usize`. Tràn số gây panic ở bản debug.",
        "Variables are immutable unless marked `mut`. Redeclaring a name (shadowing) is allowed and may change its type. Numbers state their size: `i32`, `u8`, `f64`, `usize`. Overflow panics in debug builds.",
        [[`const MAX: u32 = 100;

fn main() {
    let mut count = 1;
    count += 1;
    let text = "42";
    let text: i32 = text.parse().unwrap();

    println!("{count} {} {} {}", text + 1, 7 / 2, 7.0 / 2.0);
    println!("{} {:?} {}", 3.99_f64 as i32, 250_u8.checked_add(10), MAX);

    let (x, y) = (1, 'a');
    println!("{x} {y}");
}`, `2 43 3 3.5
3 None 100
1 a`]]],
      ["String và &str", "String and &str",
        "`String` sở hữu dữ liệu trên heap và sửa được. `&str` là tham chiếu tới một đoạn chuỗi. Tham số hàm nên nhận `&str` để dùng được cả hai. Chuỗi là UTF-8 nên không lấy `s[0]` được, hãy dùng `chars()`.",
        "`String` owns heap data and can change. `&str` is a reference to a piece of text. Functions should take `&str` so both work. Strings are UTF-8, so `s[0]` isn't allowed; use `chars()`.",
        [[`fn shout(s: &str) -> String {
    s.to_uppercase() + "!"
}

fn main() {
    let mut s = String::from("Hà");
    s.push_str(" Nội");
    println!("{} {} {}", s.len(), s.chars().count(), shout(&s));
    println!("{:?} {:?}", s.chars().next(), s.split(' ').collect::<Vec<_>>());
    println!("{:>6}|{:.2}|{:03}", "ab", 3.14159, 7);
}`, `9 6 HÀ NỘI!
Some('H') ["Hà", "Nội"]
    ab|3.14|007`]]]
    ]],
    ["Điều kiện và vòng lặp", "Conditions and loops", [
      ["if và match", "if and match",
        "`if` là biểu thức nên trả về giá trị. `match` phải xử lý đủ mọi trường hợp, thiếu là lỗi biên dịch. Mẫu có thể là khoảng, nhiều giá trị, hoặc kèm điều kiện.",
        "`if` is an expression and returns a value. `match` must cover every case or it won't compile. Patterns can be ranges, alternatives or carry a condition.",
        [[`fn main() {
    let score = 72;
    let grade = match score {
        80.. => "A",
        65..80 => "B",
        n if n < 0 => "invalid",
        _ => "C",
    };
    let result = if score >= 50 { "pass" } else { "fail" };
    println!("{grade} {result}");

    let point = (0, 5);
    match point {
        (0, 0) => println!("origin"),
        (0, y) | (y, 0) => println!("on axis {y}"),
        _ => println!("elsewhere"),
    }
}`, `B pass
on axis 5`]]],
      ["Vòng lặp", "Loops",
        "`for` duyệt mọi iterator. `loop` lặp vô hạn và trả được giá trị qua `break`. `1..5` không gồm 5, `1..=5` có gồm.",
        "`for` walks any iterator. `loop` runs forever and can return a value through `break`. `1..5` excludes 5 and `1..=5` includes it.",
        [[`fn main() {
    for i in 1..=3 {
        print!("{i} ");
    }
    for (i, name) in ["a", "b"].iter().enumerate() {
        print!("{i}{name} ");
    }
    let (mut n, mut steps) = (27, 0);
    while n != 1 {
        n = if n % 2 == 0 { n / 2 } else { 3 * n + 1 };
        steps += 1;
    }
    let mut x = 1;
    let power = loop {
        x *= 2;
        if x > 100 { break x; }
    };
    println!("{steps} {power}");
}`, `1 2 3 0a 1b 111 128`]]]
    ]],
    ["Ownership", "Ownership", [
      ["Sở hữu và move", "Ownership and moves",
        "Mỗi giá trị có đúng một chủ, chủ hết phạm vi thì giá trị được giải phóng. Gán `String` hay truyền vào hàm là chuyển quyền sở hữu, biến cũ không dùng được nữa. Kiểu nhỏ như số cài `Copy` nên được chép.",
        "Every value has exactly one owner and is freed when the owner goes out of scope. Assigning a `String` or passing it to a function moves ownership, and the old variable can't be used. Small types such as numbers implement `Copy` and are copied.",
        [[`fn consume(s: String) -> usize { s.len() }

fn main() {
    let a = String::from("hi");
    let b = a.clone();      // explicit deep copy
    println!("{} {b}", consume(a));

    let x = 5;
    let y = x;              // i32 is Copy
    println!("{x} {y}");
}`, `2 hi
5 5`],
        [`fn main() {
    let a = String::from("hi");
    let b = a;
    println!("{a} {b}");
}`, `error[E0382]: borrow of moved value: \`a\`
 --> src/main.rs:4:16
  |
2 |     let a = String::from("hi");
  |         - move occurs because \`a\` has type \`String\`, which does not implement the \`Copy\` trait
3 |     let b = a;
  |             - value moved here
4 |     println!("{a} {b}");
  |                ^ value borrowed here after move
  |
help: consider cloning the value if the performance cost is acceptable
  |
3 |     let b = a.clone();
  |              ++++++++`, "err"]]],
      ["Mượn", "Borrowing",
        "`&T` là mượn để đọc, `&mut T` là mượn để sửa. Tại một thời điểm chỉ được có nhiều `&T` hoặc đúng một `&mut T`. Luật này loại bỏ data race và con trỏ treo ngay lúc biên dịch.",
        "`&T` borrows for reading and `&mut T` for writing. At any moment you may have many `&T` or exactly one `&mut T`. This rule removes data races and dangling pointers at compile time.",
        [[`fn total(list: &[i32]) -> i32 { list.iter().sum() }
fn add(list: &mut Vec<i32>, n: i32) { list.push(n); }

fn main() {
    let mut nums = vec![1, 2];
    add(&mut nums, 3);
    println!("{} {nums:?} {:?}", total(&nums), &nums[1..]);
}`, `6 [1, 2, 3] [2, 3]`],
        [`fn main() {
    let mut nums = vec![1, 2];
    let first = &nums[0];
    nums.push(3);
    println!("{first}");
}`, `error[E0502]: cannot borrow \`nums\` as mutable because it is also borrowed as immutable
 --> src/main.rs:4:5
  |
3 |     let first = &nums[0];
  |                  ---- immutable borrow occurs here
4 |     nums.push(3);
  |     ^^^^^^^^^^^^ mutable borrow occurs here
5 |     println!("{first}");
  |                ----- immutable borrow later used here`, "err"]]],
      ["Lifetime", "Lifetimes",
        "Lifetime `'a` nói tham chiếu trả về sống theo tham số nào. Nó không kéo dài đời dữ liệu, chỉ mô tả để compiler kiểm tra. Đa số trường hợp compiler tự suy ra; struct giữ tham chiếu thì phải ghi.",
        "A lifetime `'a` says which argument a returned reference depends on. It extends nothing; it only describes things so the compiler can check. Usually it is inferred, but structs holding references must state it.",
        [[`fn longest<'a>(a: &'a str, b: &'a str) -> &'a str {
    if a.len() >= b.len() { a } else { b }
}

struct Parser<'a> { text: &'a str }

impl<'a> Parser<'a> {
    fn first_word(&self) -> &'a str {
        self.text.split(' ').next().unwrap_or("")
    }
}

fn main() {
    println!("{}", longest("tokyo", "osaka!"));
    println!("{}", Parser { text: "hello world" }.first_word());
}`, `osaka!
hello`]]],
      ["Box, Rc, RefCell","Box, Rc, RefCell","`Box` đặt dữ liệu lên heap, cần cho kiểu tự chứa chính nó như cây. `Rc` cho nhiều nơi cùng sở hữu trong một luồng. `RefCell` chuyển việc kiểm tra mượn sang lúc chạy: mượn sai là chương trình dừng, nên chỉ dùng khi thật cần.","`Box` puts data on the heap, needed for types that contain themselves, such as trees. `Rc` lets several places own a value within one thread. `RefCell` moves borrow checking to run time: break the rules and the program stops, so use it only when needed.",[["use std::cell::RefCell;\nuse std::rc::Rc;\n\n#[derive(Default)]\nstruct Tree { left: Option<Box<Tree>>, right: Option<Box<Tree>>, value: i32 }\n\nimpl Tree {\n    fn sum(&self) -> i32 {\n        let side = |t: &Option<Box<Tree>>| t.as_ref().map_or(0, |t| t.sum());\n        self.value + side(&self.left) + side(&self.right)\n    }\n}\n\nfn main() {\n    let leaf = |value| Some(Box::new(Tree { value, ..Default::default() }));\n    println!(\"{}\", Tree { value: 1, left: leaf(2), right: leaf(3) }.sum());\n\n    let log = Rc::new(RefCell::new(Vec::new()));\n    let copy = Rc::clone(&log);\n    copy.borrow_mut().push(\"shared\");\n    println!(\"{:?} owners: {}\", log.borrow(), Rc::strong_count(&log));\n}","6\n[\"shared\"] owners: 2"]]]
    ]],
    ["Kiểu dữ liệu và trait", "Data types and traits", [
      ["Struct và impl", "Structs and impl",
        "Phương thức nằm trong khối `impl`. `&self` để đọc, `&mut self` để sửa, `self` để tiêu thụ. Hàm không có `self` gọi bằng `Type::new`. `derive` tự sinh các khả năng thường dùng.",
        "Methods live in an `impl` block. `&self` reads, `&mut self` modifies and `self` consumes. Functions without `self` are called as `Type::new`. `derive` generates common abilities.",
        [[`#[derive(Debug, Clone, PartialEq)]
struct Account { owner: String, balance: u32 }

impl Account {
    fn new(owner: &str) -> Self {
        Self { owner: owner.to_string(), balance: 0 }
    }
    fn deposit(&mut self, amount: u32) -> &mut Self {
        self.balance += amount;
        self
    }
}

fn main() {
    let mut acc = Account::new("An");
    acc.deposit(50).deposit(20);
    let copy = Account { owner: "Binh".into(), ..acc.clone() };
    println!("{acc:?} {} {}", copy.balance, acc == copy);
}`, `Account { owner: "An", balance: 70 } 70 false`]]],
      ["Enum và Option", "Enums and Option",
        "Mỗi nhánh enum mang được dữ liệu riêng. Rust không có null: giá trị có thể thiếu là `Option<T>`, gồm `Some` hoặc `None`, và bạn buộc phải xử lý. `if let` và `let else` dùng khi chỉ quan tâm một nhánh.",
        "Each enum variant can carry its own data. Rust has no null: a possibly missing value is `Option<T>`, either `Some` or `None`, and you must handle it. Use `if let` and `let else` when only one variant matters.",
        [[`enum Shape {
    Circle { r: f64 },
    Rect(f64, f64),
}

fn area(s: &Shape) -> f64 {
    match s {
        Shape::Circle { r } => 3.14 * r * r,
        Shape::Rect(w, h) => w * h,
    }
}

fn first_even(list: &[i32]) -> Option<&i32> { list.iter().find(|n| *n % 2 == 0) }

fn main() {
    println!("{} {}", area(&Shape::Circle { r: 1.0 }), area(&Shape::Rect(2.0, 3.0)));
    if let Some(n) = first_even(&[1, 4, 6]) { println!("{n}"); }
    println!("{:?} {}", first_even(&[1]), first_even(&[1]).copied().unwrap_or(0));
}`, `3.14 6
4
None 0`]]],
      ["Trait và generic", "Traits and generics",
        "Trait giống interface và cài được cho cả kiểu có sẵn. Generic kèm ràng buộc được sinh code riêng cho từng kiểu, không tốn chi phí. `dyn Trait` chọn phương thức lúc chạy, dùng khi cần danh sách nhiều kiểu.",
        "A trait is like an interface and can be implemented even for existing types. Bounded generics generate code per type at no cost. `dyn Trait` picks the method at runtime, for lists of mixed types.",
        [[`trait Describe {
    fn name(&self) -> String;
    fn intro(&self) -> String { format!("I am {}", self.name()) }
}
struct Dog;
impl Describe for Dog { fn name(&self) -> String { "Dog".into() } }
impl Describe for i32 { fn name(&self) -> String { format!("number {self}") } }

fn largest<T: PartialOrd + Copy>(list: &[T]) -> T {
    let mut best = list[0];
    for &x in list { if x > best { best = x; } }
    best
}

fn main() {
    let all: Vec<Box<dyn Describe>> = vec![Box::new(Dog), Box::new(7)];
    for d in &all { println!("{}", d.intro()); }
    println!("{} {}", largest(&[3, 9, 4]), largest(&['a', 'c']));
}`, `I am Dog
I am number 7
9 c`]]],
      ["Pattern matching sâu hơn","More pattern matching","`match` tách được struct, tuple, slice và kèm điều kiện. `let else` lấy giá trị ra hoặc thoát sớm, giúp code không lồng nhiều tầng. `matches!` cho câu trả lời đúng hay sai.","`match` can take apart structs, tuples and slices, with extra conditions. `let else` extracts a value or leaves early, which avoids deep nesting. `matches!` gives a yes or no.",[["enum Event { Key(char), Click { x: i32, y: i32 }, Quit }\n\nfn describe(e: &Event) -> String {\n    match e {\n        Event::Key(c @ 'a'..='z') => format!(\"letter {c}\"),\n        Event::Key(c) => format!(\"other key {c}\"),\n        Event::Click { x, y } if x == y => format!(\"diagonal {x}\"),\n        Event::Click { x, .. } => format!(\"click at x={x}\"),\n        Event::Quit => \"bye\".into(),\n    }\n}\n\nfn first_number(line: &str) -> Option<i32> {\n    let Some(word) = line.split(' ').next() else { return None };\n    word.parse().ok()\n}\n\nfn main() {\n    for e in [Event::Key('q'), Event::Key('7'), Event::Click { x: 3, y: 9 }, Event::Quit] {\n        println!(\"{}\", describe(&e));\n    }\n    if let [first, .., last] = [4, 5, 6].as_slice() { println!(\"{first} {last}\"); }\n    println!(\"{:?} {}\", first_number(\"42 trains\"), matches!(first_number(\"x\"), None));\n}","letter q\nother key 7\nclick at x=3\nbye\n4 6\nSome(42) true"]]],
      ["Trait có sẵn nên biết","Built-in traits worth knowing","`derive` tự viết giúp những trait thường gặp: in ra để xem, chép, so sánh. `From` cho phép đổi kiểu bằng `into`, `Display` quyết định `{}` in ra gì. `Copy` chỉ dành cho kiểu nhỏ, đơn giản.","`derive` writes common traits for you: debug printing, copying, comparing. `From` enables conversion with `into`, and `Display` decides what `{}` prints. `Copy` is only for small, simple types.",[["use std::fmt;\nuse std::ops::Add;\n\n#[derive(Debug, Clone, Copy, PartialEq, PartialOrd, Default)]\nstruct Yen(u32);\n\nimpl From<u32> for Yen {\n    fn from(n: u32) -> Self { Yen(n) }\n}\nimpl fmt::Display for Yen {\n    fn fmt(&self, f: &mut fmt::Formatter) -> fmt::Result { write!(f, \"{} yen\", self.0) }\n}\nimpl Add for Yen {\n    type Output = Yen;\n    fn add(self, other: Yen) -> Yen { Yen(self.0 + other.0) }\n}\n\nfn main() {\n    let ticket: Yen = 210.into();\n    let total = ticket + Yen(450);\n    println!(\"{total} {total:?} {} {:?}\", ticket < total, Yen::default());\n}","660 yen Yen(660) true Yen(0)"]]],
      ["dyn Trait hay generic","dyn Trait or generics","Generic tạo ra một bản riêng cho từng kiểu, chạy nhanh nhưng mỗi danh sách chỉ chứa một kiểu. `Box<dyn Trait>` chọn hàm lúc chạy, nên trộn được nhiều kiểu trong một danh sách.","Generics create a version per type: fast, but a list can hold only one type. `Box<dyn Trait>` chooses the function at run time, so one list can mix several types.",[["trait Shape { fn area(&self) -> f64; }\nstruct Square(f64);\nstruct Circle(f64);\nimpl Shape for Square { fn area(&self) -> f64 { self.0 * self.0 } }\nimpl Shape for Circle { fn area(&self) -> f64 { std::f64::consts::PI * self.0 * self.0 } }\n\nfn double(shape: &impl Shape) -> f64 { shape.area() * 2.0 }\n\nfn main() {\n    let shapes: Vec<Box<dyn Shape>> = vec![Box::new(Square(2.0)), Box::new(Circle(1.0))];\n    let total: f64 = shapes.iter().map(|s| s.area()).sum();\n    println!(\"{total:.2} {}\", double(&Square(3.0)));\n}","7.14 18"]]]
    ]],
    ["Collection và lỗi", "Collections and errors", [
      ["Vec, HashMap, HashSet", "Vec, HashMap, HashSet",
        "`Vec` là mảng co giãn. `v[i]` panic khi vượt giới hạn, `v.get(i)` trả về `Option`. `entry` cập nhật map gọn, không tra hai lần. `BTreeMap` giữ thứ tự khóa.",
        "`Vec` is a growing array. `v[i]` panics out of bounds and `v.get(i)` returns an `Option`. `entry` updates a map neatly without a double lookup. `BTreeMap` keeps keys sorted.",
        [[`use std::collections::{BTreeMap, HashSet};

fn main() {
    let mut v = vec![3, 1, 2];
    v.sort();
    v.retain(|n| *n != 1);
    println!("{v:?} {:?} {}", v.get(9), v.contains(&3));

    let mut count = BTreeMap::new();
    for w in "to be or not to be".split(' ') {
        *count.entry(w).or_insert(0) += 1;
    }
    println!("{count:?} {}", HashSet::from([1, 1, 2]).len());
}`, `[2, 3] None true
{"be": 2, "not": 1, "or": 1, "to": 2} 2`]]],
      ["Iterator và closure", "Iterators and closures",
        "Chuỗi iterator chỉ chạy khi gặp `collect`, `sum`, `for`, và nhanh ngang vòng lặp viết tay. `iter()` mượn phần tử, `into_iter()` lấy hẳn. Closure bắt biến bên ngoài, `move` để chuyển quyền sở hữu vào trong.",
        "Iterator chains run only on `collect`, `sum` or `for`, and are as fast as hand-written loops. `iter()` borrows items and `into_iter()` takes them. Closures capture outside variables; `move` transfers ownership inside.",
        [[`fn main() {
    let nums = [1, 2, 3, 4, 5, 6];
    let squares: Vec<i32> = nums.iter().filter(|n| *n % 2 == 0).map(|n| n * n).collect();
    println!("{squares:?} {} {:?}", nums.iter().sum::<i32>(), nums.iter().max());

    let base = 10;
    let add = move |x: i32| x + base;
    println!("{}", add(5));

    let pairs: Vec<_> = ["a", "b"].into_iter().zip(1..).collect();
    println!("{pairs:?} {}", nums.chunks(4).count());
}`, `[4, 16, 36] 21 Some(6)
15
[("a", 1), ("b", 2)] 2`]]],
      ["Result và dấu ?", "Result and the ? operator",
        "Lỗi có thể xử lý thì trả về `Result<T, E>`. Dấu `?` trả lỗi ra ngoài ngay nếu có. `unwrap` sẽ panic khi lỗi, chỉ dùng khi thử nghiệm. Ứng dụng hay dùng crate `anyhow`, thư viện dùng `thiserror`.",
        "Recoverable errors are returned as `Result<T, E>`. `?` returns the error immediately if there is one. `unwrap` panics on error and suits experiments only. Applications often use the `anyhow` crate and libraries `thiserror`.",
        [[`use std::fmt;
use std::num::ParseIntError;

#[derive(Debug)]
enum ConfigError { Parse(ParseIntError), Range(i64) }

impl fmt::Display for ConfigError {
    fn fmt(&self, f: &mut fmt::Formatter) -> fmt::Result {
        match self {
            Self::Parse(e) => write!(f, "not a number: {e}"),
            Self::Range(n) => write!(f, "{n} is out of range"),
        }
    }
}
impl From<ParseIntError> for ConfigError { fn from(e: ParseIntError) -> Self { Self::Parse(e) } }

fn port(text: &str) -> Result<u16, ConfigError> {
    let n: i64 = text.parse()?;
    u16::try_from(n).map_err(|_| ConfigError::Range(n))
}

fn main() {
    for t in ["80", "x", "99999"] {
        match port(t) {
            Ok(p) => println!("port {p}"),
            Err(e) => println!("error: {e}"),
        }
    }
}`, `port 80
error: not a number: invalid digit found in string
error: 99999 is out of range`]]],
      ["Tự định nghĩa kiểu lỗi","Your own error type","Một enum liệt kê mọi cách hỏng, và `From` để dấu `?` tự đổi lỗi. Dự án thật thường dùng `thiserror` để đỡ phải viết tay, và `anyhow` khi chỉ cần báo lỗi ra ngoài.","An enum lists every way things can fail, and `From` lets `?` convert errors by itself. Real projects often use `thiserror` to avoid writing this by hand, and `anyhow` when you only need to report the error.",[["use std::{fmt, num::ParseIntError};\n\n#[derive(Debug)]\nenum AgeError { NotANumber(ParseIntError), TooOld(u32) }\n\nimpl From<ParseIntError> for AgeError {\n    fn from(e: ParseIntError) -> Self { AgeError::NotANumber(e) }\n}\nimpl fmt::Display for AgeError {\n    fn fmt(&self, f: &mut fmt::Formatter) -> fmt::Result {\n        match self {\n            AgeError::NotANumber(e) => write!(f, \"not a number ({e})\"),\n            AgeError::TooOld(n) => write!(f, \"{n} is too old\"),\n        }\n    }\n}\nimpl std::error::Error for AgeError {}\n\nfn age(text: &str) -> Result<u32, AgeError> {\n    let n = text.trim().parse()?;        // ParseIntError becomes AgeError\n    if n > 150 { Err(AgeError::TooOld(n)) } else { Ok(n) }\n}\n\nfn main() {\n    for text in [\" 20 \", \"abc\", \"200\"] {\n        match age(text) { Ok(n) => println!(\"ok {n}\"), Err(e) => println!(\"{e}\") }\n    }\n}","ok 20\nnot a number (invalid digit found in string)\n200 is too old"]]],
      ["Đếm và gom nhóm với entry","Counting and grouping with entry","`entry` tìm khóa đúng một lần rồi cho sửa ngay tại chỗ, chưa có thì tạo. `BTreeMap` giống `HashMap` nhưng luôn theo thứ tự khóa, tiện khi cần in ổn định.","`entry` looks a key up once and lets you edit it in place, creating it if missing. `BTreeMap` is like `HashMap` but always in key order, handy for stable output.",[["use std::collections::BTreeMap;\n\nfn main() {\n    let mut count: BTreeMap<&str, u32> = BTreeMap::new();\n    for word in \"to be or not to be\".split(' ') {\n        *count.entry(word).or_insert(0) += 1;\n    }\n    println!(\"{count:?}\");\n\n    let mut by_length: BTreeMap<usize, Vec<&str>> = BTreeMap::new();\n    for city in [\"Kyoto\", \"Nara\", \"Osaka\", \"Kobe\"] {\n        by_length.entry(city.len()).or_default().push(city);\n    }\n    println!(\"{by_length:?}\");\n}","{\"be\": 2, \"not\": 1, \"or\": 1, \"to\": 2}\n{4: [\"Nara\", \"Kobe\"], 5: [\"Kyoto\", \"Osaka\"]}"]]],
      ["Tràn số và ép kiểu","Overflow and conversions","Khi chạy thử, cộng tràn số làm chương trình dừng; bản release mặc định lại quay vòng âm thầm. `checked_add` trả về `Option`, `saturating_add` dừng ở mức tối đa. `as` cắt bớt mà không báo, còn `try_from` báo lỗi.","In debug builds overflow stops the program; release builds silently wrap by default. `checked_add` returns an `Option`, `saturating_add` stops at the maximum. `as` cuts bits without warning, while `try_from` reports an error.",[["fn main() {\n    let x: u8 = 250;\n    println!(\"{:?} {:?}\", x.checked_add(5), x.checked_add(10));\n    println!(\"{} {}\", x.saturating_add(10), x.wrapping_add(10));\n    println!(\"{} {}\", 300_i32 as u8, u8::try_from(300_i32).is_err());\n}","Some(255) None\n255 4\n44 true"]]]
    ]],
    ["Đồng thời và dự án", "Concurrency and projects", [
      ["Thread, Arc, Mutex", "Threads, Arc, Mutex",
        "Compiler không cho chia sẻ dữ liệu sai cách giữa các thread. `Arc` đếm tham chiếu để nhiều thread cùng giữ, `Mutex` bọc dữ liệu nên phải khóa mới chạm vào được. Channel chuyển dữ liệu mà không chia sẻ.",
        "The compiler won't let you share data between threads incorrectly. `Arc` counts references so several threads can hold a value, and `Mutex` wraps the data so you must lock to touch it. Channels pass data without sharing.",
        [[`use std::sync::{Arc, Mutex, mpsc};
use std::thread;

fn main() {
    let total = Arc::new(Mutex::new(0));
    let handles: Vec<_> = (0..4).map(|i| {
        let total = Arc::clone(&total);
        thread::spawn(move || *total.lock().unwrap() += i)
    }).collect();
    for h in handles { h.join().unwrap(); }
    println!("{}", total.lock().unwrap());

    let (tx, rx) = mpsc::channel();
    thread::spawn(move || for i in 0..3 { tx.send(i * i).unwrap(); });
    println!("{:?}", rx.iter().collect::<Vec<_>>());
}`, `6
[0, 1, 4]`]]],
      ["async với Tokio", "async with Tokio",
        "Hàm `async` trả về future, chỉ chạy khi được `await`. Rust không kèm runtime, phổ biến nhất là Tokio. `join!` chờ nhiều việc cùng lúc. Đừng gọi hàm chặn trong code async.",
        "An `async` function returns a future that runs only when awaited. Rust ships no runtime; Tokio is the most common. `join!` waits on several tasks at once. Don't call blocking functions in async code.",
        [[`use tokio::time::{sleep, timeout, Duration};

async fn load(name: &str, ms: u64) -> String {
    sleep(Duration::from_millis(ms)).await;
    format!("{name} done")
}

#[tokio::main]
async fn main() {
    let (a, b) = tokio::join!(load("a", 50), load("b", 30));
    println!("{a}, {b}");
    println!("{}", timeout(Duration::from_millis(20), load("slow", 5000)).await.is_err());
}`, `a done, b done
true`]]],
      ["Cargo, module, test", "Cargo, modules, tests",
        "`Cargo.toml` khai báo thư viện (crate) từ crates.io. `mod` chia code thành module, `pub` mở ra ngoài. Test đơn vị nằm ngay trong file. `clippy` gợi ý cách viết tốt hơn.",
        "`Cargo.toml` declares libraries (crates) from crates.io. `mod` splits code into modules and `pub` exposes items. Unit tests live in the same file. `clippy` suggests better code.",
        [[`pub fn slug(s: &str) -> String {
    s.split_whitespace().collect::<Vec<_>>().join("-").to_lowercase()
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn joins_words() {
        assert_eq!(slug(" Hello  World "), "hello-world");
    }
}`, ""],
        [`cargo add serde --features derive
cargo test
cargo clippy
cargo fmt`, "", "sh"]]],
      ["Gửi tin nhắn giữa các thread","Messages between threads","Channel chuyển quyền sở hữu dữ liệu sang thread khác, nên không còn gì để tranh nhau. `thread::scope` cho thread mượn biến cục bộ, vì nó chắc chắn chờ mọi thread xong. Dùng sai thì không biên dịch được.","A channel moves ownership of data to another thread, so there is nothing left to fight over. `thread::scope` lets threads borrow local variables, because it always waits for them to finish. Misuse doesn't compile.",[["use std::sync::mpsc;\nuse std::thread;\n\nfn main() {\n    let (tx, rx) = mpsc::channel();\n    for id in 1..=3 {\n        let tx = tx.clone();\n        thread::spawn(move || tx.send(id * 10).unwrap());\n    }\n    drop(tx);                            // so the loop below can end\n    println!(\"{}\", rx.iter().sum::<i32>());\n\n    let data = vec![1, 2, 3, 4];\n    let (left, right) = data.split_at(2);\n    let total = thread::scope(|s| {\n        let a = s.spawn(|| left.iter().sum::<i32>());\n        let b = s.spawn(|| right.iter().sum::<i32>());\n        a.join().unwrap() + b.join().unwrap()\n    });\n    println!(\"{total} from {data:?}\");\n}","60\n10 from [1, 2, 3, 4]"]]],
      ["Macro","Macros","Macro viết code thay bạn lúc biên dịch, nhận bao nhiêu tham số cũng được, nhận diện bằng dấu `!`. `println!` và `vec!` đều là macro. Hàm làm được thì cứ dùng hàm, vì lỗi trong macro khó đọc hơn.","A macro writes code for you at compile time and takes any number of arguments; you spot it by the `!`. `println!` and `vec!` are macros. If a function will do, use a function, because macro errors are harder to read.",[["use std::collections::BTreeMap;\n\nmacro_rules! map {\n    ($($key:expr => $value:expr),* $(,)?) => {{\n        let mut m = BTreeMap::new();\n        $(m.insert($key, $value);)*\n        m\n    }};\n}\n\nfn main() {\n    let stock = map! { \"pen\" => 3, \"book\" => 7 };\n    println!(\"{stock:?}\");\n}","{\"book\": 7, \"pen\": 3}"]]]
    ]]
];
