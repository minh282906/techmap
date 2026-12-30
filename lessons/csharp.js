LESSONS["csharp"] = [
    ["Cú pháp và kiểu dữ liệu", "Syntax and types", [
      ["Chương trình đầu tiên", "A first program",
        "C# biên dịch ra mã trung gian IL, runtime .NET dịch tiếp sang mã máy khi chạy. Từ C# 9 có thể viết lệnh ngay trong file, không cần class `Program`. Từ .NET 10 chạy được một file lẻ bằng `dotnet run app.cs`.",
        "C# compiles to intermediate language (IL), which the .NET runtime turns into machine code. Since C# 9 you can write statements directly in a file without a `Program` class. Since .NET 10, a single file runs with `dotnet run app.cs`.",
        [[`var name = "C#";
Console.WriteLine($"Hello {name}");`, `Hello C#`],
        [`dotnet new console -o MyApp
cd MyApp
dotnet run`, "", "sh"]]],
      ["Kiểu giá trị và kiểu tham chiếu", "Value and reference types",
        "`int`, `double`, `bool`, `struct`, `enum` là kiểu giá trị: gán là chép cả dữ liệu. `class`, `string`, mảng là kiểu tham chiếu: gán chỉ chép tham chiếu. Tính tiền thì dùng `decimal`, vì `double` có sai số nhị phân.",
        "`int`, `double`, `bool`, `struct` and `enum` are value types: assignment copies the data. `class`, `string` and arrays are reference types: assignment copies the reference. Use `decimal` for money, since `double` has binary rounding errors.",
        [[`int a = 5; int b = a; b++;
int[] x = [1, 2]; int[] y = x; y[0] = 9;
Console.WriteLine($"{a} {b} {x[0]}");

Console.WriteLine($"{7 / 2} {7 / 2.0} {0.1 + 0.2 == 0.3} {0.1m + 0.2m == 0.3m}");
Console.WriteLine(int.TryParse("4x", out var n) ? n : -1);`, `5 6 9
3 3.5 False True
-1`]]],
      ["Chuỗi", "Strings",
        "`$\"...\"` chèn biểu thức kèm định dạng. `==` so sánh nội dung chuỗi. `\"\"\"` cho chuỗi nhiều dòng không cần escape. Nối nhiều lần thì dùng `StringBuilder`.",
        "`$\"...\"` embeds expressions with formatting. `==` compares string contents. `\"\"\"` makes multi-line text without escaping. Use `StringBuilder` for repeated joins.",
        [[`string city = "tokyo";
Console.WriteLine($"{city.ToUpper()} {city[..3]} {city[^1]} {city.Contains("ky")}");
Console.WriteLine($"{1234.5:N2} | {5:D3} | {0.256:P0}");
Console.WriteLine(string.Join("-", "a,b,c".Split(',')));
Console.WriteLine("""
    {"name": "An"}
    """);`, `TOKYO tok o True
1,234.50 | 005 | 26 %
a-b-c
{"name": "An"}`]]],
      ["null và nullable", "null and nullable types",
        "Khi bật nullable, `string` nghĩa là không được null còn `string?` thì được, compiler cảnh báo chỗ có thể lỗi. `?.` dừng khi gặp null, `??` cho giá trị thay thế, `??=` gán nếu đang null.",
        "With nullable enabled, `string` means never null and `string?` may be, and the compiler warns where things could fail. `?.` stops at null, `??` gives a fallback and `??=` assigns if null.",
        [[`#nullable enable
string? nick = null;
Console.WriteLine(nick?.Length ?? 0);
nick ??= "guest";
Console.WriteLine(nick);

int? age = null;
Console.WriteLine($"{age.HasValue} {age.GetValueOrDefault(18)}");`, `0
guest
False 18`]]]
    ]],
    ["Điều kiện và vòng lặp", "Conditions and loops", [
      ["if, switch, pattern matching", "if, switch, pattern matching",
        "`switch` dạng biểu thức trả về giá trị, khớp được theo kiểu, khoảng giá trị và thuộc tính. `_` là nhánh còn lại. `is` vừa kiểm tra vừa lấy biến.",
        "The `switch` expression returns a value and matches on types, ranges and properties. `_` catches the rest. `is` checks and extracts a variable at once.",
        [[`int score = 72;
string grade = score switch { >= 80 => "A", >= 65 => "B", _ => "C" };
Console.WriteLine(grade);

foreach (object o in new object[] { 42, "hi", new Point(0, 5), new int[] { 1, 2, 3 } })
    Console.WriteLine(o switch
    {
        int i when i > 40 => $"big {i}",
        string { Length: 2 } s => $"short {s}",
        Point(0, var y) => $"on axis {y}",
        int[] and [var first, ..] => $"starts with {first}",
        _ => "other"
    });

if ("text" is string t && t.Length > 3) Console.WriteLine(t);

record Point(int X, int Y);`, `B
big 42
short hi
on axis 5
starts with 1
text`]]],
      ["Vòng lặp", "Loops",
        "`foreach` duyệt mọi thứ cài `IEnumerable`. Không sửa danh sách trong lúc `foreach`, hãy dùng `RemoveAll`.",
        "`foreach` walks anything implementing `IEnumerable`. Don't modify a list during `foreach`; use `RemoveAll`.",
        [[`for (int i = 0; i < 3; i++) Console.Write($"{i} ");
foreach (var (item, i) in new[] { "a", "b" }.Select((v, i) => (v, i))) Console.Write($"{i}{item} ");

int n = 27, steps = 0;
while (n != 1) { n = n % 2 == 0 ? n / 2 : 3 * n + 1; steps++; }
Console.WriteLine(steps);

for (int i = 1; i <= 5; i++)
{
    if (i % 2 == 0) continue;
    if (i > 4) break;
    Console.WriteLine(i);
}`, `0 1 2 0a 1b 111
1
3`]]]
    ]],
    ["Collection và LINQ", "Collections and LINQ", [
      ["List, Dictionary, HashSet", "List, Dictionary, HashSet",
        "`List<T>` là mảng co giãn. `Dictionary` tra theo khóa, đọc khóa không có sẽ ném lỗi nên dùng `TryGetValue`. Cú pháp `[1, 2, ..other]` tạo được nhiều loại collection.",
        "`List<T>` is a growing array. `Dictionary` looks up by key; reading a missing key throws, so use `TryGetValue`. The `[1, 2, ..other]` syntax builds many collection types.",
        [[`List<int> nums = [3, 1, 2];
nums.Add(5);
nums.Sort();
nums.RemoveAll(x => x == 1);
int[] more = [0, .. nums];
Console.WriteLine($"{string.Join(",", more)} {nums.Count}");

var count = new Dictionary<string, int>();
foreach (var w in "to be or not to be".Split(' ')) count[w] = count.GetValueOrDefault(w) + 1;
Console.WriteLine(count["to"] + " " + count.TryGetValue("xyz", out _));

Console.WriteLine(new HashSet<int> { 1, 1, 2 }.Count);`, `0,2,3,5 3
2 False
2`]]],
      ["LINQ", "LINQ",
        "Truy vấn mọi collection bằng cùng một bộ phương thức. Truy vấn chỉ chạy khi duyệt tới, nên gọi `ToList` nếu cần giữ kết quả. Entity Framework dịch LINQ thành SQL.",
        "Queries any collection with the same set of methods. A query runs only when enumerated, so call `ToList` to keep results. Entity Framework translates LINQ into SQL.",
        [[`Item[] items = [new("pen", "office", 2), new("lamp", "home", 30), new("desk", "office", 90)];

Console.WriteLine(string.Join(", ", items.Where(i => i.Price > 10).OrderByDescending(i => i.Price).Select(i => i.Name)));
Console.WriteLine($"{items.Sum(i => i.Price)} {items.Any(i => i.Price > 50)} {items.MaxBy(i => i.Price)!.Name}");

foreach (var g in items.GroupBy(i => i.Type))
    Console.WriteLine($"{g.Key}: {g.Count()}");

record Item(string Name, string Type, decimal Price);`, `desk, lamp
122 True desk
office: 2
home: 1`]]],
      ["GroupBy, Join và thứ tự","GroupBy, Join and ordering","LINQ làm được hầu hết việc của SQL ngay trên danh sách. `ThenBy` thêm tiêu chí phụ; gọi `OrderBy` lần hai thì thứ tự cũ bị thay chứ không phải được thêm vào.","LINQ does most of what SQL does, right on your lists. `ThenBy` adds a second rule; calling `OrderBy` again replaces the first ordering rather than adding to it.",[["using System;\nusing System.Linq;\n\nvar trips = new[] { (City: \"Nara\", Days: 1), (City: \"Osaka\", Days: 3), (City: \"Kyoto\", Days: 3) };\nvar food = new[] { (City: \"Osaka\", Dish: \"takoyaki\"), (City: \"Nara\", Dish: \"mochi\") };\n\nforeach (var g in trips.GroupBy(t => t.Days).OrderByDescending(g => g.Key))\n    Console.WriteLine($\"{g.Key}: {string.Join(\", \", g.Select(t => t.City).Order())}\");\n\nvar menu = trips.Join(food, t => t.City, f => f.City, (t, f) => $\"{t.City}={f.Dish}\");\nConsole.WriteLine(string.Join(\"; \", menu));","3: Kyoto, Osaka\n1: Nara\nNara=mochi; Osaka=takoyaki"]]],
      ["LINQ chỉ chạy khi cần","LINQ runs only when needed","Câu truy vấn là công thức, chưa phải kết quả: mỗi lần duyệt là tính lại từ đầu, với dữ liệu lúc đó. Duyệt hai lần trên database là hai lần truy vấn. Gọi `ToList` để chốt kết quả.","A query is a recipe, not a result: every loop recomputes it with whatever the data is then. Looping twice over a database query runs it twice. Call `ToList` to fix the result.",[["using System;\nusing System.Collections.Generic;\nusing System.Linq;\n\nvar nums = new List<int> { 1, 2, 3 };\nvar query = nums.Where(n => n > 1);\nvar fixedList = query.ToList();\n\nnums.Add(4);\nConsole.WriteLine($\"{query.Count()} {fixedList.Count}\");","3 2"]]]
    ]],
    ["Hàm và kiểu tự định nghĩa", "Functions and custom types", [
      ["Phương thức và delegate", "Methods and delegates",
        "Tham số có thể có giá trị mặc định và gọi theo tên. Tuple trả về nhiều giá trị. `Func` là kiểu hàm có trả về, `Action` là hàm không trả về. Extension method thêm phương thức cho kiểu có sẵn.",
        "Parameters can have defaults and be passed by name. Tuples return several values. `Func` is a function type with a result and `Action` one without. Extension methods add methods to existing types.",
        [[`static (int Min, int Max) Range(params int[] v) => (v.Min(), v.Max());
static string Greet(string name, string prefix = "Hi") => $"{prefix} {name}";

var (min, max) = Range(3, 9, 4);
Console.WriteLine($"{min} {max} {Greet(prefix: "Yo", name: "An")}");

Func<int, int> twice = x => x * 2;
Action<string> log = m => Console.WriteLine($"[{m}]");
log(twice(21).ToString());
Console.WriteLine("hello world".WordCount());

static class Ext { public static int WordCount(this string s) => s.Split(' ').Length; }`, `3 9 Yo An
[42]
2`]]],
      ["Class và property", "Classes and properties",
        "Property trông như trường nhưng đứng sau là `get` và `set`. `init` chỉ cho gán lúc khởi tạo, `required` bắt buộc phải gán. Constructor có thể khai báo ngay sau tên class.",
        "A property looks like a field but is backed by `get` and `set`. `init` allows assignment only at creation, and `required` forces it. A constructor can be declared right after the class name.",
        [[`var acc = new Account("An") { Currency = "USD" };
acc.Deposit(50);
Console.WriteLine($"{acc.Owner} {acc.Balance} {acc.Currency}");

class Account(string owner)
{
    public string Owner { get; } = owner;
    public decimal Balance { get; private set; }
    public required string Currency { get; init; }

    public void Deposit(decimal amount)
    {
        if (amount <= 0) throw new ArgumentOutOfRangeException(nameof(amount));
        Balance += amount;
    }
}`, `An 50 USD`]]],
      ["Interface, kế thừa", "Interfaces and inheritance",
        "Chỉ phương thức `virtual` hoặc `abstract` mới ghi đè được bằng `override`. Kế thừa một class, cài nhiều interface. Tên interface bắt đầu bằng `I` theo quy ước.",
        "Only `virtual` or `abstract` methods can be overridden with `override`. A class extends one class and implements many interfaces. By convention interface names start with `I`.",
        [[`List<IShape> shapes = [new Square(2), new Room(3)];
foreach (var s in shapes) Console.WriteLine($"{s.Name} {s.Area()}");

interface IShape { double Area(); string Name { get; } }

class Square(double side) : IShape
{
    public double Area() => side * side;
    public virtual string Name => "Square";
}
class Room(double side) : Square(side)
{
    public override string Name => "Room, a " + base.Name;
}`, `Square 4
Room, a Square 9`]]],
      ["record, struct, enum", "record, struct, enum",
        "`record` so sánh theo giá trị, in ra đẹp, và tạo bản sao có sửa bằng `with`. `record struct` là bản kiểu giá trị, không cấp phát trên heap. `enum` đặt tên cho tập hằng số.",
        "A `record` compares by value, prints nicely and makes a changed copy using `with`. A `record struct` is the value-type version with no heap allocation. An `enum` names a set of constants.",
        [[`var a = new User("An", 20);
var b = a with { Age = 21 };
Console.WriteLine($"{b} {a == new User("An", 20)}");

var p = new Vec(1, 2);
Console.WriteLine($"{p + new Vec(3, 4)} {Level.High} {(int)Level.High}");

record User(string Name, int Age);
readonly record struct Vec(int X, int Y)
{
    public static Vec operator +(Vec l, Vec r) => new(l.X + r.X, l.Y + r.Y);
}
enum Level { Low = 1, High = 5 }`, `User { Name = An, Age = 21 } True
Vec { X = 4, Y = 6 } High 5`]]],
      ["Generic", "Generics",
        "Khác Java, kiểu generic của C# còn nguyên lúc chạy, nên `List<int>` không phải bọc số thành object. `where` ràng buộc kiểu phải có gì.",
        "Unlike Java, C# keeps generic types at runtime, so `List<int>` doesn't box numbers into objects. `where` constrains what a type must provide.",
        [[`static T Largest<T>(IEnumerable<T> list) where T : IComparable<T>
{
    using var e = list.GetEnumerator();
    e.MoveNext();
    T best = e.Current;
    while (e.MoveNext()) if (e.Current.CompareTo(best) > 0) best = e.Current;
    return best;
}
Console.WriteLine($"{Largest([3, 9, 4])} {Largest(["a", "c", "b"])}");
Console.WriteLine(typeof(List<int>).GetGenericArguments()[0]);`, `9 c
System.Int32`]]],
      ["Tuple và tách giá trị","Tuples and deconstruction","Trả về nhiều giá trị mà không cần tạo class. Đặt tên cho từng phần để dễ đọc. Đổi chỗ hai biến cũng chỉ một dòng. Khi bộ giá trị đi qua nhiều nơi thì nên chuyển thành `record`.","Return several values without creating a class. Name each part for readability. Swapping two variables is one line. When the set of values travels through many places, turn it into a `record`.",[["using System;\nusing System.Linq;\n\n(int Min, int Max) Range(int[] a) => (a.Min(), a.Max());\n\nvar r = Range(new[] { 4, 9, 2 });\nConsole.WriteLine($\"{r.Min}..{r.Max}\");\n\nvar (low, high) = r;\n(low, high) = (high, low);\nConsole.WriteLine($\"{low} {high}\");\nConsole.WriteLine((\"a\", 1) == (\"a\", 1));","2..9\n9 2\nTrue"]]],
      ["Extension method","Extension methods","Thêm phương thức cho kiểu có sẵn mà không sửa nó: đặt `this` trước tham số đầu tiên của một hàm `static`. Toàn bộ LINQ được viết theo cách này.","Add methods to an existing type without changing it: put `this` before the first parameter of a `static` method. All of LINQ is written this way.",[["using System;\nusing System.Collections.Generic;\n\nConsole.WriteLine(\"the last train\".CountWords());\nConsole.WriteLine(string.Join(\" \", new[] { 1, 2, 3, 4, 5 }.EveryOther()));\n\nstatic class Extensions\n{\n    public static int CountWords(this string text) =>\n        text.Split(' ', StringSplitOptions.RemoveEmptyEntries).Length;\n\n    public static IEnumerable<T> EveryOther<T>(this IEnumerable<T> items)\n    {\n        var take = true;\n        foreach (var item in items)\n        {\n            if (take) yield return item;\n            take = !take;\n        }\n    }\n}","3\n1 3 5"]]],
      ["Event","Events","Một object thông báo, ai quan tâm thì đăng ký bằng `+=`. Giao diện Windows và Unity dùng rất nhiều. Nhớ `-=` khi không cần nữa, nếu không object đăng ký sẽ bị giữ mãi trong bộ nhớ.","One object announces and whoever cares subscribes with `+=`. Windows interfaces and Unity use this a lot. Remember `-=` when done, or the subscriber stays in memory forever.",[["using System;\n\nvar station = new Station();\nEventHandler<string> show = (_, train) => Console.WriteLine($\"now arriving: {train}\");\nstation.Arrived += show;\nstation.Announce(\"Hikari\");\nstation.Arrived -= show;\nstation.Announce(\"Kodama\");              // nobody is listening\nConsole.WriteLine(\"done\");\n\nclass Station\n{\n    public event EventHandler<string>? Arrived;\n    public void Announce(string train) => Arrived?.Invoke(this, train);\n}","now arriving: Hikari\ndone"]]]
    ]],
    ["Lỗi, tài nguyên, bất đồng bộ", "Errors, resources, async", [
      ["Exception và using", "Exceptions and using",
        "C# không có checked exception. `using` gọi `Dispose` khi ra khỏi phạm vi, dùng cho file, kết nối. Ném lại lỗi bằng `throw;` để giữ stack trace, đừng viết `throw e;`.",
        "C# has no checked exceptions. `using` calls `Dispose` on leaving the scope, for files and connections. Rethrow with `throw;` to keep the stack trace, not `throw e;`.",
        [[`try
{
    using var c = new Conn();
    c.Send("a");
    c.Send("");
}
catch (InvalidOperationException e) when (e.Message == "empty")
{
    Console.WriteLine($"error: {e.Message}");
}
finally { Console.WriteLine("done"); }

class Conn : IDisposable
{
    public void Send(string s) => Console.WriteLine(s == "" ? throw new InvalidOperationException("empty") : $"sent {s}");
    public void Dispose() => Console.WriteLine("closed");
}`, `sent a
closed
error: empty
done`]]],
      ["async và await", "async and await",
        "Phương thức bất đồng bộ trả về `Task` hoặc `Task<T>`. `await` nhả thread trong lúc chờ. Chạy song song bằng `Task.WhenAll`. Đừng gọi `.Result` hay `.Wait()` vì có thể deadlock, và tránh `async void` ngoài hàm xử lý sự kiện.",
        "Asynchronous methods return `Task` or `Task<T>`. `await` frees the thread while waiting. Run things together with `Task.WhenAll`. Avoid `.Result` and `.Wait()`, which can deadlock, and avoid `async void` outside event handlers.",
        [[`async Task<string> Load(string name, int ms, CancellationToken ct = default)
{
    await Task.Delay(ms, ct);
    return name;
}

var all = await Task.WhenAll(Load("a", 60), Load("b", 30));
Console.WriteLine(string.Join(",", all));

using var cts = new CancellationTokenSource(20);
try { await Load("slow", 5000, cts.Token); }
catch (OperationCanceledException) { Console.WriteLine("timed out"); }`, `a,b
timed out`]]],
      ["File và JSON", "Files and JSON",
        "`File` có sẵn các hàm đọc ghi cả file, bản `Async` không chặn thread. `System.Text.Json` chuyển qua lại giữa object và JSON.",
        "`File` has helpers that read and write whole files, with non-blocking `Async` versions. `System.Text.Json` converts between objects and JSON.",
        [[`using System.Text.Json;

var path = Path.GetTempFileName();
await File.WriteAllTextAsync(path, JsonSerializer.Serialize(new User("An", 20)));
var text = await File.ReadAllTextAsync(path);
Console.WriteLine(text);

var user = JsonSerializer.Deserialize<User>(text)!;
Console.WriteLine(user.Name);
File.Delete(path);

record User(string Name, int Age);`, `{"Name":"An","Age":20}
An`]]],
      ["Bẫy của async","Async traps","`async void` làm lỗi bay ra ngoài, không ai bắt được, có thể sập chương trình; luôn trả về `Task`. Đừng gọi `.Result` hay `.Wait()`: ứng dụng có giao diện dễ bị treo. Nhiều việc độc lập thì chờ chung bằng `Task.WhenAll`.","`async void` lets errors escape where nobody can catch them and may crash the program; always return `Task`. Avoid `.Result` and `.Wait()`, which easily freeze apps with an interface. Wait for independent jobs together with `Task.WhenAll`.",[["using System;\nusing System.Linq;\nusing System.Threading;\nusing System.Threading.Tasks;\n\nasync Task<int> Load(int id, CancellationToken stop = default)\n{\n    await Task.Delay(20, stop);\n    return id * 10;\n}\n\nint[] all = await Task.WhenAll(new[] { 1, 2, 3 }.Select(id => Load(id)));\nConsole.WriteLine(string.Join(\" \", all));\n\nusing var limit = new CancellationTokenSource(TimeSpan.FromMilliseconds(1));\ntry { await Load(4, limit.Token); }\ncatch (OperationCanceledException) { Console.WriteLine(\"cancelled\"); }","10 20 30\ncancelled"]]],
      ["Span: cắt mà không chép","Span: slicing without copying","`Span<T>` là cửa sổ nhìn vào một đoạn của mảng hay chuỗi, nên cắt nhỏ không tạo thêm object. Dùng khi phải xử lý rất nhiều dữ liệu; code thường ngày thì `Substring` là đủ.","`Span<T>` is a window onto part of an array or string, so slicing creates no new objects. Use it when handling a lot of data; for everyday code `Substring` is fine.",[["using System;\n\nReadOnlySpan<char> date = \"2026-12-31\";\nint year = int.Parse(date[..4]);\nint month = int.Parse(date.Slice(5, 2));\nConsole.WriteLine($\"{year} {month} {date[^2..].ToString()}\");\n\nint[] nums = { 1, 2, 3, 4 };\nSpan<int> middle = nums.AsSpan(1, 2);\nmiddle.Fill(0);\nConsole.WriteLine(string.Join(\" \", nums));","2026 12 31\n1 0 0 4"]]]
    ]],
    ["Dùng trong dự án thật", "In real projects", [
      ["Dự án và NuGet", "Projects and NuGet",
        "File `.csproj` khai báo phiên bản .NET và thư viện, thư viện tải từ NuGet. File `.sln` gom nhiều dự án. `dotnet publish` có thể đóng gói cả runtime để chạy trên máy không cài .NET.",
        "The `.csproj` file declares the .NET version and libraries, which come from NuGet. A `.sln` groups projects. `dotnet publish` can bundle the runtime so it runs without .NET installed.",
        [[`dotnet add package Dapper
dotnet build
dotnet test
dotnet watch run        # reload on save
dotnet publish -c Release -r linux-x64 --self-contained`, "", "sh"]]],
      ["API với ASP.NET Core", "An API with ASP.NET Core",
        "Minimal API khai báo endpoint ngay trong `Program.cs`. Dịch vụ đăng ký vào container rồi được truyền vào handler qua tham số.",
        "Minimal APIs declare endpoints right in `Program.cs`. Services are registered in a container and passed to handlers as parameters.",
        [[`var builder = WebApplication.CreateBuilder(args);
builder.Services.AddDbContext<AppDb>(o => o.UseNpgsql(builder.Configuration.GetConnectionString("Db")));
var app = builder.Build();

app.MapGet("/users/{id:int}", async (int id, AppDb db) =>
    await db.Users.FindAsync(id) is { } user ? Results.Ok(user) : Results.NotFound());

app.MapPost("/users", async (NewUser body, AppDb db) =>
{
    var user = new User { Name = body.Name };
    db.Users.Add(user);
    await db.SaveChangesAsync();
    return Results.Created($"/users/{user.Id}", user);
});

app.Run();

record NewUser(string Name);`, ""]]],
      ["Script trong Unity", "Scripts in Unity",
        "Unity dùng C# cho logic game. Class kế thừa `MonoBehaviour` và gắn vào object. `Update` chạy mỗi khung hình, nên nhân với `Time.deltaTime` để tốc độ không phụ thuộc FPS.",
        "Unity uses C# for game logic. A class extends `MonoBehaviour` and is attached to an object. `Update` runs every frame, so multiply by `Time.deltaTime` to keep speed independent of FPS.",
        [[`using UnityEngine;

public class Player : MonoBehaviour
{
    [SerializeField] float speed = 5f;
    Rigidbody body;

    void Awake() => body = GetComponent<Rigidbody>();

    void Update()
    {
        float x = Input.GetAxis("Horizontal");
        transform.Translate(x * speed * Time.deltaTime, 0, 0);
    }

    void OnCollisionEnter(Collision hit)
    {
        if (hit.gameObject.CompareTag("Enemy")) Destroy(gameObject);
    }
}`, ""]]]
    ]]
];
