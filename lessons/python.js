LESSONS["python"] = [
    ["Cú pháp, biến, kiểu dữ liệu", "Syntax, variables, types", [
      ["Chạy code Python", "Running Python",
        "Lưu code vào file `.py` rồi chạy bằng `python ten_file.py`. Gõ `python` không kèm file sẽ mở REPL, nơi từng dòng được chạy ngay. Khối lệnh được xác định bằng thụt lề (quy ước 4 dấu cách), không dùng dấu ngoặc nhọn. Dấu `#` mở đầu chú thích.",
        "Save code in a `.py` file and run it with `python file_name.py`. Typing `python` alone opens the REPL, which runs each line immediately. Blocks are defined by indentation (4 spaces by convention), not braces. `#` starts a comment.",
        [[`total = 0
for i in range(3):
    total += i      # inside the loop
print("total:", total)`, `total: 3`]]],
      ["Biến và kiểu động", "Variables and dynamic typing",
        "Không cần khai báo kiểu. Biến chỉ là một cái tên trỏ tới object, còn kiểu thuộc về object, nên một tên có thể trỏ sang object kiểu khác. Python vẫn là strong typing: cộng `str` với `int` sẽ báo `TypeError` chứ không tự ép kiểu.",
        "No type declarations. A variable is just a name pointing to an object, and the type belongs to the object, so a name can later point to another type. Python is still strongly typed: adding `str` to `int` raises `TypeError` instead of converting silently.",
        [[`x = 10
print(type(x))
x = "ten"
print(type(x))

a, b = 1, 2
a, b = b, a
print(a, b)`, `<class 'int'>
<class 'str'>
2 1`]]],
      ["Số và phép tính", "Numbers and arithmetic",
        "`int` lớn tùy ý, không bị tràn. `float` là số thực 64 bit nên có sai số làm tròn. `/` luôn trả về `float`, `//` chia lấy phần nguyên, `%` lấy dư, `**` là lũy thừa. Tính tiền thì dùng `decimal.Decimal`.",
        "`int` has arbitrary size and never overflows. `float` is 64-bit, so rounding errors exist. `/` always returns `float`, `//` floors, `%` is the remainder and `**` is power. For money use `decimal.Decimal`.",
        [[`print(7 / 2, 7 // 2, 7 % 2, 2 ** 100)
print(0.1 + 0.2)
print(round(3.14159, 2))

from decimal import Decimal
print(Decimal("0.1") + Decimal("0.2"))`, `3.5 3 1 1267650600228229401496703205376
0.30000000000000004
3.14
0.3`]]],
      ["Chuỗi và f-string", "Strings and f-strings",
        "Chuỗi là Unicode và không sửa được tại chỗ: mọi phương thức đều trả về chuỗi mới. f-string chèn biểu thức vào chuỗi, phần sau dấu `:` là định dạng.",
        "Strings are Unicode and immutable: every method returns a new string. An f-string embeds expressions, and the part after `:` is the format.",
        [[`name = "  Ada Lovelace "
print(name.strip().upper())
print(name.split())
print("-".join(["a", "b", "c"]))

price = 1234.5
print(f"{price:,.2f} | {price:>10} | {0.256:.1%}")
print("Python"[0], "Python"[-1], "Python"[0:3], "Python"[::-1])`, `ADA LOVELACE
['Ada', 'Lovelace']
a-b-c
1,234.50 |     1234.5 | 25.6%
P n Pyt nohtyP`]]],
      ["bool, None và so sánh", "bool, None and comparison",
        "`==` so sánh giá trị, `is` so sánh xem có phải cùng một object. Chỉ dùng `is` với `None`. Các giá trị `0`, `\"\"`, `[]`, `{}`, `None` được coi là sai trong điều kiện.",
        "`==` compares values and `is` checks for the same object. Use `is` only with `None`. The values `0`, `\"\"`, `[]`, `{}` and `None` count as false in conditions.",
        [[`a = [1, 2]
b = [1, 2]
print(a == b, a is b)

result = None
print(result is None)
print(bool(0), bool(""), bool([]), bool("0"))
print(1 < 5 <= 10)`, `True False
True
False False False True
True`]]],
      ["Nhập dữ liệu và ép kiểu", "Input and conversion",
        "`input()` luôn trả về `str`, muốn tính toán phải ép kiểu. Chuỗi không hợp lệ gây `ValueError`.",
        "`input()` always returns `str`, so convert it before calculating. An invalid string raises `ValueError`.",
        [[`age = int(input("Age: "))
print(age + 1)`, ""],
        [`print(int("42"), float("3.5"), str(99) + "!")
print(int("ff", 16), bin(10))
print(list("abc"))`, `42 3.5 99!
255 0b1010
['a', 'b', 'c']`]]]
    ]],
    ["Điều kiện và vòng lặp", "Conditions and loops", [
      ["if, elif, else", "if, elif, else",
        "Python kiểm tra từ trên xuống và chỉ chạy nhánh đúng đầu tiên. Nối điều kiện bằng `and`, `or`, `not`. Dạng viết gọn một dòng là `A if điều_kiện else B`.",
        "Python checks from the top and runs only the first true branch. Combine conditions with `and`, `or` and `not`. The one-line form is `A if condition else B`.",
        [[`score = 72
if score >= 80:
    grade = "A"
elif score >= 65:
    grade = "B"
else:
    grade = "C"
print(grade)

status = "pass" if score >= 50 else "fail"
print(status)`, `B
pass`]]],
      ["match, case", "match, case",
        "Có từ Python 3.10. `match` so khớp theo cấu trúc dữ liệu và lấy luôn giá trị bên trong ra biến, mạnh hơn `switch` ở nhiều ngôn ngữ. `_` khớp mọi trường hợp còn lại.",
        "Available since Python 3.10. `match` matches the shape of data and binds inner values to names, which goes beyond `switch` in many languages. `_` matches anything left.",
        [[`def handle(event):
    match event:
        case {"type": "click", "x": x, "y": y}:
            return f"click at {x},{y}"
        case ["move", *steps]:
            return f"{len(steps)} steps"
        case _:
            return "unknown"

print(handle({"type": "click", "x": 3, "y": 4}))
print(handle(["move", 1, 2, 3]))
print(handle(42))`, `click at 3,4
3 steps
unknown`]]],
      ["for và range", "for and range",
        "`for` duyệt qua từng phần tử của một iterable: list, chuỗi, dict, file. Python không có kiểu `for (int i = 0; i < n; i++)`; cần chỉ số thì dùng `range(bắt_đầu, kết_thúc, bước)`, không gồm số kết thúc.",
        "`for` walks through the items of an iterable: lists, strings, dicts, files. There is no `for (int i = 0; i < n; i++)`; when you need indices use `range(start, stop, step)`, which excludes stop.",
        [[`for i in range(3):
    print(i, end=" ")
print()

for i in range(10, 0, -3):
    print(i, end=" ")
print()

for ch in "abc":
    print(ch, end=" ")`, `0 1 2 
10 7 4 1 
a b c`]]],
      ["enumerate và zip", "enumerate and zip",
        "Cần cả chỉ số lẫn giá trị thì dùng `enumerate`, đừng viết `range(len(x))`. `zip` duyệt song song nhiều dãy và dừng ở dãy ngắn nhất; thêm `strict=True` để báo lỗi khi độ dài lệch nhau.",
        "For both index and value use `enumerate` rather than `range(len(x))`. `zip` walks several sequences together and stops at the shortest; add `strict=True` to raise an error when lengths differ.",
        [[`names = ["An", "Binh", "Chi"]
scores = [8, 9, 7]

for i, name in enumerate(names, start=1):
    print(i, name)

for name, score in zip(names, scores, strict=True):
    print(name, score)`, `1 An
2 Binh
3 Chi
An 8
Binh 9
Chi 7`]]],
      ["while, break, continue", "while, break, continue",
        "`while` lặp khi điều kiện còn đúng, hợp khi chưa biết trước số lần. `break` thoát vòng lặp, `continue` bỏ qua lượt hiện tại. Vòng lặp có thể có `else`, chỉ chạy khi không gặp `break`.",
        "`while` repeats as long as its condition holds, which suits an unknown number of rounds. `break` leaves the loop and `continue` skips the current round. A loop may have an `else` that runs only if no `break` happened.",
        [[`n = 27
steps = 0
while n != 1:
    n = n // 2 if n % 2 == 0 else 3 * n + 1
    steps += 1
print("steps:", steps)

for d in range(2, 13):
    if 13 % d == 0:
        print("composite")
        break
else:
    print("13 is prime")`, `steps: 111
13 is prime`]]]
    ]],
    ["Cấu trúc dữ liệu", "Data structures", [
      ["list", "list",
        "Dãy có thứ tự, sửa được, chứa được nhiều kiểu. Truy cập theo chỉ số và `append` cuối dãy rất nhanh, còn chèn đầu hoặc tìm bằng `in` phải duyệt qua các phần tử. Cần thêm bớt hai đầu thì dùng `collections.deque`.",
        "An ordered, mutable sequence of any types. Indexing and `append` are fast, while inserting at the front or searching with `in` walks the items. For work at both ends use `collections.deque`.",
        [[`nums = [5, 2, 9]
nums.append(7)
nums.insert(0, 1)
nums.remove(9)
print(nums, len(nums))

print(sorted(nums), nums)
nums.sort(reverse=True)
print(nums)
last = nums.pop()
print(last, nums)`, `[1, 5, 2, 7] 4
[1, 2, 5, 7] [1, 5, 2, 7]
[7, 5, 2, 1]
1 [7, 5, 2]`]]],
      ["Slicing", "Slicing",
        "Cú pháp `[đầu:cuối:bước]` lấy ra một đoạn, không gồm vị trí cuối. Chỉ số âm đếm từ cuối. Slicing tạo list mới nên `a[:]` là một bản sao nông.",
        "`[start:stop:step]` takes a section and excludes stop. Negative indices count from the end. Slicing builds a new list, so `a[:]` is a shallow copy.",
        [[`a = [0, 1, 2, 3, 4, 5]
print(a[1:4], a[:2], a[-2:], a[::2])
a[1:3] = [10, 20, 30]
print(a)`, `[1, 2, 3] [0, 1] [4, 5] [0, 2, 4]
[0, 10, 20, 30, 3, 4, 5]`]]],
      ["tuple", "tuple",
        "Giống list nhưng không sửa được sau khi tạo, nên dùng làm khóa của dict được. Hợp với nhóm giá trị cố định như tọa độ, hoặc để hàm trả về nhiều giá trị. Tuple một phần tử phải có dấu phẩy: `(1,)`.",
        "Like a list but fixed once created, so it can be a dict key. Good for fixed groups such as coordinates, or for returning several values. A one-item tuple needs the comma: `(1,)`.",
        [[`point = (3, 4)
x, y = point
first, *rest = [1, 2, 3, 4]
print(x, y, first, rest)

try:
    point[0] = 9
except TypeError as e:
    print(e)`, `3 4 1 [2, 3, 4]
'tuple' object does not support item assignment`]]],
      ["dict", "dict",
        "Ánh xạ khóa sang giá trị bằng hash table, tra cứu trung bình O(1). Khóa phải hashable (chuỗi, số, tuple). Thứ tự chèn được giữ nguyên. Dùng `get` khi khóa có thể không tồn tại.",
        "Maps keys to values with a hash table, with O(1) average lookup. Keys must be hashable (strings, numbers, tuples). Insertion order is kept. Use `get` when a key may be missing.",
        [[`user = {"name": "An", "age": 20}
user["city"] = "Hue"
print(user["name"], user.get("email", "n/a"))

for key, value in user.items():
    print(key, "=", value)

print("age" in user, {**user, "age": 21})`, `An n/a
name = An
age = 20
city = Hue
True {'name': 'An', 'age': 21, 'city': 'Hue'}`]]],
      ["set", "set",
        "Tập hợp không trùng, không có thứ tự. Kiểm tra `in` trung bình O(1), nhanh hơn list nhiều khi dữ liệu lớn. Hỗ trợ hợp, giao, hiệu. Set rỗng là `set()`, vì `{}` là dict rỗng.",
        "An unordered collection without duplicates. `in` is O(1) on average, far faster than a list on large data. Supports union, intersection and difference. The empty set is `set()`, since `{}` is an empty dict.",
        [[`a = {1, 2, 3}
b = {3, 4}
print(a | b, a & b, a - b)
print(len(set([1, 1, 2, 2, 3])))
print(2 in a)`, `{1, 2, 3, 4} {3} {1, 2}
3
True`]]],
      ["Comprehension", "Comprehensions",
        "Tạo list, dict, set trong một biểu thức: biến đổi, rồi vòng lặp, rồi điều kiện lọc. Khi cần hơn một vòng lặp và một điều kiện thì viết `for` thường cho dễ đọc.",
        "Build a list, dict or set in one expression: transform, then loop, then filter. Beyond one loop and one condition, a plain `for` reads better.",
        [[`print([n * n for n in range(6) if n % 2 == 0])
print({w: len(w) for w in ["go", "rust"]})
print({n % 3 for n in range(10)})`, `[0, 4, 16]
{'go': 2, 'rust': 4}
{0, 1, 2}`]]],
      ["Tham chiếu và sao chép", "References and copying",
        "Gán `b = a` không sao chép: cả hai tên trỏ tới cùng object. `copy()` chỉ sao chép lớp ngoài, các list lồng bên trong vẫn dùng chung. Cần tách hẳn thì dùng `copy.deepcopy`.",
        "`b = a` copies nothing: both names point to the same object. `copy()` copies only the outer layer, so nested lists stay shared. For full separation use `copy.deepcopy`.",
        [[`import copy

a = [1, [2, 3]]
b = a
c = a.copy()
d = copy.deepcopy(a)
a[0] = 99
a[1].append(4)
print(b)
print(c)
print(d)`, `[99, [2, 3, 4]]
[1, [2, 3, 4]]
[1, [2, 3]]`]]],
      ["Counter, defaultdict, deque","Counter, defaultdict, deque","Module `collections` có sẵn những thứ hay phải tự viết. `Counter` đếm, `defaultdict` tự tạo giá trị ban đầu cho khóa mới, `deque` thêm và bớt ở cả hai đầu đều nhanh, còn `list.pop(0)` phải dời cả danh sách.","The `collections` module has what people often write by hand. `Counter` counts, `defaultdict` creates a starting value for new keys, and `deque` is fast at both ends, while `list.pop(0)` shifts the whole list.",[["from collections import Counter, defaultdict, deque\n\nprint(Counter(\"banana\").most_common(2))\n\nlines = defaultdict(list)\nfor city, line in [(\"Tokyo\", \"Yamanote\"), (\"Osaka\", \"Midosuji\"), (\"Tokyo\", \"Chuo\")]:\n    lines[city].append(line)\nprint(dict(lines))\n\nlast_three = deque(maxlen=3)\nfor n in range(6):\n    last_three.append(n)\nprint(last_three)\nprint(last_three.popleft(), len(last_three))","[('a', 3), ('n', 2)]\n{'Tokyo': ['Yamanote', 'Chuo'], 'Osaka': ['Midosuji']}\ndeque([3, 4, 5], maxlen=3)\n3 2"]]],
      ["heapq và bisect","heapq and bisect","`heapq` biến một list thành hàng đợi ưu tiên, luôn lấy ra phần tử nhỏ nhất. `bisect` tìm nhị phân trong list đã sắp xếp. Cả hai làm việc trên list thường, không phải kiểu dữ liệu mới.","`heapq` turns a list into a priority queue that always gives the smallest item. `bisect` does binary search in a sorted list. Both work on plain lists, not on a new type.",[["import heapq\nfrom bisect import bisect_left, insort\n\njobs = []\nheapq.heappush(jobs, (3, \"report\"))\nheapq.heappush(jobs, (1, \"fix server\"))\nheapq.heappush(jobs, (2, \"reply\"))\nprint(heapq.heappop(jobs))\nprint(heapq.nlargest(2, [5, 1, 9, 7]))\n\ndepartures = [600, 720, 845]\ninsort(departures, 700)\nprint(departures, \"next after 710:\", departures[bisect_left(departures, 710)])","(1, 'fix server')\n[9, 7]\n[600, 700, 720, 845] next after 710: 720"]]]
    ]],
    ["Xử lý chuỗi, số, ngày giờ", "Text, numbers and dates", [
      ["Phương thức hay dùng của chuỗi","Useful string methods","Chuỗi không sửa được: mỗi phương thức trả về một chuỗi mới, phải gán lại mới có tác dụng. `strip` cắt khoảng trắng hai đầu, `split` tách, `join` nối, `removeprefix` bỏ phần đầu.","Strings can't be changed: every method returns a new one, so assign the result or nothing happens. `strip` trims both ends, `split` cuts, `join` glues, `removeprefix` drops a known start.",[["raw = \"  An, Binh ,Chi  \"\nnames = [n.strip() for n in raw.split(\",\")]\nprint(names, \" | \".join(names))\n\nurl = \"https://example.com/a.png\"\nprint(url.removeprefix(\"https://\"), url.endswith((\".png\", \".jpg\")))\nprint(\"a-b-c\".partition(\"-\"), \"x\".zfill(3), \"Hà Nội\".upper())\n\ns = \"level\"\nprint(s == s[::-1], s.count(\"e\"), s.find(\"z\"))","['An', 'Binh', 'Chi'] An | Binh | Chi\nexample.com/a.png True\n('a', '-', 'b-c') 00x HÀ NỘI\nTrue 2 -1"]]],
      ["Biểu thức chính quy","Regular expressions","Dùng `re` khi cần tìm theo mẫu chứ không phải một chuỗi cố định. Viết mẫu trong `r\"...\"` để dấu `\\` giữ nguyên. Đặt tên nhóm bằng `(?P<ten>...)` cho dễ đọc. Chỉ cần tìm một đoạn cố định thì `in` gọn và nhanh hơn.","Use `re` to search for a pattern rather than fixed text. Write patterns as `r\"...\"` so `\\` stays as is. Name groups with `(?P<name>...)` for readability. For fixed text, `in` is simpler and faster.",[["import re\n\nlog = \"09:15 ERROR disk full\\n09:17 INFO ok\\n09:20 ERROR no network\"\npattern = re.compile(r\"(?P<time>\\d\\d:\\d\\d) ERROR (?P<text>.+)\")\nfor m in pattern.finditer(log):\n    print(m[\"time\"], \"->\", m[\"text\"])\n\nprint(re.sub(r\"\\s+\", \" \", \"too    many   spaces\"))\nprint(bool(re.fullmatch(r\"\\d{4}-\\d{2}-\\d{2}\", \"2026-12-31\")))","09:15 -> disk full\n09:20 -> no network\ntoo many spaces\nTrue"]]],
      ["Ngày giờ và múi giờ","Dates, times and time zones","Luôn gắn múi giờ cho thời điểm: lưu bằng UTC, chỉ đổi sang giờ địa phương khi hiện ra. `datetime.now()` không kèm múi giờ là nguồn lỗi quen thuộc khi máy chủ ở nước khác. Trên Windows, `zoneinfo` cần thêm gói `tzdata`.","Always attach a time zone: store UTC and convert to local time only for display. `datetime.now()` without a zone is a classic bug when the server is in another country. On Windows, `zoneinfo` also needs the `tzdata` package.",[["from datetime import date, datetime, timedelta, timezone\n\nhanoi = timezone(timedelta(hours=7))\nstart = datetime(2026, 12, 31, 17, 0, tzinfo=timezone.utc)\nprint(start.astimezone(hanoi).strftime(\"%d/%m/%Y %H:%M\"))\nprint(start.isoformat())\n\nprint((date(2027, 2, 6) - date(2026, 12, 31)).days, \"days\")\nprint(datetime.fromisoformat(\"2026-12-31T08:30:00+07:00\") < start)","01/01/2027 00:00\n2026-12-31T17:00:00+00:00\n37 days\nTrue"]]],
      ["Decimal và Fraction","Decimal and Fraction","`float` không lưu đúng được `0.1`, nên cộng tiền bằng `float` sẽ lệch dần. Dùng `Decimal` cho tiền, và tạo nó từ chuỗi, không từ số thực. `Fraction` giữ phân số chính xác. Số nguyên của Python lớn bao nhiêu cũng được.","`float` can't store `0.1` exactly, so adding money with it slowly drifts. Use `Decimal` for money and build it from a string, not a float. `Fraction` keeps exact fractions. Python integers can be as large as you like.",[["from decimal import ROUND_HALF_UP, Decimal\nfrom fractions import Fraction\n\nprint(0.1 + 0.2, Decimal(\"0.1\") + Decimal(\"0.2\"))\nprice = Decimal(\"19.995\")\nprint(price.quantize(Decimal(\"0.01\"), rounding=ROUND_HALF_UP))\nprint(Fraction(1, 3) + Fraction(1, 6))\nprint(2 ** 100)","0.30000000000000004 0.3\n20.00\n1/2\n1267650600228229401496703205376"]]]
    ]],
    ["Hàm", "Functions", [
      ["def, tham số, return", "def, parameters, return",
        "Tham số có thể có giá trị mặc định và gọi theo tên. Hàm không có `return` sẽ trả về `None`. Gợi ý kiểu (type hint) giúp editor và công cụ như mypy, pyright bắt lỗi, nhưng Python không kiểm tra lúc chạy.",
        "Parameters can have defaults and be passed by name. A function without `return` returns `None`. Type hints help editors and tools such as mypy and pyright find mistakes, but Python doesn't check them at runtime.",
        [[`def bmi(weight: float, height: float, digits: int = 1) -> float:
    """Body mass index."""
    return round(weight / height ** 2, digits)

print(bmi(60, 1.7))
print(bmi(height=1.7, weight=60, digits=3))`, `20.8
20.761`]]],
      ["Bẫy giá trị mặc định", "The mutable default trap",
        "Giá trị mặc định chỉ được tạo một lần, lúc định nghĩa hàm. Dùng list hay dict làm mặc định thì mọi lần gọi sẽ dùng chung nó. Cách viết đúng là đặt mặc định `None`.",
        "Defaults are created once, when the function is defined. A list or dict default is shared by every call. The right way is to default to `None`.",
        [[`def bad(item, box=[]):
    box.append(item)
    return box

def good(item, box=None):
    box = [] if box is None else box
    box.append(item)
    return box

print(bad(1), bad(2))
print(good(1), good(2))`, `[1, 2] [1, 2]
[1] [2]`]]],
      ["*args, **kwargs", "*args, **kwargs",
        "`*args` gom tham số vị trí thành tuple, `**kwargs` gom tham số theo tên thành dict. Lúc gọi hàm, `*` và `**` làm ngược lại: bung list và dict ra thành tham số.",
        "`*args` gathers positional arguments in a tuple and `**kwargs` gathers named ones in a dict. At the call site `*` and `**` do the reverse and unpack a list or dict into arguments.",
        [[`def show(*args, **kwargs):
    print(args, kwargs)

show(1, 2, color="red")

values = [3, 4]
options = {"size": "L"}
show(*values, **options)`, `(1, 2) {'color': 'red'}
(3, 4) {'size': 'L'}`]]],
      ["lambda và hàm bậc cao", "lambda and higher-order functions",
        "Hàm là object nên truyền đi được. `lambda` là hàm một biểu thức, hay dùng làm `key` khi sắp xếp. Với `map` và `filter`, comprehension thường dễ đọc hơn.",
        "Functions are objects and can be passed around. `lambda` is a one-expression function, often used as a sort `key`. Comprehensions usually read better than `map` and `filter`.",
        [[`people = [("An", 30), ("Binh", 25), ("Chi", 28)]
print(sorted(people, key=lambda p: p[1]))
print(max(people, key=lambda p: p[1]))
print(list(map(str.upper, ["a", "b"])))`, `[('Binh', 25), ('Chi', 28), ('An', 30)]
('An', 30)
['A', 'B']`]]],
      ["Generator", "Generators",
        "Hàm có `yield` trả về từng giá trị một và tạm dừng giữa các lần, nên duyệt được dữ liệu lớn mà không cần nạp hết vào RAM. Một generator chỉ duyệt được một lần.",
        "A function with `yield` hands back one value at a time and pauses in between, so it can walk large data without loading it all into RAM. A generator can be consumed only once.",
        [[`def fib():
    a, b = 0, 1
    while True:
        yield a
        a, b = b, a + b

for n in fib():
    if n > 50:
        break
    print(n, end=" ")
print()
print(sum(n * n for n in range(1_000_000)))`, `0 1 1 2 3 5 8 13 21 34 
333332833333500000`]]],
      ["Decorator", "Decorators",
        "Decorator là hàm nhận một hàm và trả về hàm mới bọc quanh nó, dùng để thêm log, cache, kiểm tra quyền. `@ten` phía trên hàm là cách viết gọn. `functools.wraps` giữ lại tên và docstring gốc.",
        "A decorator takes a function and returns a new one wrapped around it, for logging, caching or access checks. `@name` above a function is shorthand. `functools.wraps` keeps the original name and docstring.",
        [[`from functools import wraps, lru_cache

def log(fn):
    @wraps(fn)
    def inner(*args):
        result = fn(*args)
        print(f"{fn.__name__}{args} -> {result}")
        return result
    return inner

@log
def add(a, b):
    return a + b

add(2, 3)

@lru_cache
def fib(n):
    return n if n < 2 else fib(n - 1) + fib(n - 2)

print(fib(80))`, `add(2, 3) -> 5
23416728348467685`]]],
      ["Đệ quy và lru_cache","Recursion and lru_cache","Hàm gọi lại chính nó cần điều kiện dừng, và Python chỉ cho lồng khoảng 1000 lần. `lru_cache` nhớ kết quả đã tính: Fibonacci viết đệ quy thường mất hàng triệu lần gọi, thêm một dòng này còn vài chục.","A function calling itself needs a stopping condition, and Python allows only about 1000 levels. `lru_cache` remembers results: plain recursive Fibonacci takes millions of calls, and this one line cuts it to a few dozen.",[["from functools import lru_cache\n\ncalls = 0\n\n@lru_cache(maxsize=None)\ndef fib(n):\n    global calls\n    calls += 1\n    return n if n < 2 else fib(n - 1) + fib(n - 2)\n\nprint(fib(80), \"with\", calls, \"calls\")\n\ndef flatten(items):\n    for x in items:\n        if isinstance(x, list):\n            yield from flatten(x)\n        else:\n            yield x\n\nprint(list(flatten([1, [2, [3, 4]], 5])))","23416728348467685 with 81 calls\n[1, 2, 3, 4, 5]"]]],
      ["itertools","itertools","Bộ ghép nối cho vòng lặp: tổ hợp, tích, nối nhiều dãy, chia theo nhóm. Chúng tính tới đâu đưa ra tới đó nên không tốn bộ nhớ. `groupby` chỉ gộp các phần tử đứng cạnh nhau, vì vậy phải sắp xếp trước.","Building blocks for loops: combinations, products, joined sequences, groups. They produce items one at a time, so memory stays low. `groupby` only joins neighbours, so sort first.",[["from itertools import accumulate, chain, combinations, groupby, islice, count, product\n\nprint(list(combinations(\"ABC\", 2)))\nprint(list(product([0, 1], repeat=2)))\nprint(list(accumulate([4, 2, 7])), list(chain([1], [2, 3])))\nprint(list(islice(count(10, 5), 4)))\n\nwords = sorted([\"tea\", \"an\", \"cat\", \"be\"], key=len)\nprint({size: list(group) for size, group in groupby(words, key=len)})","[('A', 'B'), ('A', 'C'), ('B', 'C')]\n[(0, 0), (0, 1), (1, 0), (1, 1)]\n[4, 6, 13] [1, 2, 3]\n[10, 15, 20, 25]\n{2: ['an', 'be'], 3: ['tea', 'cat']}"]]]
    ]],
    ["Class và module", "Classes and modules", [
      ["Class cơ bản", "Class basics",
        "`__init__` chạy khi tạo object, `self` là chính object đó. Python không có `private` thật: tên bắt đầu bằng `_` là quy ước dùng nội bộ. `@property` cho phép đọc một phương thức như thuộc tính.",
        "`__init__` runs when an object is created, and `self` is that object. Python has no true `private`: a leading `_` marks internal names by convention. `@property` lets a method be read like an attribute.",
        [[`class Account:
    def __init__(self, owner, balance=0):
        self.owner = owner
        self._balance = balance

    def deposit(self, amount):
        if amount <= 0:
            raise ValueError("amount must be positive")
        self._balance += amount

    @property
    def balance(self):
        return self._balance

acc = Account("An")
acc.deposit(50)
print(acc.owner, acc.balance)`, `An 50`]]],
      ["Kế thừa", "Inheritance",
        "Class con dùng lại và ghi đè phương thức của class cha, gọi bản gốc bằng `super()`. Python theo duck typing: object có đúng phương thức cần gọi là dùng được, không bắt buộc cùng class cha.",
        "A subclass reuses and overrides its parent's methods and calls the original with `super()`. Python uses duck typing: an object works if it has the method you call, whatever its parent class.",
        [[`class Animal:
    def __init__(self, name):
        self.name = name

    def speak(self):
        return "..."

class Dog(Animal):
    def speak(self):
        return f"{self.name}: woof ({super().speak()})"

for a in [Animal("Cat"), Dog("Rex")]:
    print(a.speak())
print(isinstance(Dog("Rex"), Animal))`, `...
Rex: woof (...)
True`]]],
      ["Dunder và dataclass", "Dunder methods and dataclasses",
        "Phương thức dạng `__ten__` cho object dùng được với toán tử và hàm có sẵn: `__len__`, `__eq__`, `__add__`. `@dataclass` tự sinh `__init__`, `__repr__`, `__eq__` cho class chủ yếu chứa dữ liệu.",
        "Methods named `__like_this__` make objects work with operators and built-ins: `__len__`, `__eq__`, `__add__`. `@dataclass` generates `__init__`, `__repr__` and `__eq__` for classes that mostly hold data.",
        [[`from dataclasses import dataclass

@dataclass
class Vec:
    x: float
    y: float

    def __add__(self, other):
        return Vec(self.x + other.x, self.y + other.y)

print(Vec(1, 2) + Vec(3, 4))
print(Vec(1, 2) == Vec(1, 2))`, `Vec(x=4, y=6)
True`]]],
      ["Module, package, import", "Modules, packages, import",
        "Mỗi file `.py` là một module, một thư mục chứa các module là một package. Khối `if __name__ == \"__main__\":` chỉ chạy khi file được chạy trực tiếp, không chạy khi được import. Tránh `from x import *` vì khó biết tên đến từ đâu.",
        "Each `.py` file is a module, and a folder of modules is a package. The `if __name__ == \"__main__\":` block runs only when the file is executed directly, not when imported. Avoid `from x import *`, which hides where names come from.",
        [[`import math
from collections import Counter
from datetime import date as Date

print(math.sqrt(16))
print(Counter("banana").most_common(2))
print(Date(2024, 2, 29).isoformat())

if __name__ == "__main__":
    print("run directly")`, `4.0
[('a', 3), ('n', 2)]
2024-02-29
run directly`]]],
      ["property","property","Cho phép viết `t.celsius` như một biến mà bên trong vẫn chạy hàm để tính hoặc kiểm tra. Nhờ vậy cứ bắt đầu bằng thuộc tính thường, khi cần kiểm tra mới đổi sang `property`, code bên ngoài không phải sửa.","Lets you write `t.celsius` like a variable while a function computes or checks it. So start with plain attributes and switch to `property` when you need checks; outside code stays the same.",[["class Temperature:\n    def __init__(self, celsius):\n        self.celsius = celsius           # goes through the setter\n\n    @property\n    def celsius(self):\n        return self._celsius\n\n    @celsius.setter\n    def celsius(self, value):\n        if value < -273.15:\n            raise ValueError(\"below absolute zero\")\n        self._celsius = value\n\n    @property\n    def fahrenheit(self):\n        return self._celsius * 9 / 5 + 32\n\nt = Temperature(25)\nprint(t.fahrenheit)\ntry:\n    t.celsius = -300\nexcept ValueError as e:\n    print(e)","77.0\nbelow absolute zero"]]],
      ["Enum","Enum","Thay những chuỗi như `\"paid\"` rải khắp nơi bằng một danh sách cố định. Gõ sai tên là lỗi ngay chứ không âm thầm chạy tiếp. `StrEnum` có từ Python 3.11, tiện khi phải ghi ra JSON hoặc database.","Replace strings like `\"paid\"` scattered around with one fixed list. A typo fails at once instead of silently continuing. `StrEnum`, from Python 3.11, is handy for JSON or databases.",[["from enum import Enum, StrEnum, auto\n\nclass Status(StrEnum):\n    NEW = auto()\n    PAID = auto()\n\nclass Direction(Enum):\n    NORTH = (0, 1)\n    EAST = (1, 0)\n\nprint(Status.PAID == \"paid\", Status(\"new\"), list(Status))\nprint(Direction.EAST.name, Direction.EAST.value)\ntry:\n    Status(\"payed\")\nexcept ValueError as e:\n    print(e)","True new [<Status.NEW: 'new'>, <Status.PAID: 'paid'>]\nEAST (1, 0)\n'payed' is not a valid Status"]]],
      ["Type hint, Protocol, generic","Type hints, Protocol, generics","Python không kiểm tra kiểu lúc chạy; gợi ý kiểu dành cho editor và công cụ như mypy, Pyright. `Protocol` mô tả \"có hàm này là được\", không bắt kế thừa. `X | None` nhắc rằng giá trị có thể không có.","Python doesn't check types at run time; hints are for editors and tools such as mypy and Pyright. A `Protocol` says \"anything with this method will do\", with no inheritance needed. `X | None` warns that a value may be missing.",[["from collections.abc import Iterable\nfrom typing import Protocol, TypeVar\n\nclass HasArea(Protocol):\n    def area(self) -> float: ...\n\nclass Square:\n    def __init__(self, side: float) -> None:\n        self.side = side\n\n    def area(self) -> float:\n        return self.side ** 2\n\ndef total(shapes: Iterable[HasArea]) -> float:\n    return sum(s.area() for s in shapes)\n\nT = TypeVar(\"T\")\n\ndef first(items: list[T]) -> T | None:\n    return items[0] if items else None\n\nprint(total([Square(2), Square(3)]), first([\"a\"]), first([]))","13 a None"]]]
    ]],
    ["Lỗi và file", "Errors and files", [
      ["try, except, finally", "try, except, finally",
        "Bắt đúng loại lỗi bạn xử lý được, đừng viết `except:` trống vì nó nuốt mọi lỗi. `else` chạy khi không có lỗi, `finally` luôn chạy. Dùng `raise` để báo lỗi.",
        "Catch only the errors you can handle; a bare `except:` swallows everything. `else` runs when there was no error, and `finally` always runs. Signal errors with `raise`.",
        [[`def parse(text):
    try:
        value = int(text)
    except ValueError as e:
        print("error:", e)
        return None
    else:
        return value
    finally:
        print("done", repr(text))

print(parse("12"))
print(parse("abc"))`, `done '12'
12
error: invalid literal for int() with base 10: 'abc'
done 'abc'
None`]]],
      ["Đọc ghi file với with", "Files and with",
        "`with` tự đóng file kể cả khi có lỗi. Luôn ghi rõ `encoding=\"utf-8\"`, vì trước Python 3.15 mặc định phụ thuộc hệ điều hành và dễ lỗi tiếng Việt trên Windows. `pathlib.Path` xử lý đường dẫn gọn hơn ghép chuỗi.",
        "`with` closes the file even when an error occurs. Always pass `encoding=\"utf-8\"`, because before Python 3.15 the default depended on the operating system. `pathlib.Path` handles paths better than joining strings.",
        [[`from pathlib import Path

path = Path("notes.txt")
with open(path, "w", encoding="utf-8") as f:
    f.write("line 1\\nline 2\\n")

with open(path, encoding="utf-8") as f:
    for line in f:
        print(line.rstrip())

print(path.suffix, path.exists())
path.unlink()`, `line 1
line 2
.txt True`]]],
      ["JSON và CSV", "JSON and CSV",
        "`json.dumps` chuyển object thành chuỗi, `json.loads` làm ngược lại. Đặt `ensure_ascii=False` để giữ nguyên chữ có dấu. File CSV nhỏ dùng module `csv`, lớn hoặc cần tính toán thì dùng pandas.",
        "`json.dumps` turns objects into text and `json.loads` does the reverse. Set `ensure_ascii=False` to keep accented letters. Use the `csv` module for small files and pandas for large ones or calculations.",
        [[`import csv, io, json

text = json.dumps({"city": "Huế", "tags": ["a", "b"]}, ensure_ascii=False)
print(text)
print(json.loads(text)["tags"][1])

for row in csv.DictReader(io.StringIO("name,age\\nAn,20\\nChi,28")):
    print(row["name"], int(row["age"]) + 1)`, `{"city": "Huế", "tags": ["a", "b"]}
b
An 21
Chi 29`]]],
      ["pathlib","pathlib","Đường dẫn là object chứ không phải chuỗi: nối bằng dấu `/`, chạy đúng trên cả Windows lẫn Linux. Đọc, ghi, tìm file, lấy đuôi đều có sẵn, ít khi còn cần `os.path`.","Paths are objects, not strings: join them with `/` and they work on both Windows and Linux. Reading, writing, searching and extensions are built in, so `os.path` is rarely needed.",[["import tempfile\nfrom pathlib import Path\n\nwith tempfile.TemporaryDirectory() as folder:\n    root = Path(folder)\n    (root / \"notes\").mkdir()\n    (root / \"notes\" / \"a.txt\").write_text(\"xin chào\\n\", encoding=\"utf-8\")\n    (root / \"b.txt\").write_text(\"hi\", encoding=\"utf-8\")\n\n    for p in sorted(root.rglob(\"*.txt\")):\n        print(p.relative_to(root).as_posix(), p.stem, p.suffix, p.stat().st_size > 0)\n    print((root / \"notes\" / \"a.txt\").read_text(encoding=\"utf-8\").strip())","b.txt b .txt True\nnotes/a.txt a .txt True\nxin chào"]]],
      ["Tự viết context manager","Writing a context manager","Phần trước `yield` chạy khi vào `with`, phần trong `finally` luôn chạy khi ra, kể cả khi có lỗi. Hợp cho mọi việc phải dọn lại: đóng kết nối, trả khóa, đo thời gian.","What comes before `yield` runs on entering `with`, and `finally` always runs on leaving, even after an error. Good for anything that must be tidied up: connections, locks, timing.",[["from contextlib import contextmanager, suppress\n\n@contextmanager\ndef door(name):\n    print(\"open\", name)\n    try:\n        yield name.upper()\n    finally:\n        print(\"close\", name)\n\nwith suppress(ZeroDivisionError):\n    with door(\"gate\") as d:\n        print(\"inside\", d)\n        1 / 0\nprint(\"still running\")","open gate\ninside GATE\nclose gate\nstill running"]]]
    ]],
    ["Viết công cụ bằng Python", "Building tools with Python", [
      ["Tham số dòng lệnh với argparse","Command-line arguments with argparse","Khai báo tham số một lần là có sẵn kiểm tra kiểu, thông báo lỗi và trang `--help`. Khi chạy thật thì gọi `parse_args()` không kèm gì, nó tự đọc từ dòng lệnh; ở đây truyền list để chạy thử.","Declare arguments once and you get type checks, error messages and a `--help` page. In a real script call `parse_args()` with nothing and it reads the command line; here a list is passed to try it out.",[["import argparse\n\nparser = argparse.ArgumentParser(description=\"Resize pictures\")\nparser.add_argument(\"files\", nargs=\"+\")\nparser.add_argument(\"-w\", \"--width\", type=int, default=800)\nparser.add_argument(\"--dry-run\", action=\"store_true\")\n\nargs = parser.parse_args([\"a.png\", \"b.png\", \"-w\", \"640\", \"--dry-run\"])\nprint(args.files, args.width, args.dry_run)","['a.png', 'b.png'] 640 True"]]],
      ["logging thay cho print","logging instead of print","Khác `print`, log có mức độ, thời gian, tên module, và tắt bật được mà không phải sửa code. `log.exception` ghi kèm chỗ xảy ra lỗi, gọi nó bên trong `except`.","Unlike `print`, logs have a level, a time and a module name, and can be turned on or off without editing code. `log.exception` also records where the error happened; call it inside `except`.",[["import logging\nimport sys\n\nlogging.basicConfig(\n    level=logging.INFO, stream=sys.stdout, format=\"%(levelname)s %(name)s: %(message)s\"\n)\nlog = logging.getLogger(\"shop\")\n\nlog.debug(\"not shown at INFO level\")\nlog.info(\"order %s received\", 42)\nlog.warning(\"stock is low: %d left\", 2)","INFO shop: order 42 received\nWARNING shop: stock is low: 2 left"]]],
      ["SQLite có sẵn","SQLite, built in","Không cần cài gì cũng có database trong một file. Luôn truyền giá trị qua dấu `?`, đừng ghép chuỗi. `with db` tự lưu nếu êm, tự hoàn tác nếu có lỗi, nhưng không đóng kết nối.","A database in one file with nothing to install. Always pass values through `?`, never by joining strings. `with db` saves on success and undoes on error, but does not close the connection.",[["import sqlite3\nfrom contextlib import closing\n\nwith closing(sqlite3.connect(\":memory:\")) as db:\n    db.row_factory = sqlite3.Row\n    db.execute(\"CREATE TABLE trips(city TEXT NOT NULL, days INTEGER)\")\n    with db:\n        db.executemany(\"INSERT INTO trips VALUES (?, ?)\", [(\"Kyoto\", 3), (\"Nara\", 1)])\n    try:\n        with db:\n            db.execute(\"INSERT INTO trips VALUES (?, ?)\", (\"Kobe\", 2))\n            db.execute(\"INSERT INTO trips VALUES (?, ?)\", (None, 5))\n    except sqlite3.IntegrityError as e:\n        print(\"undone:\", e)\n    for row in db.execute(\"SELECT city, days FROM trips WHERE days >= ?\", (1,)):\n        print(row[\"city\"], row[\"days\"])","undone: NOT NULL constraint failed: trips.city\nKyoto 3\nNara 1"]]],
      ["Gọi chương trình khác","Running other programs","`subprocess.run` nhận lệnh dưới dạng list, nên tên file có dấu cách vẫn đúng và không bị chèn lệnh lạ. `check=True` để lệnh hỏng thì báo lỗi. Tránh `shell=True` với dữ liệu người khác nhập.","`subprocess.run` takes the command as a list, so names with spaces work and nothing can be injected. `check=True` raises an error when the command fails. Avoid `shell=True` with text typed by others.",[["import subprocess\nimport sys\n\ndone = subprocess.run(\n    [sys.executable, \"-c\", \"print(6 * 7)\"],\n    capture_output=True, text=True, check=True, timeout=10,\n)\nprint(done.stdout.strip(), done.returncode)\n\ntry:\n    subprocess.run([sys.executable, \"-c\", \"exit(3)\"], check=True)\nexcept subprocess.CalledProcessError as e:\n    print(\"failed with\", e.returncode)","42 0\nfailed with 3"]]]
    ]],
    ["Môi trường, test, chạy song song", "Environments, tests, concurrency", [
      ["Virtual environment", "Virtual environments",
        "Mỗi dự án nên có môi trường riêng để phiên bản thư viện không đụng nhau. Cách có sẵn là `venv` kèm `pip`. `uv` làm cả hai việc nhanh hơn và khóa phiên bản trong `uv.lock`.",
        "Give each project its own environment so library versions don't clash. The built-in way is `venv` with `pip`. `uv` does both faster and locks versions in `uv.lock`.",
        [[`python -m venv .venv
.venv\\Scripts\\activate         # Windows
source .venv/bin/activate      # macOS, Linux
pip install requests

uv init demo && cd demo
uv add requests
uv run main.py`, "", "sh"]]],
      ["Test với pytest", "Testing with pytest",
        "pytest tìm các file `test_*.py` và chạy mọi hàm `test_*`. Chỉ cần `assert` thường. `parametrize` chạy một test với nhiều bộ dữ liệu.",
        "pytest finds `test_*.py` files and runs every `test_*` function. Plain `assert` is enough. `parametrize` runs one test over several inputs.",
        [[`import pytest

def slugify(text):
    return "-".join(text.lower().split())

@pytest.mark.parametrize("raw, expected", [
    ("Hello World", "hello-world"),
    ("  a  b ", "a-b"),
])
def test_slugify(raw, expected):
    assert slugify(raw) == expected`, ""]]],
      ["GIL, thread, process", "The GIL, threads, processes",
        "Trong CPython thông thường, GIL chỉ cho một thread chạy bytecode tại một thời điểm. Thread vẫn có ích khi chờ mạng hoặc file, vì GIL được nhả lúc chờ. Việc nặng CPU thì dùng nhiều process. Từ 3.14, bản free-threaded không có GIL được hỗ trợ chính thức nhưng chưa phải mặc định.",
        "In standard CPython the GIL lets only one thread run bytecode at a time. Threads still help when waiting on network or files, since the GIL is released then. For CPU-heavy work use processes. Since 3.14 the free-threaded build without a GIL is officially supported but isn't the default.",
        [[`import time
from concurrent.futures import ThreadPoolExecutor

def fetch(n):
    time.sleep(0.2)
    return n * n

start = time.perf_counter()
with ThreadPoolExecutor(max_workers=5) as pool:
    print(list(pool.map(fetch, range(5))))
print("under 0.6s:", time.perf_counter() - start < 0.6)`, `[0, 1, 4, 9, 16]
under 0.6s: True`]]],
      ["asyncio", "asyncio",
        "`async def` khai báo coroutine, `await` nhường quyền chạy trong lúc chờ I/O. Một thread phục vụ được hàng nghìn kết nối. Gọi hàm blocking như `time.sleep` bên trong sẽ chặn toàn bộ event loop.",
        "`async def` declares a coroutine, and `await` yields control while waiting on I/O. One thread can serve thousands of connections. Calling something blocking such as `time.sleep` inside stalls the whole event loop.",
        [[`import asyncio

async def job(name, delay):
    await asyncio.sleep(delay)
    return name

async def main():
    print(await asyncio.gather(job("a", 0.2), job("b", 0.1)))

asyncio.run(main())`, `['a', 'b']`]]]
    ]],
    ["NumPy", "NumPy", [
      ["Mảng, shape, dtype", "Arrays, shape, dtype",
        "`ndarray` lưu các phần tử cùng kiểu trong một vùng nhớ, phép tính chạy bằng C nên nhanh hơn list nhiều lần. `shape` là kích thước từng chiều, `dtype` là kiểu phần tử.",
        "An `ndarray` stores items of one type in a single block of memory, and its operations run in C, many times faster than lists. `shape` is the size of each dimension and `dtype` is the item type.",
        [[`import numpy as np

a = np.array([[1, 2, 3], [4, 5, 6]])
print(a.shape, a.ndim, a.size)
print(np.zeros((2, 2)))
print(np.arange(0, 1, 0.25), np.linspace(0, 1, 3))
print(np.array([1, 2], dtype=np.float32).dtype)`, `(2, 3) 2 6
[[0. 0.]
 [0. 0.]]
[0.   0.25 0.5  0.75] [0.  0.5 1. ]
float32`]]],
      ["Vectorize và broadcasting", "Vectorisation and broadcasting",
        "Tính trên cả mảng thay vì viết `for`. Khi hai mảng khác shape, NumPy so từ chiều cuối: hai chiều hợp nhau nếu bằng nhau hoặc một bên bằng 1, và bên bằng 1 được kéo giãn ra.",
        "Compute on whole arrays instead of writing `for`. When shapes differ, NumPy compares from the last dimension: two sizes fit if they are equal or one is 1, and the 1 is stretched.",
        [[`import numpy as np

m = np.array([[1, 2, 3], [4, 5, 6]])
print(m * 10)
print(m + np.array([100, 200, 300]))
print(m + np.array([[1], [2]]))`, `[[10 20 30]
 [40 50 60]]
[[101 202 303]
 [104 205 306]]
[[2 3 4]
 [6 7 8]]`]]],
      ["Chọn phần tử và axis", "Indexing and axes",
        "Lọc bằng mảng boolean. `axis=0` gộp theo chiều dọc (ra một giá trị mỗi cột), `axis=1` gộp theo chiều ngang (mỗi hàng). Slice là view: sửa view sẽ sửa cả mảng gốc.",
        "Filter with a boolean array. `axis=0` collapses the rows (one value per column) and `axis=1` collapses the columns (one per row). A slice is a view: changing it changes the original.",
        [[`import numpy as np

m = np.array([[1, 2, 3], [4, 5, 6]])
print(m[1, 2], m[:, 0], m[m > 2])
print(m.sum(), m.sum(axis=0), m.sum(axis=1))
print(m.reshape(3, 2).tolist(), m.T.shape)

view = m[0]
view[0] = 99
print(m)`, `6 [1 4] [3 4 5 6]
21 [5 7 9] [ 6 15]
[[1, 2], [3, 4], [5, 6]] (3, 2)
[[99  2  3]
 [ 4  5  6]]`]]],
      ["Đại số tuyến tính", "Linear algebra",
        "`@` là nhân ma trận, `*` là nhân từng phần tử. Dùng `default_rng(seed)` để số ngẫu nhiên tái lập được.",
        "`@` is matrix multiplication and `*` is element by element. Use `default_rng(seed)` for reproducible random numbers.",
        [[`import numpy as np

A = np.array([[2.0, 1.0], [1.0, 3.0]])
b = np.array([3.0, 5.0])
print(A @ b)
print(np.linalg.solve(A, b))

rng = np.random.default_rng(0)
x = rng.normal(size=10_000)
print(x.shape, abs(x.mean()) < 0.05)`, `[11. 18.]
[0.8 1.4]
(10000,) True`]]]
    ]],
    ["pandas", "pandas", [
      ["DataFrame và Series", "DataFrame and Series",
        "`DataFrame` là bảng có tên cột và index, mỗi cột là một `Series`. Đọc dữ liệu bằng `read_csv`, `read_excel`, `read_parquet`, `read_sql`. Việc đầu tiên nên làm là xem `head()`, `info()`, `describe()`.",
        "A `DataFrame` is a table with named columns and an index, and each column is a `Series`. Load data with `read_csv`, `read_excel`, `read_parquet` or `read_sql`. Start by looking at `head()`, `info()` and `describe()`.",
        [[`import io
import pandas as pd

csv = io.StringIO("name,city,score\\nAn,Hue,8\\nBinh,Hanoi,9\\nChi,Hue,7\\nDung,Hanoi,")
df = pd.read_csv(csv)
print(df)
print(df.shape, df["score"].mean())`, `   name   city  score
0    An    Hue    8.0
1  Binh  Hanoi    9.0
2   Chi    Hue    7.0
3  Dung  Hanoi    NaN
(4, 3) 8.0`]]],
      ["Chọn, lọc, thêm cột", "Selecting, filtering, adding columns",
        "`loc` chọn theo nhãn, `iloc` chọn theo vị trí. Nối điều kiện bằng `&`, `|` và phải có ngoặc quanh từng điều kiện. Gán giá trị bằng một lần `loc`, đừng viết `df[...][...] = x` vì không sửa được bảng gốc.",
        "`loc` selects by label and `iloc` by position. Combine conditions with `&` and `|`, with parentheses around each. Assign through a single `loc`; `df[...][...] = x` doesn't change the original table.",
        [[`import pandas as pd

df = pd.DataFrame({"name": ["An", "Binh", "Chi"], "city": ["Hue", "Hanoi", "Hue"], "score": [8, 9, 7]})
print(df[(df["city"] == "Hue") & (df["score"] > 7)])

df.loc[df["name"] == "Chi", "score"] = 10
df["passed"] = df["score"] >= 9
print(df.sort_values("score", ascending=False))
print(df.iloc[0]["name"])`, `  name city  score
0   An  Hue      8
   name   city  score  passed
2   Chi    Hue     10    True
1  Binh  Hanoi      9    True
0    An    Hue      8   False
An`]]],
      ["Dữ liệu thiếu", "Missing data",
        "Ô trống thành `NaN`. Đếm bằng `isna().sum()`, rồi chọn bỏ dòng (`dropna`) hoặc điền (`fillna`). Quyết định này ảnh hưởng tới kết quả, nên ghi lại lý do.",
        "Empty cells become `NaN`. Count them with `isna().sum()`, then drop rows (`dropna`) or fill them (`fillna`). The choice affects results, so note why you made it.",
        [[`import pandas as pd

df = pd.DataFrame({"a": [1, None, 3], "b": ["x", "y", None]})
print(df.isna().sum())
print(df.dropna())
print(df["a"].fillna(df["a"].mean()).tolist())`, `a    1
b    1
dtype: int64
     a  b
0  1.0  x
[1.0, 2.0, 3.0]`]]],
      ["groupby và merge", "groupby and merge",
        "`groupby` chia bảng theo nhóm, tính từng nhóm rồi gộp lại, giống `GROUP BY` trong SQL. `merge` ghép hai bảng theo khóa, giống `JOIN`.",
        "`groupby` splits a table into groups, computes each and combines them, like SQL's `GROUP BY`. `merge` joins two tables on a key, like `JOIN`.",
        [[`import pandas as pd

orders = pd.DataFrame({"user": [1, 1, 2, 3], "total": [50, 70, 20, 90]})
users = pd.DataFrame({"user": [1, 2], "name": ["An", "Binh"]})

print(orders.groupby("user")["total"].agg(["sum", "count"]))
print(orders.merge(users, on="user", how="left"))`, `      sum  count
user            
1     120      2
2      20      1
3      90      1
   user  total  name
0     1     50    An
1     1     70    An
2     2     20  Binh
3     3     90   NaN`]]],
      ["Vẽ biểu đồ", "Plotting",
        "matplotlib là thư viện vẽ nền tảng, seaborn thêm biểu đồ thống kê đẹp sẵn, còn Plotly cho biểu đồ tương tác. Luôn đặt tên trục kèm đơn vị.",
        "matplotlib is the base plotting library, seaborn adds good-looking statistical charts, and Plotly makes interactive ones. Always label axes with units.",
        [[`import matplotlib.pyplot as plt

fig, ax = plt.subplots()
ax.plot([1, 2, 3, 4], [30, 45, 41, 60], marker="o")
ax.set_xlabel("week")
ax.set_ylabel("orders")
fig.savefig("orders.png", dpi=150)`, ""]]]
    ]],
    ["AI với Python", "AI with Python", [
      ["Các lớp chồng lên nhau thế nào", "How the layers stack",
        "Code Python của bạn gọi framework (PyTorch, JAX, TensorFlow). Framework gọi cuDNN cho các phép như convolution, và gọi CUDA để chạy code trên GPU NVIDIA, bên dưới là driver. TensorRT nằm riêng ở khâu chạy model: nhận model đã train rồi biên dịch lại cho nhanh. Hugging Face ở lớp trên cùng, cung cấp model và dữ liệu có sẵn.",
        "Your Python code calls a framework (PyTorch, JAX, TensorFlow). The framework calls cuDNN for operations such as convolution and CUDA to run code on NVIDIA GPUs, with the driver underneath. TensorRT sits apart in the serving step: it takes a trained model and recompiles it for speed. Hugging Face is the top layer, supplying ready models and data.",
        [[`Hugging Face      models, datasets, tokenizers
PyTorch / JAX     tensors, autograd, layers
cuDNN             convolution, attention, normalization
CUDA              compiler, runtime, GPU memory
NVIDIA driver     talks to the GPU`, ""]]],
      ["Machine learning với scikit-learn", "Machine learning with scikit-learn",
        "Chia dữ liệu thành phần train và phần test, train trên phần đầu, chấm điểm trên phần sau. Đặt bước chuẩn hóa trong pipeline để thông tin của tập test không lọt vào lúc train.",
        "Split data into train and test, fit on the first and score on the second. Keep scaling inside the pipeline so information from the test set doesn't leak into training.",
        [[`from sklearn.datasets import load_iris
from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import train_test_split
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler

X, y = load_iris(return_X_y=True)
X_train, X_test, y_train, y_test = train_test_split(X, y, random_state=0)
model = make_pipeline(StandardScaler(), LogisticRegression())
model.fit(X_train, y_train)
print(model.score(X_test, y_test))`, ""]]],
      ["PyTorch: tensor và autograd", "PyTorch: tensors and autograd",
        "Tensor giống mảng NumPy nhưng chạy được trên GPU và tự tính đạo hàm. Đặt `requires_grad=True`, tính ra kết quả, gọi `backward()` rồi đọc đạo hàm ở `.grad`.",
        "A tensor is like a NumPy array that can live on a GPU and compute derivatives. Set `requires_grad=True`, compute a result, call `backward()` and read the derivative from `.grad`.",
        [[`import torch

x = torch.tensor(3.0, requires_grad=True)
y = x ** 2 + 2 * x
y.backward()
print(y.item(), x.grad.item())

device = "cuda" if torch.cuda.is_available() else "cpu"
a = torch.ones(2, 3, device=device)
print((a @ a.T).cpu())`, `15.0 8.0
tensor([[3., 3.],
        [3., 3.]])`]]],
      ["PyTorch: vòng lặp train", "PyTorch: the training loop",
        "Mọi vòng lặp train đều có năm bước: tính dự đoán, tính loss, xóa gradient cũ, `backward`, `step`. Quên `zero_grad` thì gradient cộng dồn qua các vòng.",
        "Every training loop has five steps: predict, compute the loss, clear old gradients, `backward` and `step`. Without `zero_grad`, gradients add up across rounds.",
        [[`import torch
from torch import nn

torch.manual_seed(0)
x = torch.linspace(-1, 1, 100).unsqueeze(1)
y = 3 * x + 1

model = nn.Linear(1, 1)
optimizer = torch.optim.SGD(model.parameters(), lr=0.1)
loss_fn = nn.MSELoss()

for epoch in range(300):
    loss = loss_fn(model(x), y)
    optimizer.zero_grad()
    loss.backward()
    optimizer.step()

print(round(model.weight.item(), 2), round(model.bias.item(), 2))`, `3.0 1.0`]]],
      ["Keras", "Keras",
        "Keras cho phép ghép các lớp rồi gọi `compile`, `fit`, không phải tự viết vòng lặp. Từ bản 3, cùng một code chạy được trên TensorFlow, JAX hoặc PyTorch, chọn bằng biến môi trường `KERAS_BACKEND`.",
        "Keras lets you stack layers and call `compile` and `fit` without writing the loop. Since version 3 the same code runs on TensorFlow, JAX or PyTorch, chosen with the `KERAS_BACKEND` environment variable.",
        [[`import os
os.environ["KERAS_BACKEND"] = "torch"
import keras

(x, y), test = keras.datasets.mnist.load_data()
model = keras.Sequential([
    keras.layers.Rescaling(1 / 255),
    keras.layers.Flatten(),
    keras.layers.Dense(128, activation="relu"),
    keras.layers.Dense(10, activation="softmax"),
])
model.compile("adam", "sparse_categorical_crossentropy", metrics=["accuracy"])
model.fit(x, y, epochs=3, validation_data=test)`, ""]]],
      ["JAX", "JAX",
        "JAX có API giống NumPy cộng thêm các phép biến đổi hàm: `grad` tính đạo hàm, `jit` biên dịch bằng XLA, `vmap` chạy theo batch. Hàm phải thuần, không sửa dữ liệu bên ngoài, và mảng không sửa tại chỗ được.",
        "JAX offers a NumPy-like API plus function transformations: `grad` differentiates, `jit` compiles through XLA and `vmap` runs over batches. Functions must be pure, with no outside changes, and arrays can't be modified in place.",
        [[`import jax
import jax.numpy as jnp

def loss(w, x, y):
    return jnp.mean((x * w - y) ** 2)

step = jax.jit(jax.grad(loss))
x = jnp.array([1.0, 2.0, 3.0])
w = 0.0
for _ in range(100):
    w -= 0.1 * step(w, x, 2 * x)
print(w)`, ""]]],
      ["Dùng model có sẵn từ Hugging Face", "Ready models from Hugging Face",
        "`pipeline` tải model, tokenizer và chạy luôn trong vài dòng. Lần đầu sẽ tải file về cache nên cần mạng và dung lượng đĩa. Đọc model card để biết giấy phép và giới hạn trước khi dùng cho sản phẩm.",
        "`pipeline` downloads a model and tokenizer and runs them in a few lines. The first run downloads files to a cache, so you need a network and disk space. Read the model card for the licence and limits before using it in a product.",
        [[`from transformers import pipeline

classify = pipeline(
    "sentiment-analysis",
    model="distilbert/distilbert-base-uncased-finetuned-sst-2-english",
)
print(classify("This map is lovely"))`, ""]]],
      ["Kiểm tra GPU", "Checking the GPU",
        "`nvidia-smi` hiện driver và bản CUDA cao nhất mà driver hỗ trợ, không phải bản đang cài. Gói PyTorch cài bằng pip đã kèm sẵn thư viện CUDA và cuDNN, nên thường chỉ cần driver đủ mới. Hết bộ nhớ GPU thì giảm batch size trước.",
        "`nvidia-smi` shows the driver and the highest CUDA version it supports, not the installed one. PyTorch wheels from pip bundle the CUDA and cuDNN libraries, so a recent driver is usually enough. When GPU memory runs out, lower the batch size first.",
        [[`import torch

print(torch.cuda.is_available())
print(torch.version.cuda, torch.backends.cudnn.version())
print(torch.cuda.get_device_name(0))
print(torch.cuda.memory_allocated() / 1e6, "MB")`, ""]]]
    ]],
    ["Đọc code AI viết", "Reading AI-written code", [
      ["except quá rộng", "Catching too much",
        "AI hay bọc `try/except Exception` cho \"an toàn\". Ở đây `pirce` viết sai, nhưng lỗi bị nuốt nên chương trình vẫn chạy và trả về 0. Khi đọc code, tìm mọi `except` không ghi log hoặc trả về giá trị mặc định, rồi hỏi: lỗi nào thật sự được mong đợi ở đây?",
        "AI often wraps code in `try/except Exception` to be \"safe\". Here `pirce` is a typo, but the error is swallowed, so the program carries on and returns 0. When reading, find every `except` that logs nothing or returns a default and ask which error is really expected.",
        [[`def total(cart):
    try:
        return sum(item["pirce"] for item in cart)
    except Exception:
        return 0

print(total([{"price": 50}, {"price": 20}]))`, `0`]]],
      ["Quên encoding trên Windows", "Forgetting the encoding on Windows",
        "`open()` không ghi `encoding` thì dùng bảng mã của máy. Code chạy tốt trên Linux của AI nhưng lỗi trên Windows ngay khi gặp chữ Nhật hay chữ Việt. Luôn ghi `encoding=\"utf-8\"`.",
        "Without `encoding`, `open()` uses the machine's code page. The code works on Linux and fails on Windows as soon as it meets Japanese or accented text. Always pass `encoding=\"utf-8\"`.",
        [[`import os, tempfile
path = os.path.join(tempfile.mkdtemp(), "note.txt")
try:
    open(path, "w").write("東京")
except UnicodeEncodeError as e:
    print("failed:", e.encoding)

with open(path, "w", encoding="utf-8") as f:
    f.write("東京")
print(os.path.getsize(path), "bytes")`, `6 bytes`]]],
      ["Ghép chuỗi vào SQL", "Building SQL from strings",
        "Thấy f-string nằm trong câu SQL là phải dừng lại. Người dùng gõ một chuỗi đặc biệt là đọc được cả bảng. Dấu `?` tách dữ liệu khỏi câu lệnh.",
        "Stop whenever you see an f-string inside SQL. One crafted input reads the whole table. The `?` placeholder keeps data apart from the statement.",
        [[`import sqlite3
db = sqlite3.connect(":memory:")
db.executescript("CREATE TABLE users(name, secret); INSERT INTO users VALUES('an','A1'),('binh','B2');")

name = "x' OR '1'='1"
print(db.execute(f"SELECT * FROM users WHERE name = '{name}'").fetchall())
print(db.execute("SELECT * FROM users WHERE name = ?", (name,)).fetchall())`, `[('an', 'A1'), ('binh', 'B2')]
[]`]]],
      ["Xóa phần tử khi đang duyệt","Removing items while looping","Xóa trong lúc duyệt làm các phần tử sau dồn lên, vòng lặp nhảy cóc và bỏ sót. Chương trình không báo lỗi gì. Hãy tạo list mới bằng comprehension. Với `dict` thì Python có báo lỗi khi kích thước đổi.","Removing while looping shifts the later items, so the loop skips some, with no error at all. Build a new list with a comprehension. With a `dict`, Python does complain when its size changes.",[["nums = [2, 4, 6, 7]\nfor n in nums:\n    if n % 2 == 0:\n        nums.remove(n)\nprint(\"wrong:\", nums)\n\nnums = [2, 4, 6, 7]\nprint(\"right:\", [n for n in nums if n % 2 != 0])","wrong: [4, 7]\nright: [7]"]]],
      ["Hàm tạo trong vòng lặp","Functions made in a loop","Hàm nhớ biến, không nhớ giá trị lúc tạo ra. Khi gọi thì vòng lặp đã xong nên cả ba cùng thấy số cuối. Hay gặp khi gắn lệnh cho nhiều nút bấm. Cách chữa: đưa giá trị vào tham số mặc định.","A function remembers the variable, not its value at that moment. By the time it is called the loop is over, so all three see the last number. Common when wiring up several buttons. The fix: put the value in a default argument.",[["wrong = [lambda: i for i in range(3)]\nprint([f() for f in wrong])\n\nright = [lambda i=i: i for i in range(3)]\nprint([f() for f in right])","[2, 2, 2]\n[0, 1, 2]"]]],
      ["is và ==","is and ==","`==` so giá trị, `is` hỏi có đúng cùng một object không. Hai list giống hệt nhau vẫn là hai object. `is` với số nhỏ có lúc đúng chỉ vì Python dùng lại object, nên đừng dựa vào. Chỉ dùng `is` cho `None`.","`==` compares values; `is` asks whether it is the very same object. Two identical lists are still two objects. `is` on small numbers sometimes works only because Python reuses them, so don't rely on it. Keep `is` for `None`.",[["a = [1, 2]\nb = [1, 2]\nc = a\nprint(a == b, a is b, a is c)\n\nvalue = None\nprint(value is None)","True False True\nTrue"]]]
    ]]
];
