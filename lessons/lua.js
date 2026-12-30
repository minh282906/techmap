LESSONS["lua"] = [
    ["Cú pháp và kiểu dữ liệu", "Syntax and types", [
      ["Chạy Lua", "Running Lua",
        "Lua nhỏ, nhanh, sinh ra để nhúng vào chương trình khác: Roblox, Neovim, Nginx, nhiều game engine. Bản chuẩn viết bằng C, LuaJIT nhanh hơn nhiều nhưng dừng ở cú pháp gần Lua 5.1. Chú thích bắt đầu bằng `--`.",
        "Lua is small, fast and made for embedding in other programs: Roblox, Neovim, Nginx and many game engines. The standard version is written in C; LuaJIT is far faster but stays close to Lua 5.1 syntax. Comments start with `--`.",
        [[`local name = "Lua"
print("Hello " .. name)
print(_VERSION)`, `Hello Lua
Lua 5.4`]]],
      ["Biến và kiểu", "Variables and types",
        "Luôn viết `local`, quên thì biến thành toàn cục và rất khó tìm lỗi. Có 8 kiểu: `nil`, `boolean`, `number`, `string`, `table`, `function`, `userdata`, `thread`. Chỉ `nil` và `false` là sai, `0` là đúng.",
        "Always write `local`; without it a variable is global and bugs get hard to trace. There are 8 types: `nil`, `boolean`, `number`, `string`, `table`, `function`, `userdata` and `thread`. Only `nil` and `false` are falsy, so `0` is true.",
        [[`local a, b = 7, 2
print(a / b, a // b, a % b, a ^ b)
print(type(nil), type(3.5), type({}), type(print))
print(0 and "zero is true", nil or "default", not nil)
print(a ~= b, tonumber("42") + 1, tostring(5) .. "x")`, `3.5	3	1	49.0
nil	number	table	function
zero is true	default	true
true	43	5x`]]],
      ["Chuỗi", "Strings",
        "Chuỗi bất biến, nối bằng `..`, độ dài lấy bằng `#`. Vị trí đếm từ 1. Lua dùng pattern riêng, đơn giản hơn regex, với `%` làm ký tự escape.",
        "Strings are immutable, joined with `..`, and their length is `#`. Positions start at 1. Lua has its own patterns, simpler than regex, with `%` as the escape character.",
        [[`local s = "tokyo"
print(#s, s:upper(), s:sub(1, 3), s:sub(-1))
print(s:find("ky"), s:rep(2, "-"))
print(string.format("%05.1f|%03d", 3.14159, 7))
print(("2026-12-30"):match("(%d+)-(%d+)"))
print((("a b c"):gsub(" ", "_")))`, `5	TOKYO	tok	o
3	tokyo-tokyo
003.1|007
2026	12
a_b_c`]]]
    ]],
    ["Điều kiện, vòng lặp, hàm", "Conditions, loops, functions", [
      ["if và vòng lặp", "if and loops",
        "Khối kết thúc bằng `end`. `for` số gồm cả giá trị cuối. Lua không có `continue`, thường thay bằng `goto continue`. `repeat ... until` chạy ít nhất một lần.",
        "Blocks finish with `end`. A numeric `for` includes its final value. Lua has no `continue`; `goto continue` is the usual substitute. `repeat ... until` runs at least once.",
        [[`local score = 72
if score >= 80 then
  print("A")
elseif score >= 65 then
  print("B")
else
  print("C")
end

for i = 1, 5 do
  if i % 2 == 0 then goto continue end
  io.write(i, " ")
  ::continue::
end
for i = 10, 1, -4 do io.write(i, " ") end

local n, steps = 27, 0
while n ~= 1 do
  n = n % 2 == 0 and n // 2 or 3 * n + 1
  steps = steps + 1
end
print(steps)`, `B
1 3 5 10 6 2 111`]]],
      ["Hàm", "Functions",
        "Hàm là giá trị, trả về được nhiều kết quả. Thiếu tham số thì nhận `nil`, thừa thì bỏ qua. `...` gom tham số tùy ý.",
        "Functions are values and can return several results. Missing arguments become `nil` and extras are dropped. `...` collects any number of arguments.",
        [[`local function minmax(first, ...)
  local lo, hi = first, first
  for _, v in ipairs({...}) do
    lo, hi = math.min(lo, v), math.max(hi, v)
  end
  return lo, hi
end
print(minmax(3, 9, 4))

local function counter()
  local n = 0
  return function() n = n + 1; return n end
end
local next_id = counter()
next_id()
print(next_id())

local function greet(name, prefix)
  prefix = prefix or "Hi"
  return prefix .. " " .. name
end
print(greet("An"), greet("Binh", "Yo"))`, `3	9
2
Hi An	Yo Binh`]]],
      ["Closure và iterator riêng","Closures and your own iterators","Hàm nhớ các biến bao quanh nó, nên giữ được trạng thái mà không cần class. `for ... in` chỉ cần một hàm trả về giá trị tiếp theo, và dừng khi nhận `nil`.","A function remembers the variables around it, so it can keep state without a class. `for ... in` just needs a function that returns the next value and stops at `nil`.",[["local function counter()\n  local n = 0\n  return function() n = n + 1; return n end\nend\nlocal a, b = counter(), counter()\na(); a()\nprint(a(), b())\n\nlocal function range(from, to, step)\n  local i = from - step\n  return function()\n    i = i + step\n    if i <= to then return i end\n  end\nend\nlocal out = {}\nfor i in range(1, 10, 4) do out[#out + 1] = i end\nprint(table.concat(out, \" \"))","3\t1\n1 5 9"]]]
    ]],
    ["Table", "Tables", [
      ["Table làm mảng", "Tables as arrays",
        "`table` là cấu trúc dữ liệu duy nhất. Dùng làm mảng thì chỉ số bắt đầu từ 1. Đừng để `nil` ở giữa mảng vì `#` sẽ cho kết quả không chắc chắn.",
        "`table` is the only data structure. As an array it starts at index 1. Don't leave `nil` in the middle, because `#` becomes unreliable.",
        [[`local list = {3, 1, 2}
table.insert(list, 5)
table.insert(list, 1, 0)
table.remove(list, 2)
table.sort(list, function(a, b) return a > b end)
print(#list, list[1], table.concat(list, ","))
for i, v in ipairs(list) do io.write(i, ":", v, " ") end
print()
print(table.unpack(list, 1, 2))`, `4	5	5,2,1,0
1:5 2:2 3:1 4:0 
5	2`]]],
      ["Table làm map", "Tables as maps",
        "`t.name` là viết gọn của `t[\"name\"]`. Gán `nil` để xóa khóa. `pairs` duyệt mọi khóa nhưng không theo thứ tự nào. Gán table là chép tham chiếu.",
        "`t.name` is short for `t[\"name\"]`. Assign `nil` to delete a key. `pairs` walks every key in no particular order. Assigning a table copies the reference.",
        [[`local user = {name = "An", age = 20, ["home city"] = "Hue"}
user.age = nil
user.tags = {"dev"}
print(user.name, user["home city"], user.phone, user.tags[1])

local same = user
same.name = "Binh"
print(user.name)

local count, words = {}, {}
for w in ("to be or not to be"):gmatch("%a+") do
  if not count[w] then words[#words + 1] = w end
  count[w] = (count[w] or 0) + 1
end
for _, w in ipairs(words) do io.write(w, "=", count[w], " ") end
print()`, `An	Hue	nil	dev
Binh
to=2 be=2 or=1 not=1`]]],
      ["Metatable", "Metatables",
        "Metatable thay đổi cách table phản ứng với phép cộng, so sánh, in ra, hay đọc khóa không có. `__index` là nơi tìm tiếp khi thiếu khóa, và là nền tảng của class.",
        "A metatable changes how a table reacts to addition, comparison, printing or a missing key. `__index` is where lookup continues when a key is absent, and it is the basis of classes.",
        [[`local Vec = {}
Vec.__index = Vec
Vec.__add = function(a, b) return Vec.new(a.x + b.x, a.y + b.y) end
Vec.__eq = function(a, b) return a.x == b.x and a.y == b.y end
Vec.__tostring = function(v) return "(" .. v.x .. ", " .. v.y .. ")" end
function Vec.new(x, y) return setmetatable({x = x, y = y}, Vec) end

print(tostring(Vec.new(1, 2) + Vec.new(3, 4)), Vec.new(1, 1) == Vec.new(1, 1))

local defaults = setmetatable({}, {__index = function(_, key) return "no " .. key end})
print(defaults.color)`, `(4, 6)	true
no color`]]],
      ["Class và kế thừa", "Classes and inheritance",
        "Lua không có từ khóa class, dựng bằng table và metatable. Dấu hai chấm `obj:method()` tự truyền `self`; viết nhầm thành dấu chấm là lỗi rất hay gặp.",
        "Lua has no class keyword; you build classes from tables and metatables. The colon in `obj:method()` passes `self` automatically, and writing a dot by mistake is a very common bug.",
        [[`local Animal = {}
Animal.__index = Animal
function Animal.new(name) return setmetatable({name = name}, Animal) end
function Animal:speak() return self.name .. ": ..." end

local Dog = setmetatable({}, {__index = Animal})
Dog.__index = Dog
function Dog.new(name) return setmetatable(Animal.new(name), Dog) end
function Dog:speak() return Animal.speak(self) .. " woof" end

print(Animal.new("Cat"):speak())
print(Dog.new("Rex"):speak())`, `Cat: ...
Rex: ... woof`]]],
      ["Sắp xếp, ghép, tách","Sorting, joining, splitting","Thư viện của Lua rất nhỏ nên hay phải tự viết hàm ngắn, như hàm `split` này. `table.concat` ghép nhanh hơn hẳn nối `..` trong vòng lặp. Hàm so sánh của `table.sort` phải trả về `false` khi hai phần tử bằng nhau.","Lua's library is tiny, so short helpers like this `split` are common. `table.concat` is far faster than `..` in a loop. A `table.sort` comparison must return `false` for equal items.",[["local function split(text, sep)\n  local parts = {}\n  for part in (text .. sep):gmatch(\"(.-)\" .. sep:gsub(\"%p\", \"%%%0\")) do\n    parts[#parts + 1] = part\n  end\n  return parts\nend\n\nlocal names = split(\"Chi,An,Binh\", \",\")\ntable.sort(names)\nprint(table.concat(names, \" < \"), #names)\n\nlocal count = { pen = 3, book = 7, cup = 3 }\nlocal keys = {}\nfor k in pairs(count) do keys[#keys + 1] = k end\ntable.sort(keys, function(a, b)\n  if count[a] ~= count[b] then return count[a] > count[b] end\n  return a < b\nend)\nprint(table.concat(keys, \" \"))","An < Binh < Chi\t3\nbook cup pen"]]],
      ["Bẫy của table và #","Traps with tables and #","Đặt `nil` vào giữa mảng tạo ra lỗ hổng, khi đó `#` có thể trả về độ dài bất kỳ. Xóa phần tử thì dùng `table.remove`. Xóa nhiều phần tử khi đang duyệt thì đi từ cuối về đầu. Gán table là dùng chung, không phải chép.","Putting `nil` in the middle of an array makes a hole, and `#` may then return any border. Use `table.remove` to delete. To delete several while looping, walk from the end. Assigning a table shares it; it is not a copy.",[["local t = { 2, 4, 5, 6, 8 }\nfor i = #t, 1, -1 do\n  if t[i] % 2 == 0 then table.remove(t, i) end\nend\nprint(#t, t[1])\n\nlocal a = { 1, 2 }\nlocal same, copy = a, { table.unpack(a) }\na[1] = 99\nprint(same[1], copy[1])","1\t5\n99\t1"]]]
    ]],
    ["Lỗi, coroutine, module", "Errors, coroutines, modules", [
      ["Xử lý lỗi", "Error handling",
        "Quy ước là trả về `nil` kèm thông báo khi thất bại. `error` ném lỗi, `pcall` gọi hàm và bắt lỗi. `assert` ném lỗi khi giá trị là sai.",
        "The convention is to return `nil` plus a message on failure. `error` raises, and `pcall` calls a function and catches. `assert` raises when its value is falsy.",
        [[`local function port(text)
  local n = tonumber(text)
  if not n then return nil, "not a number: " .. text end
  if n > 65535 then error({code = "RANGE", value = n}) end
  return n
end
print(port("80"))
print(port("x"))

local ok, err = pcall(port, "99999")
print(ok, err.code, err.value)
print(select(2, pcall(function() error("boom", 0) end)))`, `80
nil	not a number: x
false	RANGE	99999
boom`]]],
      ["Coroutine", "Coroutines",
        "Coroutine là hàm tạm dừng được bằng `yield` và chạy tiếp bằng `resume`. Chúng chạy luân phiên trên một thread, không song song. Game dùng chúng để viết kịch bản kéo dài qua nhiều khung hình.",
        "A coroutine is a function that pauses with `yield` and continues with `resume`. They take turns on one thread and don't run in parallel. Games use them for scripts that span many frames.",
        [[`local function range(n)
  return coroutine.wrap(function()
    for i = 1, n do coroutine.yield(i * i) end
  end)
end
for v in range(4) do io.write(v, " ") end
print()

local co = coroutine.create(function(a)
  local b = coroutine.yield(a + 1)
  return a + b
end)
print(coroutine.resume(co, 10))
print(coroutine.resume(co, 5))
print(coroutine.status(co))`, `1 4 9 16 
true	11
true	15
dead`]]],
      ["Module", "Modules",
        "Module là file trả về một table, nạp bằng `require` và chỉ chạy một lần. LuaRocks là trình quản lý thư viện.",
        "A module is a file returning a table; `require` loads it and runs it only once. LuaRocks is the package manager.",
        [[`-- geometry.lua
local M = {}
local function check(n) assert(n > 0, "must be positive") end   -- private

function M.area(w, h)
  check(w)
  return w * h
end
return M

-- main.lua
local geometry = require("geometry")
print(geometry.area(2, 3))`, ""]]],
      ["Script Roblox", "A Roblox script",
        "Roblox dùng Luau, biến thể của Lua có thêm kiểu. Code chạy theo sự kiện. Việc quan trọng như cộng điểm phải làm ở server, vì client có thể bị can thiệp.",
        "Roblox uses Luau, a Lua variant with types. Code reacts to events. Important actions such as awarding points must run on the server, because clients can be tampered with.",
        [[`local Players = game:GetService("Players")
local coin = script.Parent

coin.Touched:Connect(function(hit)
    local player = Players:GetPlayerFromCharacter(hit.Parent)
    if not player then return end
    player.leaderstats.Coins.Value += 1
    coin:Destroy()
end)`, ""]]],
      ["Cấu hình Neovim", "Configuring Neovim",
        "Neovim đọc cấu hình từ `init.lua`. API nằm trong bảng `vim`.",
        "Neovim reads its configuration from `init.lua`. The API lives in the `vim` table.",
        [[`vim.opt.number = true
vim.opt.expandtab = true
vim.opt.shiftwidth = 2
vim.g.mapleader = " "

vim.keymap.set("n", "<leader>w", "<cmd>write<cr>", { desc = "Save file" })

vim.api.nvim_create_autocmd("TextYankPost", {
  callback = function() vim.hl.on_yank() end,
})`, ""]]]
    ]]
];
