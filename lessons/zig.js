LESSONS["zig"] = [
    ["Cú pháp và kiểu dữ liệu", "Syntax and types", [
      ["Chương trình đầu tiên", "A first program",
        "Zig là ngôn ngữ hệ thống nhỏ gọn, nhắm thay C: không có macro, không cấp phát bộ nhớ ngầm, không có luồng điều khiển ẩn. Zig chưa ra bản 1.0 nên cú pháp và thư viện chuẩn còn đổi giữa các phiên bản; các ví dụ ở đây chạy với Zig 0.17.",
        "Zig is a small systems language aiming to replace C: no macros, no hidden allocations and no hidden control flow. It has not reached 1.0, so syntax and the standard library still change between versions; these examples run on Zig 0.17.",
        [[`const std = @import("std");

pub fn main() void {
    std.debug.print("Hello {s}\\n", .{"Zig"});
}`, `Hello Zig`],
        [`zig run main.zig
zig build-exe main.zig -O ReleaseFast
zig cc main.c -o main      # Zig also compiles C`, "", "sh"]]],
      ["Biến và kiểu", "Variables and types",
        "`const` không đổi, `var` đổi được và bắt buộc phải có thay đổi. Số ghi rõ số bit, kể cả lạ như `u7`. Tràn số bị bắt ở bản debug; muốn quay vòng thì viết `+%`. Ép kiểu phải tường minh.",
        "`const` never changes; `var` may change and must actually be modified. Integers state their bit width, even odd ones like `u7`. Overflow is caught in debug builds; write `+%` to wrap. Conversions are explicit.",
        [[`const std = @import("std");

pub fn main() void {
    const a: i32 = 7;
    var count: u8 = 255;
    count +%= 1;
    const half = @as(f64, @floatFromInt(a)) / 2.0;
    const small: u8 = @intCast(a);
    std.debug.print("{d} {d} {d:.1} {d}\\n", .{ @divTrunc(a, 2), count, half, small });
}`, `3 0 3.5 7`]]],
      ["Mảng, slice, chuỗi", "Arrays, slices, strings",
        "Mảng `[3]u8` có độ dài cố định thuộc về kiểu. Slice `[]const u8` là con trỏ kèm độ dài và được kiểm tra giới hạn. Chuỗi chỉ là slice byte UTF-8, so sánh bằng `std.mem.eql`.",
        "An array `[3]u8` has its length in the type. A slice `[]const u8` is a pointer plus a length and is bounds-checked. Strings are just UTF-8 byte slices, compared with `std.mem.eql`.",
        [[`const std = @import("std");

pub fn main() void {
    const nums = [_]i32{ 3, 1, 2 };
    const part = nums[1..];
    const name: []const u8 = "tokyo";
    std.debug.print("{d} {any} {s}\\n", .{ nums.len, part, name[0..3] });
    std.debug.print("{}\\n", .{std.mem.eql(u8, name, "tokyo")});
}`, `3 { 1, 2 } tok
true`]]]
    ]],
    ["Điều khiển và hàm", "Control flow and functions", [
      ["if và switch", "if and switch",
        "Cả hai đều là biểu thức. `switch` phải xử lý đủ trường hợp và nhận được khoảng giá trị.",
        "Both are expressions. `switch` must be exhaustive and accepts ranges.",
        [[`const std = @import("std");

fn grade(score: u8) u8 {
    return switch (score) {
        80...100 => 'A',
        65...79 => 'B',
        else => 'C',
    };
}

pub fn main() void {
    const s: u8 = 72;
    const result = if (s >= 50) "pass" else "fail";
    std.debug.print("{c} {s}\\n", .{ grade(s), result });
}`, `B pass`]]],
      ["Vòng lặp", "Loops",
        "`for` duyệt slice và khoảng số, đi song song nhiều dãy được. `while` có phần tăng đặt sau dấu hai chấm.",
        "`for` walks slices and ranges, several in parallel. `while` can have a continue expression after a colon.",
        [[`const std = @import("std");

pub fn main() void {
    for ([_][]const u8{ "a", "b" }, 0..) |item, i| {
        std.debug.print("{d}{s} ", .{ i, item });
    }
    var i: u32 = 0;
    var sum: u32 = 0;
    while (i < 5) : (i += 1) {
        if (i == 2) continue;
        sum += i;
    }
    std.debug.print("{d}\\n", .{sum});
}`, `0a 1b 8`]]],
      ["Optional", "Optionals",
        "`?T` là có thể `null`. `orelse` cho giá trị thay thế, `if (x) |v|` lấy giá trị ra. Con trỏ thường không bao giờ null.",
        "`?T` may be `null`. `orelse` gives a fallback and `if (x) |v|` unwraps. Ordinary pointers are never null.",
        [[`const std = @import("std");

fn indexOf(list: []const i32, want: i32) ?usize {
    for (list, 0..) |v, i| if (v == want) return i;
    return null;
}

pub fn main() void {
    const list = [_]i32{ 4, 8 };
    if (indexOf(&list, 8)) |i| std.debug.print("found {d}\\n", .{i});
    std.debug.print("{d}\\n", .{indexOf(&list, 5) orelse 99});
}`, `found 1
99`]]],
      ["Lỗi", "Errors",
        "Lỗi là giá trị thuộc một tập lỗi. `!T` là kết quả hoặc lỗi. `try` trả lỗi ra ngoài, `catch` xử lý tại chỗ. Bỏ qua lỗi là lỗi biên dịch.",
        "Errors are values in an error set. `!T` is a result or an error. `try` passes the error up and `catch` handles it on the spot. Ignoring an error doesn't compile.",
        [[`const std = @import("std");

const PortError = error{ Empty, TooBig };

fn port(text: []const u8) !u16 {
    if (text.len == 0) return PortError.Empty;
    const n = try std.fmt.parseInt(u32, text, 10);
    if (n > 65535) return PortError.TooBig;
    return @intCast(n);
}

pub fn main() void {
    for ([_][]const u8{ "80", "", "x", "99999" }) |t| {
        const p = port(t) catch |err| {
            std.debug.print("error: {s}\\n", .{@errorName(err)});
            continue;
        };
        std.debug.print("port {d}\\n", .{p});
    }
}`, `port 80
error: Empty
error: InvalidCharacter
error: TooBig`]]]
    ]],
    ["Dữ liệu và bộ nhớ", "Data and memory", [
      ["Struct, enum, union", "Structs, enums, unions",
        "Struct có thể chứa hàm, hàm nhận chính nó ở tham số đầu thì gọi được bằng dấu chấm. `union(enum)` là một trong nhiều dạng kèm dữ liệu.",
        "Structs can hold functions, and those taking the struct first can be called with a dot. A `union(enum)` is one of several forms with data attached.",
        [[`const std = @import("std");

const Account = struct {
    owner: []const u8,
    balance: u32 = 0,

    fn deposit(self: *Account, n: u32) void {
        self.balance += n;
    }
};

const Shape = union(enum) {
    square: f32,
    rect: struct { w: f32, h: f32 },

    fn area(self: Shape) f32 {
        return switch (self) {
            .square => |s| s * s,
            .rect => |r| r.w * r.h,
        };
    }
};

pub fn main() void {
    var acc = Account{ .owner = "An" };
    acc.deposit(50);
    const s = Shape{ .rect = .{ .w = 2, .h = 3 } };
    std.debug.print("{s} {d} {d}\\n", .{ acc.owner, acc.balance, s.area() });
}`, `An 50 6`]]],
      ["Allocator và defer", "Allocators and defer",
        "Hàm cần bộ nhớ heap phải nhận allocator qua tham số, nên bạn luôn biết chỗ nào cấp phát. `defer` chạy khi ra khỏi khối, đặt ngay sau chỗ cấp phát để khỏi quên giải phóng. `errdefer` chỉ chạy khi có lỗi.",
        "Functions needing heap memory take an allocator as a parameter, so you always see where allocation happens. `defer` runs on leaving the block; put it right after allocating so freeing isn't forgotten. `errdefer` runs only on error.",
        [[`const std = @import("std");

fn squares(gpa: std.mem.Allocator, n: usize) ![]usize {
    const out = try gpa.alloc(usize, n);
    for (out, 0..) |*slot, i| slot.* = i * i;
    return out;
}

pub fn main() !void {
    var arena = std.heap.ArenaAllocator.init(std.heap.page_allocator);
    defer arena.deinit();
    const gpa = arena.allocator();

    const list = try squares(gpa, 5);
    const text = try std.fmt.allocPrint(gpa, "last={d}", .{list[4]});
    std.debug.print("{any} {s}\\n", .{ list, text });
}`, `{ 0, 1, 4, 9, 16 } last=16`]]],
      ["comptime", "comptime",
        "Zig dùng chính ngôn ngữ của nó để chạy code lúc biên dịch, thay cho macro và template. Generic là hàm nhận kiểu làm tham số `comptime` và có thể trả về kiểu mới.",
        "Zig runs its own language at compile time instead of using macros and templates. Generics are functions taking a type as a `comptime` parameter, and they can return a new type.",
        [[`const std = @import("std");

fn largest(comptime T: type, list: []const T) T {
    var best = list[0];
    for (list) |v| best = @max(best, v);
    return best;
}

fn Pair(comptime T: type) type {
    return struct { a: T, b: T };
}

const table = blk: {
    var t: [5]u32 = undefined;
    for (&t, 0..) |*slot, i| slot.* = i * i;
    break :blk t;
};

pub fn main() void {
    const p = Pair(u8){ .a = 1, .b = 2 };
    std.debug.print("{d} {d} {any}\\n", .{ largest(i32, &.{ 3, 9, 4 }), p.a + p.b, table });
}`, `9 3 { 0, 1, 4, 9, 16 }`]]],
      ["Test và build", "Tests and builds",
        "Khối `test` nằm cạnh code và chạy bằng `zig test`. `std.testing.allocator` báo lỗi nếu rò rỉ bộ nhớ. Zig biên dịch chéo sang hệ khác mà không cần cài thêm gì.",
        "`test` blocks sit beside the code and run with `zig test`. `std.testing.allocator` fails on leaks. Zig cross-compiles to other systems with nothing extra to install.",
        [[`fn add(a: i32, b: i32) i32 {
    return a + b;
}

test "adds numbers" {
    try std.testing.expectEqual(5, add(2, 3));
}`, ""],
        [`zig test main.zig
zig init && zig build run
zig build-exe main.zig -target aarch64-linux`, "", "sh"]]],
      ["Tagged union và switch","Tagged unions and switch","`union(enum)` giữ một trong nhiều loại dữ liệu và nhớ đang là loại nào, nên khác `union` của C. `switch` bắt xử lý đủ mọi loại, thêm loại mới là compiler chỉ ra chỗ còn thiếu.","A `union(enum)` holds one of several kinds of data and remembers which, unlike a C `union`. `switch` makes you handle every kind; add a new one and the compiler points to what is missing.",[["const std = @import(\"std\");\n\nconst Shape = union(enum) {\n    square: f64,\n    rect: struct { w: f64, h: f64 },\n    empty,\n\n    fn area(self: Shape) f64 {\n        return switch (self) {\n            .square => |side| side * side,\n            .rect => |r| r.w * r.h,\n            .empty => 0,\n        };\n    }\n};\n\npub fn main() void {\n    const shapes = [_]Shape{ .{ .square = 3 }, .{ .rect = .{ .w = 2, .h = 5 } }, .empty };\n    var total: f64 = 0;\n    for (shapes) |s| total += s.area();\n    std.debug.print(\"{d} {s}\\n\", .{ total, @tagName(shapes[1]) });\n}","19 rect"]]],
      ["Hàm generic với comptime","Generic functions with comptime","Zig không có cú pháp riêng cho generic: kiểu chỉ là một tham số biết lúc biên dịch. Hàm trả về kiểu chính là cách viết `Stack(T)`. Kích thước mảng cũng truyền vào được.","Zig has no special syntax for generics: a type is just a parameter known at compile time. A function that returns a type is how you write `Stack(T)`. Array sizes can be passed the same way.",[["const std = @import(\"std\");\n\nfn Stack(comptime T: type, comptime max: usize) type {\n    return struct {\n        items: [max]T = undefined,\n        len: usize = 0,\n\n        const Self = @This();\n\n        fn push(self: *Self, item: T) error{Full}!void {\n            if (self.len == max) return error.Full;\n            self.items[self.len] = item;\n            self.len += 1;\n        }\n        fn pop(self: *Self) ?T {\n            if (self.len == 0) return null;\n            self.len -= 1;\n            return self.items[self.len];\n        }\n    };\n}\n\npub fn main() !void {\n    var s = Stack(u8, 2){};\n    try s.push('a');\n    try s.push('b');\n    s.push('c') catch |err| std.debug.print(\"{s}\\n\", .{@errorName(err)});\n    while (s.pop()) |c| std.debug.print(\"{c} \", .{c});\n    std.debug.print(\"\\n\", .{});\n}","Full\nb a"]]],
      ["Tràn số do bạn chọn cách xử lý","You choose how overflow behaves","Dấu `+` thường sẽ dừng chương trình khi tràn trong bản Debug và ReleaseSafe. Muốn quay vòng thì viết `+%`, muốn dừng ở mức tối đa thì `+|`. Đổi kiểu bằng `std.math.cast` trả về `null` khi không vừa.","Plain `+` stops the program on overflow in Debug and ReleaseSafe builds. Write `+%` to wrap around or `+|` to stop at the maximum. Converting with `std.math.cast` gives `null` when the value doesn't fit.",[["const std = @import(\"std\");\n\npub fn main() void {\n    const x: u8 = 250;\n    std.debug.print(\"{d} {d}\\n\", .{ x +% 10, x +| 10 });\n\n    const sum = @addWithOverflow(x, 10);\n    std.debug.print(\"{d} overflow={d}\\n\", .{ sum[0], sum[1] });\n\n    const big: i32 = 300;\n    std.debug.print(\"{?d}\\n\", .{std.math.cast(u8, big)});\n}","4 255\n4 overflow=1\nnull"]]]
    ]]
];
