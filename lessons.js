// Bài học: mã ga: [[tên chương Việt, Anh, [[tên bài Việt, Anh, nội dung Việt, Anh, [[code, kết quả, loại?]…]]…]]…].
// Trong nội dung, chữ nằm giữa hai dấu ` hiện thành code. Kết quả để trống nếu ví dụ chưa được chạy thử.
// Loại: "sh" là lệnh terminal, "err" là ví dụ mà compiler báo lỗi.
const LESSONS = {
  python: [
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
[1, [2, 3]]`]]]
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
23416728348467685`]]]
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
run directly`]]]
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
Chi 29`]]]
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
    ]]
  ],
  javascript: [
    ["Cú pháp, biến, kiểu dữ liệu", "Syntax, variables, types", [
      ["Chạy JavaScript ở đâu", "Where JavaScript runs",
        "Trong trình duyệt, code nằm ở thẻ `script` hoặc file `.js`; mở DevTools (F12) để gõ thử ở tab Console. Ngoài trình duyệt, Node.js, Bun hoặc Deno chạy file bằng `node app.js`. Cùng một ngôn ngữ nhưng mỗi nơi cho API khác nhau: trình duyệt có `document`, Node.js có hệ thống file.",
        "In the browser, code lives in a `script` tag or a `.js` file; open DevTools (F12) and try things in the Console tab. Outside it, Node.js, Bun or Deno run a file with `node app.js`. The language is the same but each place offers different APIs: browsers have `document`, Node.js has the file system.",
        [[`const name = "map";
console.log("hello", name);
console.log(typeof document, typeof globalThis);`, `hello map
undefined object`]]],
      ["let, const và var", "let, const and var",
        "Mặc định dùng `const`, chỉ dùng `let` khi cần gán lại. `const` khóa cái tên chứ không khóa nội dung, nên vẫn sửa được object bên trong. Tránh `var` vì nó có phạm vi cả hàm, không theo khối `{}`.",
        "Use `const` by default and `let` only when you reassign. `const` locks the name, not the contents, so an object inside can still change. Avoid `var`: it is scoped to the whole function rather than the `{}` block.",
        [[`const user = { age: 20 };
user.age = 21;
console.log(user);

let count = 0;
count += 1;

if (true) {
  var leaked = "still here";
  let inside = "gone";
}
console.log(count, leaked, typeof inside);`, `{ age: 21 }
1 still here undefined`]]],
      ["Các kiểu dữ liệu", "Data types",
        "Có 7 kiểu nguyên thủy: `string`, `number`, `bigint`, `boolean`, `undefined`, `null`, `symbol`. Còn lại là object, kể cả mảng và hàm. `typeof null` trả về `\"object\"` là lỗi từ bản đầu tiên, giữ lại để không làm hỏng web cũ.",
        "There are 7 primitives: `string`, `number`, `bigint`, `boolean`, `undefined`, `null` and `symbol`. Everything else is an object, including arrays and functions. `typeof null` giving `\"object\"` is a bug from the first version, kept so old sites don't break.",
        [[`console.log(typeof "a", typeof 1, typeof 1n, typeof true);
console.log(typeof undefined, typeof null, typeof [], typeof (() => 1));
console.log(Array.isArray([]));`, `string number bigint boolean
undefined object object function
true`]]],
      ["Số", "Numbers",
        "`number` luôn là số thực 64 bit, không tách riêng số nguyên. Số nguyên chỉ chính xác tới 2^53 - 1, lớn hơn thì dùng `bigint`. Phép tính vô nghĩa cho ra `NaN`, và `NaN` không bằng chính nó nên phải kiểm tra bằng `Number.isNaN`.",
        "`number` is always a 64-bit float, with no separate integer type. Integers are exact only up to 2^53 - 1; beyond that use `bigint`. Meaningless maths gives `NaN`, which isn't equal to itself, so check with `Number.isNaN`.",
        [[`console.log(0.1 + 0.2, (0.1 + 0.2).toFixed(2));
console.log(7 / 2, Math.trunc(7 / 2), 7 % 2, 2 ** 10);
console.log(Number.MAX_SAFE_INTEGER, 2n ** 64n);
console.log(Number("42"), Number("4x"), parseInt("4x", 10));
console.log(NaN === NaN, Number.isNaN(NaN));`, `0.30000000000000004 0.30
3.5 3 1 1024
9007199254740991 18446744073709551616n
42 NaN 4
false true`]]],
      ["Chuỗi và template literal", "Strings and template literals",
        "Chuỗi không sửa được tại chỗ. Dấu huyền cho phép xuống dòng và chèn biểu thức bằng `${...}`. Định dạng số, tiền, ngày theo ngôn ngữ thì dùng `Intl`.",
        "Strings are immutable. Backticks allow line breaks and embed expressions with `${...}`. For locale-aware numbers, money and dates use `Intl`.",
        [[`const item = "Map", price = 1234.5;
console.log(\`\${item}: \${price * 2}\`);
console.log("a,b,c".split(","), "  hi ".trim().toUpperCase());
console.log("station".slice(0, 3), "station".at(-1), "station".includes("tio"));
console.log("a-b-a".replaceAll("a", "x"), "7".padStart(3, "0"));
console.log(new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(price));`, `Map: 2469
[ 'a', 'b', 'c' ] HI
sta n true
x-b-x 007
$1,234.50`]]],
      ["So sánh: === và ==", "Comparison: === and ==",
        "Luôn dùng `===`, vì `==` tự ép kiểu theo những luật khó nhớ. Object và mảng so sánh theo tham chiếu, nên hai object giống hệt nhau vẫn khác nhau.",
        "Always use `===`, because `==` converts types by rules nobody remembers. Objects and arrays compare by reference, so two identical objects are still different.",
        [[`console.log(1 == "1", 1 === "1");
console.log(0 == "", null == undefined, null === undefined);
console.log({ a: 1 } === { a: 1 });
const x = [1];
const y = x;
console.log(x === y);`, `true false
true true false
false
true`]]],
      ["null, undefined, ?. và ??", "null, undefined, ?. and ??",
        "`undefined` là chưa có giá trị, `null` là cố ý để trống. `?.` dừng lại và trả về `undefined` khi phía trước trống. `??` chỉ lấy giá trị thay thế khi gặp `null` hoặc `undefined`, còn `||` thay cả `0` và chuỗi rỗng.",
        "`undefined` means no value yet and `null` means empty on purpose. `?.` stops and gives `undefined` when what comes before is empty. `??` falls back only on `null` or `undefined`, while `||` also replaces `0` and the empty string.",
        [[`const user = { name: "An", points: 0 };
console.log(user.address?.city, user.save?.());
console.log(user.points || 10, user.points ?? 10);

user.role ??= "guest";
console.log(user);`, `undefined undefined
10 0
{ name: 'An', points: 0, role: 'guest' }`]]]
    ]],
    ["Điều kiện và vòng lặp", "Conditions and loops", [
      ["if, else và truthy", "if, else and truthiness",
        "Các giá trị được coi là sai: `false`, `0`, `-0`, `0n`, `\"\"`, `null`, `undefined`, `NaN`. Mọi thứ khác đều đúng, kể cả mảng rỗng và object rỗng.",
        "These count as false: `false`, `0`, `-0`, `0n`, `\"\"`, `null`, `undefined` and `NaN`. Everything else is true, including empty arrays and objects.",
        [[`const score = 72;
if (score >= 80) {
  console.log("A");
} else if (score >= 65) {
  console.log("B");
} else {
  console.log("C");
}

const label = score >= 50 ? "pass" : "fail";
console.log(label, Boolean([]), Boolean(""), Boolean("0"));`, `B
pass true false true`]]],
      ["switch", "switch",
        "So sánh bằng `===`. Thiếu `break` thì chạy tiếp xuống nhánh dưới, nên trong hàm hãy dùng `return`. Khi chỉ cần tra giá trị theo khóa, một object gọn hơn `switch`.",
        "Compares with `===`. Without `break` it falls through to the next case, so inside functions use `return`. When you only look up a value by key, an object is shorter than `switch`.",
        [[`function price(size) {
  switch (size) {
    case "S":
    case "M":
      return 10;
    case "L":
      return 15;
    default:
      return 0;
  }
}
console.log(price("M"), price("L"), price("?"));

const prices = { S: 10, M: 10, L: 15 };
console.log(prices["L"] ?? 0);`, `10 15 0
15`]]],
      ["for cổ điển", "The classic for loop",
        "Ba phần: khởi tạo, điều kiện, bước nhảy. Dùng khi cần kiểm soát chỉ số, ví dụ đi lùi hoặc nhảy hai bước.",
        "Three parts: start, condition, step. Use it when you need control over the index, such as going backwards or in twos.",
        [[`for (let i = 0; i < 3; i++) console.log("i =", i);

let out = "";
for (let i = 10; i > 0; i -= 3) out += i + " ";
console.log(out);`, `i = 0
i = 1
i = 2
10 7 4 1`]]],
      ["for...of và for...in", "for...of and for...in",
        "`for...of` lấy từng giá trị của mảng, chuỗi, `Map`, `Set`. `for...in` lấy tên thuộc tính dạng chuỗi, đừng dùng cho mảng. Với object, cách rõ ràng nhất là `Object.entries`.",
        "`for...of` yields the values of arrays, strings, `Map` and `Set`. `for...in` yields property names as strings; don't use it on arrays. For objects, `Object.entries` is the clearest.",
        [[`const names = ["An", "Binh"];
for (const name of names) console.log(name);
for (const [i, name] of names.entries()) console.log(i, name);

const stock = { apple: 3, pear: 0 };
for (const [key, value] of Object.entries(stock)) console.log(key, value);`, `An
Binh
0 An
1 Binh
apple 3
pear 0`]]],
      ["while, break, continue", "while, break, continue",
        "`while` hợp khi chưa biết trước số lần lặp. `break` thoát vòng lặp, `continue` sang lượt kế tiếp. `forEach` không dừng giữa chừng được, cần dừng thì dùng `for...of`.",
        "`while` suits an unknown number of rounds. `break` leaves the loop and `continue` goes to the next round. `forEach` can't stop early; use `for...of` if you need to.",
        [[`let n = 27, steps = 0;
while (n !== 1) {
  n = n % 2 === 0 ? n / 2 : 3 * n + 1;
  steps++;
}
console.log("steps:", steps);

for (const v of [1, 2, 3, 4, 5]) {
  if (v % 2 === 0) continue;
  if (v > 4) break;
  console.log(v);
}`, `steps: 111
1
3`]]]
    ]],
    ["Mảng và object", "Arrays and objects", [
      ["Mảng cơ bản", "Array basics",
        "`push` và `pop` ở cuối mảng thì nhanh, `unshift` và `shift` ở đầu mảng phải dời mọi phần tử. `slice` trả về bản sao, `splice` sửa ngay mảng gốc, hai tên này rất dễ nhầm.",
        "`push` and `pop` at the end are fast, while `unshift` and `shift` at the front move every item. `slice` returns a copy and `splice` edits the original, and the names are easy to mix up.",
        [[`const a = [1, 2, 3];
a.push(4);
a.unshift(0);
console.log(a, a.length, a.at(-1));

console.log(a.slice(1, 3), a);
console.log(a.splice(1, 2), a);
console.log(a.includes(4), a.indexOf(99));`, `[ 0, 1, 2, 3, 4 ] 5 4
[ 1, 2 ] [ 0, 1, 2, 3, 4 ]
[ 1, 2 ] [ 0, 3, 4 ]
true -1`]]],
      ["map, filter, reduce", "map, filter, reduce",
        "`map` biến đổi từng phần tử, `filter` giữ phần tử thỏa điều kiện, `reduce` gộp về một giá trị. Cả ba không sửa mảng gốc. Tìm phần tử thì có `find`, kiểm tra thì có `some` và `every`.",
        "`map` transforms each item, `filter` keeps those that match and `reduce` combines them into one value. None changes the original. Use `find` to look one up, and `some` and `every` to check.",
        [[`const cart = [
  { name: "pen", price: 2, qty: 3 },
  { name: "book", price: 10, qty: 1 },
  { name: "bag", price: 30, qty: 0 },
];
const bought = cart.filter((i) => i.qty > 0);
console.log(bought.map((i) => i.name));
console.log(bought.reduce((sum, i) => sum + i.price * i.qty, 0));
console.log(cart.find((i) => i.price > 5).name, cart.every((i) => i.qty > 0));`, `[ 'pen', 'book' ]
16
book false`]]],
      ["Bẫy khi sort", "The sort trap",
        "`sort()` không có hàm so sánh sẽ so theo chuỗi, nên `10` đứng trước `9`. Nó còn sửa luôn mảng gốc; muốn mảng mới thì dùng `toSorted`. Chuỗi có dấu thì so bằng `localeCompare`.",
        "`sort()` without a comparator compares as strings, so `10` comes before `9`. It also changes the original; use `toSorted` for a new array. Compare accented text with `localeCompare`.",
        [[`const nums = [10, 9, 1];
console.log(nums.toSorted());
console.log(nums.toSorted((a, b) => a - b), nums);

const people = [{ n: "An", age: 30 }, { n: "Binh", age: 25 }];
console.log(people.toSorted((a, b) => a.age - b.age).map((p) => p.n));`, `[ 1, 10, 9 ]
[ 1, 9, 10 ] [ 10, 9, 1 ]
[ 'Binh', 'An' ]`]]],
      ["Object", "Objects",
        "Tập hợp cặp khóa, giá trị. Truy cập bằng dấu chấm, hoặc ngoặc vuông khi khóa nằm trong biến. `Object.keys`, `Object.values`, `Object.entries` chuyển sang mảng để dùng với `map`, `filter`.",
        "A set of key and value pairs. Access with a dot, or square brackets when the key is in a variable. `Object.keys`, `Object.values` and `Object.entries` turn it into arrays for `map` and `filter`.",
        [[`const key = "color";
const car = { brand: "Kia", [key]: "red", start() { return \`\${this.brand} on\`; } };
car.year = 2020;
delete car.color;
console.log(car.start(), car["year"], "color" in car);

const doubled = Object.fromEntries(Object.entries({ a: 1, b: 2 }).map(([k, v]) => [k, v * 2]));
console.log(doubled);`, `Kia on 2020 false
{ a: 2, b: 4 }`]]],
      ["Destructuring và spread", "Destructuring and spread",
        "Destructuring lấy giá trị ra biến, đặt được tên mới và giá trị mặc định. `...` bung mảng hoặc object ra, hay dùng để tạo bản sao có sửa vài chỗ thay vì sửa bản gốc.",
        "Destructuring pulls values into variables, with renaming and defaults. `...` spreads an array or object, often to make a changed copy instead of editing the original.",
        [[`const { name, city: town = "n/a", ...rest } = { name: "An", age: 20, job: "dev" };
console.log(name, town, rest);

const [first, , third] = [1, 2, 3];
console.log(first, third);

const base = { theme: "dark", size: 12 };
console.log({ ...base, size: 14 }, [...[1, 2], 3], Math.max(...[4, 9, 2]));`, `An n/a { age: 20, job: 'dev' }
1 3
{ theme: 'dark', size: 14 } [ 1, 2, 3 ] 9`]]],
      ["Map và Set", "Map and Set",
        "`Set` giữ các giá trị không trùng. `Map` giống object nhưng khóa là kiểu gì cũng được, có `size` và hợp với việc thêm xóa liên tục. Object vẫn tiện hơn cho dữ liệu có cấu trúc cố định và JSON.",
        "`Set` holds unique values. `Map` is like an object but takes any key type, has `size` and suits frequent adds and deletes. Objects remain handier for fixed shapes and JSON.",
        [[`console.log([...new Set([1, 1, 2, 3, 3])]);

const votes = new Map();
for (const v of ["a", "b", "a"]) votes.set(v, (votes.get(v) ?? 0) + 1);
console.log(votes, votes.size, votes.has("c"));

console.log(Object.groupBy([1, 2, 3, 4], (n) => (n % 2 ? "odd" : "even")));`, `[ 1, 2, 3 ]
Map(2) { 'a' => 2, 'b' => 1 } 2 false
[Object: null prototype] { odd: [ 1, 3 ], even: [ 2, 4 ] }`]]],
      ["Sao chép nông và sâu", "Shallow and deep copies",
        "Gán biến chỉ chép tham chiếu. `...` chép lớp ngoài, phần lồng bên trong vẫn dùng chung. Chép sâu thì dùng `structuredClone`.",
        "Assignment copies only the reference. `...` copies the outer layer and nested parts stay shared. For a deep copy use `structuredClone`.",
        [[`const a = { n: 1, tags: ["x"] };
const same = a;
const shallow = { ...a };
const deep = structuredClone(a);

a.n = 2;
a.tags.push("y");
console.log(same);
console.log(shallow);
console.log(deep);`, `{ n: 2, tags: [ 'x', 'y' ] }
{ n: 1, tags: [ 'x', 'y' ] }
{ n: 1, tags: [ 'x' ] }`]]]
    ]],
    ["Hàm", "Functions", [
      ["Khai báo hàm và arrow function", "Declarations and arrow functions",
        "Hàm khai báo bằng `function` gọi được trước dòng định nghĩa. Arrow function ngắn gọn, một biểu thức thì tự trả về. Trả về object trong arrow phải bọc ngoặc tròn.",
        "Functions declared with `function` can be called before their definition. Arrow functions are short, and a single expression returns itself. Returning an object from an arrow needs parentheses.",
        [[`console.log(area(2, 3));
function area(w, h) {
  return w * h;
}

const square = (x) => x * x;
const point = (x, y) => ({ x, y });
console.log(square(5), point(1, 2));`, `6
25 { x: 1, y: 2 }`]]],
      ["Tham số mặc định và rest", "Default and rest parameters",
        "Giá trị mặc định dùng khi tham số là `undefined`, và được tính lại mỗi lần gọi nên không có bẫy như Python. `...` gom phần còn lại thành mảng. Nhiều tùy chọn thì nhận một object rồi destructuring.",
        "Defaults apply when the argument is `undefined` and are evaluated on every call, so there is no Python-style trap. `...` gathers the rest into an array. For many options take one object and destructure it.",
        [[`function add(item, box = []) {
  box.push(item);
  return box;
}
console.log(add(1), add(2));

const sum = (...nums) => nums.reduce((a, b) => a + b, 0);
console.log(sum(1, 2, 3));

function open({ url, retries = 3 } = {}) {
  return \`\${url} x\${retries}\`;
}
console.log(open({ url: "/api" }));`, `[ 1 ] [ 2 ]
6
/api x3`]]],
      ["Closure", "Closures",
        "Hàm nhớ các biến ở nơi nó được tạo, kể cả khi hàm bên ngoài đã chạy xong. Closure dùng để giữ trạng thái riêng và là cơ chế phía sau hook của React.",
        "A function remembers the variables where it was created, even after the outer function has finished. Closures keep private state and are the mechanism behind React hooks.",
        [[`function counter() {
  let n = 0;
  return () => ++n;
}
const a = counter();
const b = counter();
console.log(a(), a(), b());`, `1 2 1`]]],
      ["this", "this",
        "`this` phụ thuộc vào cách gọi hàm, không phải nơi viết hàm. Tách phương thức ra khỏi object thì mất `this`. Arrow function không có `this` riêng mà lấy của bên ngoài, nên hợp làm callback.",
        "`this` depends on how a function is called, not where it is written. Detach a method from its object and `this` is lost. Arrow functions have no `this` of their own and use the outer one, which suits callbacks.",
        [[`const player = {
  name: "An",
  hello() { return \`hi \${this?.name}\`; },
  later() { return [1, 2].map((n) => \`\${this.name}\${n}\`); },
};
console.log(player.hello(), player.later());

const loose = player.hello;
console.log(loose());
console.log(loose.bind(player)());`, `hi An [ 'An1', 'An2' ]
hi undefined
hi An`]]],
      ["Hàm nhận và trả về hàm", "Functions that take or return functions",
        "Hàm là giá trị nên truyền đi được. `debounce` là ví dụ hay gặp: chờ người dùng ngừng gõ rồi mới gọi API.",
        "Functions are values and can be passed around. `debounce` is a common example: wait until the user stops typing before calling an API.",
        [[`function debounce(fn, ms) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), ms);
  };
}
const search = debounce((q) => console.log("search:", q), 50);
search("t");
search("to");
search("tokyo");`, `search: tokyo`]]],
      ["Generator", "Generators",
        "`function*` trả về từng giá trị qua `yield` và tạm dừng giữa các lần. Hợp với dãy vô hạn hoặc dữ liệu đọc dần. Object có `Symbol.iterator` thì dùng được với `for...of` và `...`.",
        "`function*` hands out values with `yield` and pauses in between. Good for infinite sequences or data read bit by bit. Objects with `Symbol.iterator` work with `for...of` and `...`.",
        [[`function* ids(prefix) {
  let n = 1;
  while (true) yield \`\${prefix}-\${n++}\`;
}
const next = ids("N");
console.log(next.next().value, next.next().value);
console.log(ids("T").take(3).toArray());`, `N-1 N-2
[ 'T-1', 'T-2', 'T-3' ]`]]]
    ]],
    ["Class và module", "Classes and modules", [
      ["Class", "Classes",
        "`constructor` chạy khi gọi `new`. Trường bắt đầu bằng `#` là private thật, bên ngoài không đọc được. `get` cho phép đọc như thuộc tính, `static` thuộc về class chứ không thuộc từng object.",
        "`constructor` runs on `new`. Fields starting with `#` are truly private and unreadable from outside. `get` reads like a property, and `static` belongs to the class rather than each object.",
        [[`class Account {
  static bank = "JR Bank";
  #balance = 0;

  constructor(owner) {
    this.owner = owner;
  }
  deposit(amount) {
    if (amount <= 0) throw new RangeError("amount must be positive");
    this.#balance += amount;
    return this;
  }
  get balance() {
    return this.#balance;
  }
}
const acc = new Account("An").deposit(50).deposit(20);
console.log(acc.owner, acc.balance, Account.bank);`, `An 70 JR Bank`]]],
      ["Kế thừa và prototype", "Inheritance and prototypes",
        "`extends` và `super` nhìn giống Java, nhưng bên dưới JavaScript dùng prototype: khi không thấy thuộc tính ở object, nó tìm tiếp ở object phía trên trong chuỗi prototype.",
        "`extends` and `super` look like Java, but underneath JavaScript uses prototypes: if a property isn't on an object, lookup continues up the prototype chain.",
        [[`class Animal {
  constructor(name) { this.name = name; }
  speak() { return \`\${this.name}: ...\`; }
}
class Dog extends Animal {
  speak() { return super.speak() + " woof"; }
}
const rex = new Dog("Rex");
console.log(rex.speak(), rex instanceof Animal);
console.log(Object.getPrototypeOf(rex) === Dog.prototype, Object.hasOwn(rex, "speak"));`, `Rex: ... woof true
true false`]]],
      ["Module: import và export", "Modules: import and export",
        "ES module (ESM) là chuẩn hiện nay: mỗi file là một module, có phạm vi riêng và luôn ở strict mode. Code Node.js cũ dùng CommonJS với `require`. Trong Node.js, đặt `\"type\": \"module\"` ở `package.json` để dùng ESM.",
        "ES modules (ESM) are the standard: each file is a module with its own scope and always in strict mode. Older Node.js code uses CommonJS with `require`. In Node.js, set `\"type\": \"module\"` in `package.json` to use ESM.",
        [[`// math.js
export const PI = 3.14159;
export function area(r) { return PI * r ** 2; }
export default area;

// app.js
import area, { PI } from "./math.js";
import * as math from "./math.js";

const { area: lazy } = await import("./math.js");   // load on demand`, ""]]],
      ["Ngày giờ", "Dates and times",
        "`Date` lưu mili giây tính từ 1/1/1970 UTC, tháng đếm từ 0. Lưu và gửi thời gian ở dạng ISO UTC, chỉ đổi múi giờ khi hiển thị. API mới `Temporal` rõ ràng hơn, nhưng kiểm tra trình duyệt hỗ trợ trước khi dùng.",
        "`Date` stores milliseconds since 1 January 1970 UTC, and months count from 0. Store and send times as ISO UTC and convert time zones only for display. The newer `Temporal` API is clearer, but check browser support first.",
        [[`const d = new Date("2026-04-01T02:30:00Z");
console.log(d.toISOString(), d.getTime(), d.getUTCMonth());
console.log(new Intl.DateTimeFormat("en-GB", {
  dateStyle: "medium", timeStyle: "short", timeZone: "Asia/Tokyo",
}).format(d));`, `2026-04-01T02:30:00.000Z 1775010600000 3
1 Apr 2026, 11:30`]]]
    ]],
    ["Bất đồng bộ", "Asynchronous code", [
      ["Event loop", "The event loop",
        "JavaScript chạy code của bạn trên một thread. Việc chờ (mạng, hẹn giờ) giao cho môi trường, xong thì callback được xếp hàng. Code đồng bộ chạy hết trước, tới microtask (promise), rồi mới tới `setTimeout`. Vòng lặp nặng sẽ làm đứng cả trang.",
        "JavaScript runs your code on one thread. Waiting (network, timers) is handed to the environment, and callbacks queue up when it is done. Synchronous code finishes first, then microtasks (promises), then `setTimeout`. A heavy loop freezes the whole page.",
        [[`console.log("1 sync");
setTimeout(() => console.log("4 timeout"), 0);
Promise.resolve().then(() => console.log("3 microtask"));
console.log("2 sync");`, `1 sync
2 sync
3 microtask
4 timeout`]]],
      ["Promise", "Promises",
        "Promise đại diện cho kết quả sẽ có sau, ở một trong ba trạng thái: pending, fulfilled, rejected. `then` nhận kết quả, `catch` nhận lỗi, `finally` luôn chạy.",
        "A promise stands for a future result, in one of three states: pending, fulfilled or rejected. `then` gets the result, `catch` the error, and `finally` always runs.",
        [[`const wait = (ms, value) => new Promise((resolve) => setTimeout(resolve, ms, value));

wait(20, 5)
  .then((n) => n * 2)
  .then((n) => { throw new Error(\`stopped at \${n}\`); })
  .catch((e) => console.log("caught:", e.message))
  .finally(() => console.log("done"));`, `caught: stopped at 10
done`]]],
      ["async và await", "async and await",
        "Cách viết promise trông như code đồng bộ. Hàm `async` luôn trả về promise. Quên `await` là lỗi hay gặp nhất: bạn nhận được promise thay vì giá trị. Bắt lỗi bằng `try/catch`.",
        "A way to write promises that reads like synchronous code. An `async` function always returns a promise. Forgetting `await` is the most common mistake: you get a promise instead of the value. Catch errors with `try/catch`.",
        [[`const wait = (ms, value) => new Promise((r) => setTimeout(r, ms, value));

async function load(id) {
  if (id < 0) throw new Error("bad id");
  return wait(10, \`user \${id}\`);
}

console.log(load(1) instanceof Promise);
console.log(await load(1));
try {
  await load(-1);
} catch (e) {
  console.log("error:", e.message);
}`, `true
user 1
error: bad id`]]],
      ["Chạy song song", "Running in parallel",
        "`await` từng việc trong vòng lặp là chạy lần lượt. Các việc độc lập thì khởi động cùng lúc rồi chờ bằng `Promise.all`, chỉ cần một việc lỗi là lỗi cả. `Promise.allSettled` chờ hết và báo kết quả từng việc.",
        "Awaiting inside a loop runs things one by one. Start independent work together and wait with `Promise.all`, which fails if any one fails. `Promise.allSettled` waits for all and reports each result.",
        [[`const job = (name, ms) => new Promise((r) => setTimeout(r, ms, name));

const start = performance.now();
console.log(await Promise.all([job("a", 100), job("b", 100), job("c", 100)]));
console.log("under 250ms:", performance.now() - start < 250);

const results = await Promise.allSettled([job("ok", 5), Promise.reject(new Error("no"))]);
console.log(results.map((r) => r.status));`, `[ 'a', 'b', 'c' ]
under 250ms: true
[ 'fulfilled', 'rejected' ]`]]],
      ["fetch", "fetch",
        "Gọi HTTP, có sẵn trong trình duyệt và Node.js. `fetch` chỉ báo lỗi khi hỏng mạng; mã 404 hay 500 vẫn coi là thành công, nên phải tự kiểm tra `res.ok`. Dùng `AbortSignal.timeout` để giới hạn thời gian chờ.",
        "Makes HTTP calls, built into browsers and Node.js. `fetch` rejects only on network failure; a 404 or 500 still counts as success, so check `res.ok` yourself. Limit waiting with `AbortSignal.timeout`.",
        [[`async function createUser(user) {
  const res = await fetch("https://api.example.com/users", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(user),
    signal: AbortSignal.timeout(5000),
  });
  if (!res.ok) throw new Error(\`HTTP \${res.status}\`);
  return res.json();
}`, ""]]]
    ]],
    ["Lỗi và JSON", "Errors and JSON", [
      ["try, catch, finally", "try, catch, finally",
        "Ném `Error` chứ đừng ném chuỗi, để có stack trace. Gắn lỗi gốc vào `cause` khi bọc lại. Lỗi trong callback của `setTimeout` không rơi vào `try` bên ngoài.",
        "Throw an `Error`, never a string, so you get a stack trace. Attach the original as `cause` when wrapping. An error inside a `setTimeout` callback isn't caught by the outer `try`.",
        [[`class ConfigError extends Error {
  name = "ConfigError";
}

function readPort(text) {
  try {
    return JSON.parse(text).port;
  } catch (cause) {
    throw new ConfigError("invalid config", { cause });
  } finally {
    console.log("checked");
  }
}

console.log(readPort('{"port": 80}'));
try {
  readPort("{oops");
} catch (e) {
  console.log(e.name, "|", e.message, "|", e.cause.name);
}`, `checked
80
checked
ConfigError | invalid config | SyntaxError`]]],
      ["JSON", "JSON",
        "`JSON.stringify` bỏ qua hàm và `undefined`, đổi `Date` thành chuỗi. `JSON.parse` ném lỗi khi chuỗi hỏng. Tham số thứ ba của `stringify` là số dấu cách để in cho dễ đọc.",
        "`JSON.stringify` drops functions and `undefined` and turns a `Date` into a string. `JSON.parse` throws on broken text. The third `stringify` argument is the indentation for readable output.",
        [[`const data = { id: 1, at: new Date(0), skip: undefined, run() {}, tags: ["a"] };
const text = JSON.stringify(data);
console.log(text);
console.log(typeof JSON.parse(text).at);
console.log(JSON.stringify({ a: 1 }, null, 2));`, `{"id":1,"at":"1970-01-01T00:00:00.000Z","tags":["a"]}
string
{
  "a": 1
}`]]]
    ]],
    ["Trình duyệt và DOM", "The browser and the DOM", [
      ["Tìm và sửa phần tử", "Finding and changing elements",
        "DOM là cây object mô tả trang HTML. `querySelector` nhận CSS selector. Đưa dữ liệu người dùng vào trang bằng `textContent`; `innerHTML` chạy được mã độc (XSS) nếu dữ liệu không tin cậy.",
        "The DOM is a tree of objects describing the page. `querySelector` takes a CSS selector. Put user data in with `textContent`; `innerHTML` can run malicious code (XSS) if the data isn't trusted.",
        [[`const title = document.querySelector("h1");
title.textContent = "New title";
title.classList.toggle("active");
title.dataset.id = "42";

const li = document.createElement("li");
li.textContent = userInput;                 // safe
document.querySelector("#list").append(li);`, ""]]],
      ["Sự kiện", "Events",
        "Gắn hàm bằng `addEventListener`. Sự kiện nổi từ phần tử con lên cha, nên chỉ cần gắn một listener ở cha cho cả danh sách, kể cả phần tử thêm sau. `preventDefault` chặn hành vi mặc định như tải lại trang khi gửi form.",
        "Attach functions with `addEventListener`. Events bubble from child to parent, so one listener on the parent covers a whole list, including items added later. `preventDefault` stops default behaviour such as reloading on form submit.",
        [[`document.querySelector("#list").addEventListener("click", (event) => {
  const item = event.target.closest("li");
  if (item) item.classList.toggle("done");
});

document.querySelector("form").addEventListener("submit", (event) => {
  event.preventDefault();
  const data = Object.fromEntries(new FormData(event.target));
  console.log(data);
});`, ""]]],
      ["Lưu dữ liệu phía client", "Client-side storage",
        "`localStorage` giữ chuỗi qua các lần mở trình duyệt, `sessionStorage` mất khi đóng tab, IndexedDB cho dữ liệu lớn. Đừng để token đăng nhập trong `localStorage` vì script nào trên trang cũng đọc được; cookie `HttpOnly` an toàn hơn.",
        "`localStorage` keeps strings between visits, `sessionStorage` is lost when the tab closes, and IndexedDB holds large data. Don't keep login tokens in `localStorage`, since any script on the page can read it; an `HttpOnly` cookie is safer.",
        [[`localStorage.setItem("theme", "dark");
const theme = localStorage.getItem("theme") ?? "light";

localStorage.setItem("cart", JSON.stringify([{ id: 1, qty: 2 }]));
const cart = JSON.parse(localStorage.getItem("cart") ?? "[]");`, ""]]]
    ]],
    ["Node.js", "Node.js", [
      ["File và đường dẫn", "Files and paths",
        "Module có sẵn mang tiền tố `node:`. Dùng bản `fs/promises` để không chặn event loop. `path.join` tự chọn dấu phân cách theo hệ điều hành.",
        "Built-in modules have the `node:` prefix. Use `fs/promises` so the event loop isn't blocked. `path.join` picks the separator for the operating system.",
        [[`import { readFile, writeFile, rm } from "node:fs/promises";
import path from "node:path";

const file = path.join(import.meta.dirname, "notes.txt");
await writeFile(file, "line 1\\nline 2\\n");
const text = await readFile(file, "utf8");
console.log(text.trim().split("\\n"));
console.log(path.basename(file), path.extname(file));
await rm(file);`, `[ 'line 1', 'line 2' ]
notes.txt .txt`]]],
      ["HTTP server", "An HTTP server",
        "Node.js dựng server không cần thư viện. Dự án thật thường dùng Express, Fastify, Hono hoặc NestJS để có routing và middleware.",
        "Node.js can serve HTTP without libraries. Real projects usually use Express, Fastify, Hono or NestJS for routing and middleware.",
        [[`import { createServer } from "node:http";

const server = createServer((req, res) => {
  const { pathname } = new URL(req.url, "http://localhost");
  res.setHeader("Content-Type", "application/json");
  if (pathname === "/ping") return res.end(JSON.stringify({ ok: true }));
  res.statusCode = 404;
  res.end(JSON.stringify({ error: "not found" }));
});

await new Promise((r) => server.listen(0, r));
const base = \`http://localhost:\${server.address().port}\`;
console.log(await (await fetch(base + "/ping")).json());
console.log((await fetch(base + "/nope")).status);
server.close();
server.closeAllConnections();`, `{ ok: true }
404`]]],
      ["package.json và npm", "package.json and npm",
        "`package.json` khai báo thư viện và script. `dependencies` cần khi chạy, `devDependencies` chỉ cần khi phát triển. `^1.2.0` cho phép lên bản 1.x mới hơn; lockfile ghi phiên bản chính xác nên phải commit. CI dùng `npm ci`.",
        "`package.json` declares libraries and scripts. `dependencies` are needed at runtime and `devDependencies` only for development. `^1.2.0` allows newer 1.x versions; the lockfile records exact ones, so commit it. In CI use `npm ci`.",
        [[`npm init -y
npm install express
npm install -D vitest
npm run dev
npm ci          # exact versions from package-lock.json
npx cowsay hi   # run a package without installing it`, "", "sh"]]],
      ["Test có sẵn", "The built-in test runner",
        "Node.js có test runner riêng, chạy bằng `node --test`. Dự án dùng Vite thì Vitest tiện hơn, giao diện web thì thêm Playwright.",
        "Node.js ships its own test runner, started with `node --test`. With Vite projects Vitest is handier, and for web interfaces add Playwright.",
        [[`import test from "node:test";
import assert from "node:assert/strict";

const slugify = (s) => s.trim().toLowerCase().split(/\\s+/).join("-");

test("joins words with dashes", () => {
  assert.equal(slugify("  Hello  World "), "hello-world");
});`, ""]]]
    ]],
    ["Từ JavaScript tới framework", "From JavaScript to frameworks", [
      ["Vì sao cần framework", "Why frameworks exist",
        "Sửa DOM bằng tay thì phải nhớ cập nhật mọi chỗ khi dữ liệu đổi. Framework đảo lại: bạn mô tả giao diện theo state, còn nó lo cập nhật DOM. Đoạn dưới là ý tưởng đó thu gọn trong vài dòng.",
        "Editing the DOM by hand means remembering every place to update when data changes. Frameworks flip this: you describe the interface from state and they update the DOM. The snippet below is that idea in a few lines.",
        [[`function createStore(state, render) {
  render(state);
  return (patch) => {
    state = { ...state, ...patch };
    render(state);
  };
}
const setState = createStore({ count: 0 }, (s) => console.log(\`<button>\${s.count}</button>\`));
setState({ count: 1 });
setState({ count: 2 });`, `<button>0</button>
<button>1</button>
<button>2</button>`]]],
      ["Một component React", "A React component",
        "Component là hàm trả về JSX. `useState` giữ state qua các lần render; gọi hàm set sẽ render lại. Không sửa state trực tiếp mà tạo giá trị mới. Danh sách cần `key` ổn định.",
        "A component is a function returning JSX. `useState` keeps state between renders, and calling the setter renders again. Never edit state directly; create a new value. Lists need a stable `key`.",
        [[`import { useState } from "react";

export function Todo() {
  const [items, setItems] = useState([]);
  const [text, setText] = useState("");

  function add(event) {
    event.preventDefault();
    setItems([...items, { id: crypto.randomUUID(), text }]);
    setText("");
  }

  return (
    <form onSubmit={add}>
      <input value={text} onChange={(e) => setText(e.target.value)} />
      <ul>{items.map((i) => <li key={i.id}>{i.text}</li>)}</ul>
    </form>
  );
}`, ""]]],
      ["API với Express", "An API with Express",
        "Express gắn hàm xử lý theo phương thức và đường dẫn. Middleware chạy lần lượt trước khi tới handler. Luôn kiểm tra dữ liệu client gửi lên trước khi dùng.",
        "Express attaches handlers by method and path. Middleware runs in order before the handler. Always validate what the client sends before using it.",
        [[`import express from "express";

const app = express();
const users = [];
app.use(express.json());

app.get("/users", (req, res) => res.json(users));
app.post("/users", (req, res) => {
  const { name } = req.body ?? {};
  if (typeof name !== "string" || !name) return res.status(400).json({ error: "name required" });
  users.push({ id: users.length + 1, name });
  res.status(201).json(users.at(-1));
});

app.listen(3000);`, ""]]]
    ]]
  ],
  typescript: [
    ["Bắt đầu với TypeScript", "Getting started", [
      ["TypeScript là gì", "What TypeScript is",
        "TypeScript là JavaScript cộng thêm kiểu. Compiler `tsc` kiểm tra kiểu trước khi chạy rồi xóa hết phần kiểu, còn lại JavaScript thường. Vì vậy kiểu không tồn tại lúc chạy và không làm chương trình nhanh hơn. Mọi kiến thức JavaScript đều dùng lại được, nên học JavaScript trước.",
        "TypeScript is JavaScript plus types. The `tsc` compiler checks types before running, then strips them, leaving plain JavaScript. So types don't exist at runtime and don't make programs faster. Everything you know about JavaScript carries over, so learn that first.",
        [[`function greet(name: string): string {
  return \`hello \${name}\`;
}
console.log(greet("An"));`, `hello An`],
        [`function greet(name: string): string {
  return \`hello \${name}\`;
}
greet(42);`, `line 4: error TS2345
Argument of type 'number' is not assignable to parameter of type 'string'.`, "err"]]],
      ["Chạy file .ts", "Running .ts files",
        "Node.js 24 trở lên, Bun và Deno chạy thẳng file `.ts` bằng cách bỏ phần kiểu, nhưng không kiểm tra kiểu. Hãy chạy `tsc --noEmit` riêng trong editor và CI. Vite cũng vậy: build vẫn thành công dù kiểu sai.",
        "Node.js 24 and later, Bun and Deno run `.ts` files directly by stripping types, without checking them. Run `tsc --noEmit` separately in your editor and CI. Vite is the same: a build succeeds even when types are wrong.",
        [[`npm install -D typescript
npx tsc --init        # create tsconfig.json
npx tsc --noEmit      # check types only
node app.ts           # run, no type checking`, "", "sh"]]],
      ["tsconfig.json", "tsconfig.json",
        "`strict` bật nhóm kiểm tra quan trọng nhất, luôn nên bật. `noUncheckedIndexedAccess` nhắc rằng `arr[i]` có thể là `undefined`. `skipLibCheck` bỏ qua kiểm tra bên trong thư viện để chạy nhanh hơn.",
        "`strict` turns on the most important checks and should always be on. `noUncheckedIndexedAccess` reminds you that `arr[i]` may be `undefined`. `skipLibCheck` skips checking inside libraries for speed.",
        [[`{
  "compilerOptions": {
    "target": "es2024",
    "module": "nodenext",
    "strict": true,
    "noUncheckedIndexedAccess": true,
    "verbatimModuleSyntax": true,
    "skipLibCheck": true,
    "outDir": "dist"
  },
  "include": ["src"]
}`, ""]]],
      ["Suy luận kiểu", "Type inference",
        "Compiler tự đoán kiểu từ giá trị, nên không cần ghi kiểu cho mọi biến. Nên ghi ở tham số hàm, kiểu trả về của hàm public, và biến khởi tạo rỗng.",
        "The compiler works out types from values, so you needn't annotate every variable. Do annotate function parameters, the return types of public functions, and variables that start empty.",
        [[`let count = 1;
const names = ["An", "Binh"];
const scores: Record<string, number> = {};

scores.an = 9;
names.push("Chi");
count = "two";`, `line 7: error TS2322
Type 'string' is not assignable to type 'number'.`, "err"]]]
    ]],
    ["Các kiểu cơ bản", "Basic types", [
      ["Nguyên thủy, mảng, tuple", "Primitives, arrays, tuples",
        "Viết thường: `string`, `number`, `boolean`; đừng dùng `String`, `Number`. Mảng là `T[]`. Tuple là mảng có số phần tử và kiểu từng vị trí cố định. `readonly` chặn việc sửa mảng.",
        "Write them in lower case: `string`, `number`, `boolean`, not `String` or `Number`. Arrays are `T[]`. A tuple fixes the length and the type at each position. `readonly` blocks changes to an array.",
        [[`const tags: string[] = ["a", "b"];
const point: [x: number, y: number] = [3, 4];
const [x, y] = point;
const days: readonly string[] = ["Mon", "Tue"];
console.log(tags.length, x + y, days[0]);`, `2 7 Mon`],
        [`const days: readonly string[] = ["Mon", "Tue"];
days.push("Wed");
const point: [number, number] = [1, 2, 3];`, `line 2: error TS2339
Property 'push' does not exist on type 'readonly string[]'.
line 3: error TS2322
Type '[number, number, number]' is not assignable to type '[number, number]'.
  Source has 3 element(s) but target allows only 2.`, "err"]]],
      ["Kiểu object: type và interface", "Object types: type and interface",
        "Cả hai đều mô tả hình dạng object. `interface` mở rộng bằng `extends` và khai báo trùng tên thì tự gộp lại; `type` còn đặt tên được cho union, tuple. Chọn một kiểu và dùng nhất quán. `?` là thuộc tính có thể thiếu.",
        "Both describe the shape of an object. An `interface` extends with `extends` and merges repeated declarations; a `type` can also name unions and tuples. Pick one and stay consistent. `?` marks a property that may be missing.",
        [[`interface User {
  readonly id: number;
  name: string;
  email?: string;
}
type Admin = User & { level: number };

const root: Admin = { id: 1, name: "An", level: 9 };
console.log(root.name, root.email?.toLowerCase() ?? "no email");`, `An no email`],
        [`interface User { readonly id: number; name: string }
const u: User = { id: 1, name: "An", age: 20 };
u.id = 2;`, `line 2: error TS2353
Object literal may only specify known properties, and 'age' does not exist in type 'User'.
line 3: error TS2540
Cannot assign to 'id' because it is a read-only property.`, "err"]]],
      ["Union và literal", "Unions and literals",
        "`A | B` nghĩa là một trong các kiểu. Kết hợp với giá trị cụ thể (literal) sẽ cho một danh sách lựa chọn, editor gợi ý được và gõ sai là báo lỗi.",
        "`A | B` means one of several types. Combined with exact values (literals) it gives a list of choices that editors can complete, and typos become errors.",
        [[`type Status = "draft" | "published";
type Id = string | number;

function show(id: Id, status: Status = "draft") {
  return \`\${id}: \${status}\`;
}
console.log(show(7), show("a1", "published"));`, `7: draft a1: published`],
        [`type Status = "draft" | "published";
const s: Status = "publish";`, `line 2: error TS2820
Type '"publish"' is not assignable to type 'Status'. Did you mean '"published"'?`, "err"]]],
      ["enum hay as const", "enum or as const",
        "`enum` sinh ra code lúc chạy nên Node.js không chạy trực tiếp được bằng cách bỏ kiểu. Cách phổ biến hơn hiện nay là object `as const`: vừa có giá trị để duyệt, vừa lấy được kiểu.",
        "`enum` generates runtime code, so Node.js can't run it by stripping types alone. The more common approach now is an `as const` object: you get values to iterate and a type from the same place.",
        [[`const Role = { Admin: "admin", Guest: "guest" } as const;
type Role = (typeof Role)[keyof typeof Role];

const check = (role: Role) => role === Role.Admin;
console.log(check("admin"), check(Role.Guest), Object.values(Role));`, `true false [ 'admin', 'guest' ]`]]],
      ["any, unknown, never", "any, unknown, never",
        "`any` tắt kiểm tra kiểu và lan sang mọi nơi nó đi qua, nên tránh. `unknown` cũng nhận mọi giá trị nhưng bắt bạn kiểm tra trước khi dùng. `never` là kiểu không có giá trị nào, dùng để phát hiện nhánh còn sót.",
        "`any` turns checking off and spreads wherever it goes, so avoid it. `unknown` also accepts everything but makes you check before use. `never` has no values and helps catch missing branches.",
        [[`const a: any = "text";
a.foo.bar();            // no error, crashes at runtime

const b: unknown = "text";
b.toUpperCase();
if (typeof b === "string") b.toUpperCase();`, `line 5: error TS18046
'b' is of type 'unknown'.`, "err"]]],
      ["null và undefined", "null and undefined",
        "Khi bật `strict`, `null` và `undefined` phải khai báo rõ trong kiểu. Đây là phần bắt được nhiều lỗi thật nhất. Dấu `!` ép compiler tin rằng giá trị không trống, chỉ dùng khi chắc chắn.",
        "With `strict` on, `null` and `undefined` must appear in the type. This catches more real bugs than anything else. The `!` mark forces the compiler to trust a value isn't empty; use it only when you are certain.",
        [[`const users = [{ name: "An" }];
const found = users.find((u) => u.name === "Binh");
console.log(found.name);
console.log(found?.name);`, `line 3: error TS18048
'found' is possibly 'undefined'.`, "err"]]]
    ]],
    ["Thu hẹp kiểu", "Narrowing", [
      ["typeof, in, instanceof", "typeof, in, instanceof",
        "Sau một phép kiểm tra, compiler hiểu kiểu đã hẹp lại trong nhánh đó. Dùng `typeof` cho kiểu nguyên thủy, `instanceof` cho class, `in` để xem object có thuộc tính nào, `Array.isArray` cho mảng.",
        "After a check, the compiler knows the type is narrower in that branch. Use `typeof` for primitives, `instanceof` for classes, `in` to see whether a property exists and `Array.isArray` for arrays.",
        [[`function describe(value: string | number[] | Date | null) {
  if (value === null) return "empty";
  if (typeof value === "string") return value.toUpperCase();
  if (Array.isArray(value)) return \`\${value.length} items\`;
  return value.toISOString().slice(0, 10);
}
console.log(describe("hi"), describe([1, 2]), describe(new Date(0)), describe(null));`, `HI 2 items 1970-01-01 empty`]]],
      ["Discriminated union", "Discriminated unions",
        "Mỗi dạng dữ liệu mang một trường chung có giá trị riêng, ví dụ `kind`. Kiểm tra trường đó là biết chính xác các trường còn lại. Mẫu này mô tả trạng thái tải dữ liệu, sự kiện, kết quả API rất gọn và tránh được trạng thái vô lý.",
        "Each variant carries a shared field with its own value, such as `kind`. Check that field and the others are known exactly. This pattern neatly models loading states, events and API results, and rules out impossible states.",
        [[`type Result =
  | { kind: "loading" }
  | { kind: "ok"; data: string[] }
  | { kind: "error"; message: string };

function render(r: Result): string {
  switch (r.kind) {
    case "loading": return "...";
    case "ok": return r.data.join(", ");
    case "error": return \`failed: \${r.message}\`;
  }
}
console.log(render({ kind: "ok", data: ["a", "b"] }));
console.log(render({ kind: "error", message: "timeout" }));`, `a, b
failed: timeout`]]],
      ["Bắt buộc xử lý đủ mọi trường hợp", "Exhaustiveness checks",
        "Gán giá trị còn lại vào biến kiểu `never`. Khi ai đó thêm một dạng mới mà quên xử lý, compiler báo lỗi ngay tại chỗ này.",
        "Assign what remains to a `never` variable. When someone adds a variant and forgets to handle it, the compiler reports it right here.",
        [[`type Shape =
  | { kind: "circle"; r: number }
  | { kind: "square"; side: number }
  | { kind: "line"; length: number };

function area(s: Shape): number {
  switch (s.kind) {
    case "circle": return Math.PI * s.r ** 2;
    case "square": return s.side ** 2;
    default: {
      const missing: never = s;
      return missing;
    }
  }
}`, `line 11: error TS2322
Type '{ kind: "line"; length: number; }' is not assignable to type 'never'.`, "err"]]],
      ["Type predicate", "Type predicates",
        "Hàm trả về `value is T` dạy compiler cách nhận ra kiểu của riêng bạn. Compiler tin lời bạn chứ không kiểm tra phần thân hàm có đúng không, nên viết sai là sai âm thầm.",
        "A function returning `value is T` teaches the compiler to recognise your own type. The compiler takes your word for it and doesn't verify the body, so a wrong check fails silently.",
        [[`interface User { name: string }

function isUser(value: unknown): value is User {
  return typeof value === "object" && value !== null
    && "name" in value && typeof value.name === "string";
}

const data: unknown = JSON.parse('{"name":"An"}');
if (isUser(data)) console.log(data.name);
console.log(isUser({ name: 1 }));`, `An
false`]]]
    ]],
    ["Hàm và generic", "Functions and generics", [
      ["Kiểu của hàm", "Function types",
        "Kiểu hàm viết giống arrow function. Tham số tùy chọn có `?`, tham số có mặc định thì tự suy ra. `void` là không quan tâm giá trị trả về. Callback thường không cần ghi kiểu vì compiler suy ra từ ngữ cảnh.",
        "Function types look like arrow functions. Optional parameters take `?`, and those with defaults are inferred. `void` means the return value doesn't matter. Callbacks usually need no annotations, since the compiler infers them from context.",
        [[`type Compare = (a: number, b: number) => number;

const desc: Compare = (a, b) => b - a;

function each(list: string[], fn: (item: string, i: number) => void, prefix = "") {
  list.forEach((item, i) => fn(prefix + item, i));
}
console.log([1, 3, 2].sort(desc));
each(["a", "b"], (item, i) => console.log(i, item), "#");`, `[ 3, 2, 1 ]
0 #a
1 #b`]]],
      ["Generic", "Generics",
        "Tham số kiểu `T` nối kiểu đầu vào với kiểu đầu ra, để một hàm dùng cho nhiều kiểu mà không mất thông tin. Thường không phải ghi `T` khi gọi. Nếu `T` chỉ xuất hiện một lần thì không cần generic.",
        "A type parameter `T` links input types to output types, so one function serves many types without losing information. You rarely write `T` at the call. If `T` appears only once, you don't need a generic.",
        [[`function first<T>(list: readonly T[]): T | undefined {
  return list[0];
}
console.log(first([1, 2])?.toFixed(1), first(["a"])?.toUpperCase());

class Cache<K, V> {
  #items = new Map<K, V>();
  get(key: K, make: () => V): V {
    if (!this.#items.has(key)) this.#items.set(key, make());
    return this.#items.get(key)!;
  }
}
const cache = new Cache<string, number>();
console.log(cache.get("a", () => 1), cache.get("a", () => 2));`, `1.0 A
1 1`]]],
      ["Ràng buộc và keyof", "Constraints and keyof",
        "`extends` giới hạn `T` phải có gì. `keyof T` là union các tên thuộc tính, `T[K]` là kiểu của thuộc tính đó. Ba thứ này kết hợp lại cho hàm lấy thuộc tính không thể gõ sai tên.",
        "`extends` limits what `T` must have. `keyof T` is the union of property names and `T[K]` is that property's type. Together they give a property getter where names can't be mistyped.",
        [[`function pluck<T, K extends keyof T>(list: T[], key: K): T[K][] {
  return list.map((item) => item[key]);
}
const users = [{ name: "An", age: 20 }, { name: "Binh", age: 25 }];
console.log(pluck(users, "name"), pluck(users, "age"));

const longest = <T extends { length: number }>(a: T, b: T) => (a.length >= b.length ? a : b);
console.log(longest("tokyo", "osaka!"), longest([1], [1, 2]));`, `[ 'An', 'Binh' ] [ 20, 25 ]
osaka! [ 1, 2 ]`],
        [`function pluck<T, K extends keyof T>(list: T[], key: K): T[K][] {
  return list.map((item) => item[key]);
}
pluck([{ name: "An" }], "nmae");`, `line 4: error TS2345
Argument of type '"nmae"' is not assignable to parameter of type '"name"'.`, "err"]]],
      ["Hàm async", "Async functions",
        "Kiểu trả về là `Promise<T>`, còn `await` lấy ra `T`. Biến trong `catch` có kiểu `unknown`, phải kiểm tra trước khi đọc `message`.",
        "The return type is `Promise<T>`, and `await` unwraps `T`. The variable in `catch` is `unknown`, so check it before reading `message`.",
        [[`async function load(id: number): Promise<{ id: number; name: string }> {
  if (id < 0) throw new RangeError("bad id");
  return { id, name: \`user \${id}\` };
}

const [a, b] = await Promise.all([load(1), load(2)]);
console.log(a.name, b.name);

try {
  await load(-1);
} catch (e) {
  console.log(e instanceof Error ? e.message : String(e));
}`, `user 1 user 2
bad id`]]]
    ]],
    ["Biến đổi kiểu", "Transforming types", [
      ["Structural typing", "Structural typing",
        "TypeScript so kiểu theo hình dạng, không theo tên. Object có đủ thuộc tính là dùng được. Riêng object viết trực tiếp tại chỗ thì bị kiểm tra thêm thuộc tính thừa để bắt lỗi gõ sai.",
        "TypeScript compares types by shape, not by name. An object with the right properties fits. Object literals written in place also get an excess-property check, which catches typos.",
        [[`interface Named { name: string }
const hello = (x: Named) => \`hi \${x.name}\`;

class Dog { name = "Rex"; bark() {} }
const station = { name: "Ueno", line: "G" };
console.log(hello(new Dog()), hello(station));`, `hi Rex hi Ueno`]]],
      ["Utility type có sẵn", "Built-in utility types",
        "`Partial` cho mọi trường thành tùy chọn, `Required` ngược lại. `Pick` và `Omit` lấy hoặc bỏ bớt trường. `Record` là object với khóa và giá trị cho trước. `ReturnType`, `Awaited` lấy kiểu từ hàm và promise. Nhờ vậy chỉ cần khai báo kiểu gốc một lần.",
        "`Partial` makes every field optional and `Required` does the reverse. `Pick` and `Omit` keep or drop fields. `Record` is an object with given key and value types. `ReturnType` and `Awaited` extract types from functions and promises. That way the base type is declared once.",
        [[`interface Post { id: number; title: string; body: string }

type NewPost = Omit<Post, "id">;
type Preview = Pick<Post, "id" | "title">;

function update(post: Post, patch: Partial<NewPost>): Post {
  return { ...post, ...patch };
}
const post: Post = { id: 1, title: "Old", body: "..." };
const preview: Preview = update(post, { title: "New" });
const counts: Record<"open" | "closed", number> = { open: 3, closed: 1 };
console.log(preview.title, counts.open);`, `New 3`]]],
      ["Mapped và conditional type", "Mapped and conditional types",
        "Mapped type duyệt qua từng khóa để tạo kiểu mới. Conditional type là `if` ở tầng kiểu, `infer` lấy ra một phần của kiểu. Chủ yếu dùng khi viết thư viện; code ứng dụng dùng nhiều sẽ khó đọc.",
        "A mapped type walks over keys to build a new type. A conditional type is an `if` at the type level, and `infer` pulls out part of a type. They are mainly for libraries; heavy use makes app code hard to read.",
        [[`type Getters<T> = {
  [K in keyof T & string as \`get\${Capitalize<K>}\`]: () => T[K];
};
type Item<T> = T extends readonly (infer U)[] ? U : T;

const car: Getters<{ brand: string; year: number }> = {
  getBrand: () => "Kia",
  getYear: () => 2020,
};
const n: Item<number[]> = 5;
console.log(car.getBrand(), car.getYear(), n);`, `Kia 2020 5`]]],
      ["satisfies và as", "satisfies and as",
        "`satisfies` kiểm tra giá trị khớp với kiểu mà vẫn giữ kiểu chi tiết đã suy ra. `as` thì ép compiler tin bạn và có thể che lỗi, chỉ nên dùng khi bạn biết nhiều hơn compiler, như với phần tử DOM.",
        "`satisfies` checks that a value fits a type while keeping the detailed inferred type. `as` forces the compiler to trust you and can hide mistakes, so use it only when you know more than it does, as with DOM elements.",
        [[`type Color = string | [number, number, number];

const palette = {
  sky: "#54aed2",
  lime: [176, 204, 102],
} satisfies Record<string, Color>;

console.log(palette.sky.toUpperCase(), palette.lime[0]);`, `#54AED2 176`]]]
    ]],
    ["Class và module", "Classes and modules", [
      ["Class trong TypeScript", "Classes in TypeScript",
        "Phải khai báo kiểu của trường. `private` chỉ được kiểm tra lúc biên dịch, còn `#name` của JavaScript là private thật lúc chạy. `implements` kiểm tra class có đủ phương thức của interface. `abstract` là class chỉ để kế thừa.",
        "Fields need declared types. `private` is checked only at compile time, while JavaScript's `#name` is truly private at runtime. `implements` checks that a class has an interface's methods. An `abstract` class exists only to be extended.",
        [[`interface Store {
  get(key: string): string | undefined;
  set(key: string, value: string): void;
}

class MemoryStore implements Store {
  readonly name = "memory";
  #data = new Map<string, string>();

  get(key: string) { return this.#data.get(key); }
  set(key: string, value: string) { this.#data.set(key, value); }
}

const store: Store = new MemoryStore();
store.set("lang", "vi");
console.log(store.get("lang"), store.get("none"));`, `vi undefined`]]],
      ["import type và file .d.ts", "import type and .d.ts files",
        "`import type` bị xóa hoàn toàn khi biên dịch, tránh kéo theo code không cần. File `.d.ts` chỉ chứa kiểu, mô tả thư viện viết bằng JavaScript. Thư viện không kèm kiểu thì thử cài `@types/tên-thư-viện`.",
        "`import type` disappears completely when compiled, so no unneeded code comes along. A `.d.ts` file holds only types and describes a JavaScript library. If a library ships no types, try installing `@types/library-name`.",
        [[`import type { User } from "./types.ts";
import { save, type Options } from "./store.ts";

// legacy.d.ts: describe an untyped library
declare module "legacy-lib" {
  export function run(input: string): number;
}

// env.d.ts: extend a global type
declare global {
  interface Window { appVersion: string }
}
export {};`, ""]]]
    ]],
    ["Dùng trong dự án thật", "In real projects", [
      ["Kiểm tra dữ liệu lúc chạy", "Validating data at runtime",
        "Kiểu biến mất khi chạy, nên dữ liệu từ API, form, file không được đảm bảo dù bạn khai báo kiểu. Dùng thư viện schema như Zod hoặc Valibot ở biên hệ thống: khai báo một lần, có cả kiểm tra lẫn kiểu.",
        "Types vanish at runtime, so data from APIs, forms and files isn't guaranteed whatever you declare. Use a schema library such as Zod or Valibot at the edges: declare once and get both validation and the type.",
        [[`import { z } from "zod";

const User = z.object({
  id: z.number(),
  name: z.string().min(1),
  email: z.string().optional(),
});
type User = z.infer<typeof User>;

async function getUser(id: number): Promise<User> {
  const res = await fetch(\`/api/users/\${id}\`);
  if (!res.ok) throw new Error(\`HTTP \${res.status}\`);
  return User.parse(await res.json());   // throws if the shape is wrong
}`, ""]]],
      ["React với TypeScript", "React with TypeScript",
        "Khai báo props bằng một kiểu. State thường tự suy ra, chỉ ghi kiểu khi khởi tạo bằng `null` hoặc mảng rỗng. Kiểu sự kiện suy ra được khi viết hàm ngay trong JSX.",
        "Declare props with a type. State is usually inferred; annotate only when it starts as `null` or an empty array. Event types are inferred when the handler is written inline in JSX.",
        [[`import { useState, type ReactNode } from "react";

type Props = {
  title: string;
  onSelect?: (id: number) => void;
  children: ReactNode;
};

export function Panel({ title, onSelect, children }: Props) {
  const [picked, setPicked] = useState<number | null>(null);
  return (
    <section>
      <h2>{title} {picked}</h2>
      <button onClick={() => { setPicked(1); onSelect?.(1); }}>Pick</button>
      {children}
    </section>
  );
}`, ""]]],
      ["Chuyển dự án JavaScript sang", "Migrating from JavaScript",
        "Đi từng bước: bật `allowJs` để hai loại file sống chung, đổi đuôi từng file từ phần ít phụ thuộc nhất, cuối cùng mới bật `strict`. Chỗ chưa kịp sửa thì dùng `@ts-expect-error` thay cho `@ts-ignore`, vì nó báo khi lỗi đã hết.",
        "Go step by step: enable `allowJs` so both kinds of files coexist, rename files starting with those with the fewest dependencies, and turn on `strict` last. For spots you can't fix yet use `@ts-expect-error` rather than `@ts-ignore`, since it tells you once the error is gone.",
        [[`/** @param {number} n */
const half = (n: number) => n / 2;

// @ts-expect-error: legacy call passes a string
console.log(half("10"));`, `5`]]],
      ["Đọc thông báo lỗi", "Reading error messages",
        "Lỗi dài thì đọc dòng cuối trước, đó thường là nguyên nhân cụ thể nhất. Mã như `TS2345` tra được trên mạng. Rê chuột lên biến trong editor để xem compiler đang hiểu nó là kiểu gì.",
        "With long errors read the last line first: it is usually the most specific cause. Codes such as `TS2345` are searchable. Hover a variable in your editor to see which type the compiler thinks it has.",
        [[`interface Config { server: { port: number; host: string } }
function start(config: Config) {}

const config = { server: { port: "80", host: "localhost" } };
start(config);`, `line 5: error TS2345
Argument of type '{ server: { port: string; host: string; }; }' is not assignable to parameter of type 'Config'.
  The types of 'server.port' are incompatible between these types.
    Type 'string' is not assignable to type 'number'.`, "err"]]]
    ]]
  ],
  java: [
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
AN`]]]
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
{home=1, office=2}`]]]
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
21`]]]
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
  ],
  csharp: [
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
home: 1`]]]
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
System.Int32`]]]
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
An`]]]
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
  ],
  go: [
    ["Cú pháp và kiểu dữ liệu", "Syntax and types", [
      ["Chương trình đầu tiên", "A first program",
        "File thuộc một `package`, chương trình chạy từ hàm `main` trong `package main`. `go run` chạy thử, `go build` ra một file chạy duy nhất, không cần cài gì thêm trên server. Import hay biến không dùng tới là lỗi biên dịch. Các ví dụ sau bỏ dòng `package` và `import` cho ngắn.",
        "Files belong to a `package`, and a program starts at `main` in `package main`. `go run` tries it out and `go build` produces a single executable that needs nothing else on the server. Unused imports and variables are compile errors. Later examples leave out the `package` and `import` lines.",
        [[`package main

import "fmt"

func main() {
	name := "Go"
	fmt.Println("Hello", name)
}`, `Hello Go`]]],
      ["Biến và kiểu", "Variables and types",
        "`:=` khai báo và suy ra kiểu, chỉ dùng trong hàm. Biến chưa gán có giá trị không: `0`, `\"\"`, `false`, `nil`. Go không tự ép kiểu, kể cả giữa `int` và `float64`.",
        "`:=` declares and infers the type, inside functions only. Unassigned variables hold a zero value: `0`, `\"\"`, `false` or `nil`. Go never converts types for you, not even between `int` and `float64`.",
        [[`const Max = 100

func main() {
	var count int
	var name string
	x, y := 7, 2
	fmt.Println(count, name == "", x/y, float64(x)/float64(y), x%y)

	x, y = y, x
	fmt.Printf("%d %d %T %v\\n", x, y, 3.5, Max)
}`, `0 true 3 3.5 1
2 7 float64 100`]]],
      ["Chuỗi, byte, rune", "Strings, bytes, runes",
        "Chuỗi là dãy byte UTF-8 không sửa được. `len` đếm byte chứ không đếm ký tự. Duyệt bằng `range` cho ra từng `rune`, tức một ký tự Unicode. Gói `strings` có các hàm xử lý, `strconv` chuyển đổi số.",
        "A string is an immutable run of UTF-8 bytes. `len` counts bytes, not characters. `range` yields `rune`s, each a Unicode code point. The `strings` package has helpers and `strconv` converts numbers.",
        [[`func main() {
	s := "Hà Nội"
	fmt.Println(len(s), len([]rune(s)), s[:1])
	fmt.Println(strings.ToUpper(s), strings.Split("a,b,c", ","), strings.Contains(s, "Nội"))

	n, err := strconv.Atoi("4x")
	fmt.Println(n, err)

	var b strings.Builder
	for i := range 3 {
		fmt.Fprintf(&b, "%d;", i)
	}
	fmt.Println(b.String())
}`, `9 6 H
HÀ NỘI [a b c] true
0 strconv.Atoi: parsing "4x": invalid syntax
0;1;2;`]]]
    ]],
    ["Điều kiện và vòng lặp", "Conditions and loops", [
      ["if và switch", "if and switch",
        "Không có ngoặc tròn quanh điều kiện, ngoặc nhọn là bắt buộc. `if` có thể kèm câu lệnh khai báo, biến chỉ sống trong khối đó. `switch` không rơi xuống nhánh dưới và có thể bỏ trống giá trị để thay chuỗi if-else.",
        "No parentheses around conditions, and braces are required. `if` can include a short statement whose variable lives only in that block. `switch` doesn't fall through, and with no value it replaces an if-else chain.",
        [[`func grade(score int) string {
	switch {
	case score >= 80:
		return "A"
	case score >= 65:
		return "B"
	default:
		return "C"
	}
}

func main() {
	if g := grade(72); g != "C" {
		fmt.Println("pass", g)
	}
	switch day := "SAT"; day {
	case "SAT", "SUN":
		fmt.Println("rest")
	}
}`, `pass B
rest`]]],
      ["for", "for",
        "Go chỉ có một từ khóa lặp là `for`: dạng đầy đủ, dạng chỉ có điều kiện như `while`, dạng vô hạn, và `range`. Từ Go 1.22 có `range` trên số nguyên, và mỗi lượt lặp có biến riêng.",
        "Go has a single loop keyword, `for`: the full form, a condition-only form like `while`, an infinite one, and `range`. Since Go 1.22 you can `range` over an integer, and each iteration gets its own variable.",
        [[`func main() {
	for i := 0; i < 3; i++ {
		fmt.Print(i, " ")
	}
	for i, v := range []string{"a", "b"} {
		fmt.Print(i, v, " ")
	}
	n, steps := 27, 0
	for n != 1 {
		if n%2 == 0 {
			n /= 2
		} else {
			n = 3*n + 1
		}
		steps++
	}
	fmt.Println(steps)
}`, `0 1 2 0a 1b 111`]]]
    ]],
    ["Dữ liệu", "Data", [
      ["Slice", "Slices",
        "Slice là cửa sổ nhìn vào một mảng: gồm con trỏ, độ dài, sức chứa. `append` trả về slice mới nên phải gán lại. Cắt slice không chép dữ liệu, sửa phần cắt là sửa cả bản gốc; cần bản riêng thì dùng `slices.Clone`.",
        "A slice is a window onto an array: a pointer, a length and a capacity. `append` returns a new slice, so assign it back. Slicing copies nothing, so editing the part edits the original; use `slices.Clone` for a separate copy.",
        [[`func main() {
	nums := []int{3, 1, 2}
	nums = append(nums, 5)
	part := nums[1:3]
	part[0] = 99
	fmt.Println(nums, part, len(part), cap(part))

	own := slices.Clone(nums)
	slices.Sort(own)
	fmt.Println(own, nums[0], slices.Contains(own, 5))

	buf := make([]int, 0, 10) // length 0, capacity 10
	fmt.Println(len(buf), cap(buf))
}`, `[3 99 2 5] [99 2] 2 5
[2 3 5 99] 3 true
0 10`]]],
      ["Map", "Maps",
        "Tra khóa không có sẽ trả về giá trị không, dùng dạng hai biến để biết có thật hay không. Thứ tự duyệt map là ngẫu nhiên, muốn cố định thì sắp xếp khóa. Ghi vào map `nil` sẽ panic.",
        "A missing key returns the zero value; use the two-variable form to know whether it exists. Map iteration order is random, so sort the keys if you need it fixed. Writing to a `nil` map panics.",
        [[`func main() {
	count := map[string]int{}
	for _, w := range strings.Fields("to be or not to be") {
		count[w]++
	}
	v, ok := count["xyz"]
	fmt.Println(count["to"], v, ok, len(count))

	delete(count, "or")
	for _, k := range slices.Sorted(maps.Keys(count)) {
		fmt.Print(k, "=", count[k], " ")
	}
}`, `2 0 false 4
be=2 not=1 to=2`]]],
      ["Struct và phương thức", "Structs and methods",
        "Go không có class. Phương thức là hàm gắn với một kiểu qua receiver. Receiver con trỏ `*T` mới sửa được dữ liệu gốc. Tên viết hoa thì package khác dùng được, viết thường thì không. Nhúng struct để dùng lại thay cho kế thừa.",
        "Go has no classes. A method is a function attached to a type through a receiver. Only a pointer receiver `*T` can change the original. Capitalised names are visible to other packages, lower-case ones aren't. Embed structs to reuse code instead of inheriting.",
        [[`type Account struct {
	Owner   string
	balance int
}

func (a *Account) Deposit(n int) { a.balance += n }
func (a Account) Balance() int   { return a.balance }

type Premium struct {
	Account
	Level int
}

func main() {
	p := Premium{Account{Owner: "An"}, 3}
	p.Deposit(50)
	fmt.Println(p.Owner, p.Balance())
	fmt.Printf("%+v\\n", p)
}`, `An 50
{Account:{Owner:An balance:50} Level:3}`]]],
      ["Con trỏ", "Pointers",
        "`&` lấy địa chỉ, `*` đọc giá trị tại địa chỉ. Tham số luôn được chép, nên muốn hàm sửa biến của bạn thì truyền con trỏ. Không có phép cộng con trỏ như C, bộ nhớ do garbage collector dọn.",
        "`&` takes an address and `*` reads the value there. Arguments are always copied, so pass a pointer if a function should change your variable. There is no pointer arithmetic as in C, and the garbage collector frees memory.",
        [[`func byValue(n int)    { n++ }
func byPointer(n *int) { *n++ }

func main() {
	x := 1
	byValue(x)
	fmt.Println(x)
	byPointer(&x)
	fmt.Println(x)

	var p *int
	fmt.Println(p == nil)
}`, `1
2
true`]]]
    ]],
    ["Hàm, interface, lỗi", "Functions, interfaces, errors", [
      ["Hàm và defer", "Functions and defer",
        "Hàm trả về được nhiều giá trị và là giá trị truyền đi được. `defer` hoãn lời gọi tới khi hàm kết thúc, theo thứ tự ngược, thường để đóng file hoặc mở khóa.",
        "Functions can return several values and can be passed around. `defer` postpones a call until the function ends, in reverse order, usually to close a file or release a lock.",
        [[`func divmod(a, b int) (int, int) { return a / b, a % b }

func sum(nums ...int) (total int) {
	for _, n := range nums {
		total += n
	}
	return
}

func counter() func() int {
	n := 0
	return func() int { n++; return n }
}

func main() {
	defer fmt.Println("last")
	defer fmt.Println("second to last")

	q, r := divmod(7, 2)
	next := counter()
	fmt.Println(q, r, sum(1, 2, 3), next(), next())
}`, `3 1 6 1 2
second to last
last`]]],
      ["Interface", "Interfaces",
        "Một kiểu tự động thỏa interface khi có đủ phương thức, không cần khai báo. Interface nên nhỏ, một hai phương thức. Lấy lại kiểu cụ thể bằng type switch. `any` nhận mọi giá trị.",
        "A type satisfies an interface automatically when it has the methods; nothing is declared. Keep interfaces small, one or two methods. Recover the concrete type with a type switch. `any` accepts every value.",
        [[`type Shape interface{ Area() float64 }

type Square struct{ Side float64 }
type Rect struct{ W, H float64 }

func (s Square) Area() float64 { return s.Side * s.Side }
func (r Rect) Area() float64   { return r.W * r.H }
func (r Rect) String() string  { return fmt.Sprintf("%vx%v", r.W, r.H) }

func main() {
	for _, s := range []Shape{Square{2}, Rect{2, 3}} {
		switch v := s.(type) {
		case Square:
			fmt.Println("square", v.Side, s.Area())
		case fmt.Stringer:
			fmt.Println("printable", v, s.Area())
		}
	}
}`, `square 2 4
printable 2x3 6`]]],
      ["Xử lý lỗi", "Error handling",
        "Lỗi là giá trị trả về bình thường, kiểm tra ngay sau lời gọi. `%w` bọc lỗi gốc kèm ngữ cảnh. `errors.Is` so với một lỗi biết trước, `errors.As` lấy ra kiểu lỗi cụ thể. `panic` chỉ dành cho lỗi lập trình.",
        "Errors are ordinary return values, checked right after the call. `%w` wraps the cause with context. `errors.Is` compares with a known error and `errors.As` extracts a specific type. `panic` is only for programming mistakes.",
        [[`var ErrNotFound = errors.New("not found")

func find(id int) (string, error) {
	if id != 1 {
		return "", fmt.Errorf("find user %d: %w", id, ErrNotFound)
	}
	return "An", nil
}

func main() {
	if name, err := find(1); err == nil {
		fmt.Println(name)
	}
	_, err := find(7)
	fmt.Println(err)
	fmt.Println(errors.Is(err, ErrNotFound))
}`, `An
find user 7: not found
true`]]],
      ["Generic", "Generics",
        "Có từ Go 1.18. Tham số kiểu đặt trong ngoặc vuông, ràng buộc là một interface. Dùng cho hàm xử lý collection hoặc cấu trúc dữ liệu; phần lớn code Go vẫn không cần tới.",
        "Available since Go 1.18. Type parameters go in square brackets and constraints are interfaces. Use them for collection helpers and data structures; most Go code doesn't need them.",
        [[`func Map[T, U any](list []T, f func(T) U) []U {
	out := make([]U, 0, len(list))
	for _, v := range list {
		out = append(out, f(v))
	}
	return out
}

func Largest[T cmp.Ordered](first T, rest ...T) T {
	for _, v := range rest {
		first = max(first, v)
	}
	return first
}

func main() {
	fmt.Println(Map([]int{1, 2}, func(n int) string { return fmt.Sprint(n * 10) }))
	fmt.Println(Largest(3, 9, 4), Largest("a", "c"))
}`, `[10 20]
9 c`]]]
    ]],
    ["Chạy đồng thời", "Concurrency", [
      ["Goroutine và channel", "Goroutines and channels",
        "`go f()` chạy hàm trong một goroutine, nhẹ hơn thread nhiều. Channel chuyển dữ liệu giữa các goroutine: gửi sẽ chờ tới khi có người nhận, trừ khi channel có bộ đệm. Bên gửi đóng channel để báo hết dữ liệu.",
        "`go f()` runs a function in a goroutine, far lighter than a thread. Channels move data between goroutines: a send waits for a receiver unless the channel is buffered. The sender closes the channel to signal the end.",
        [[`func produce(n int, out chan<- int) {
	for i := range n {
		out <- i * i
	}
	close(out)
}

func main() {
	ch := make(chan int)
	go produce(4, ch)
	for v := range ch {
		fmt.Print(v, " ")
	}
	v, ok := <-ch
	fmt.Println(v, ok)
}`, `0 1 4 9 0 false`]]],
      ["WaitGroup và Mutex", "WaitGroup and Mutex",
        "`WaitGroup` chờ một nhóm goroutine xong; từ Go 1.25 có `wg.Go` cho gọn. `Mutex` bảo vệ dữ liệu dùng chung. Chạy test với `go test -race` để phát hiện hai goroutine tranh nhau một biến.",
        "`WaitGroup` waits for a group of goroutines; since Go 1.25 there is the shorter `wg.Go`. `Mutex` protects shared data. Run tests with `go test -race` to detect goroutines racing on a variable.",
        [[`func main() {
	var wg sync.WaitGroup
	var mu sync.Mutex
	total := 0
	for i := range 100 {
		wg.Go(func() {
			mu.Lock()
			defer mu.Unlock()
			total += i
		})
	}
	wg.Wait()
	fmt.Println(total)
}`, `4950`]]],
      ["select và context", "select and context",
        "`select` chờ nhiều channel, cái nào tới trước thì chạy nhánh đó. `context` truyền tín hiệu hủy và hạn thời gian qua các lớp hàm; luôn là tham số đầu tiên. Goroutine không có đường thoát sẽ bị rò rỉ.",
        "`select` waits on several channels and runs whichever is ready first. `context` carries cancellation and deadlines through your functions, always as the first parameter. A goroutine with no way out leaks.",
        [[`func slow(ctx context.Context) error {
	select {
	case <-time.After(5 * time.Second):
		return nil
	case <-ctx.Done():
		return ctx.Err()
	}
}

func main() {
	ctx, cancel := context.WithTimeout(context.Background(), 30*time.Millisecond)
	defer cancel()
	fmt.Println(slow(ctx))
}`, `context deadline exceeded`]]]
    ]],
    ["Dùng trong dự án thật", "In real projects", [
      ["Module và lệnh go", "Modules and the go command",
        "`go.mod` khai báo tên module và thư viện, `go.sum` ghi mã kiểm tra, cả hai đều commit. Mọi công cụ có sẵn trong lệnh `go`, gồm cả format và test. Thư mục `internal` chỉ module của bạn import được.",
        "`go.mod` declares the module name and libraries, `go.sum` records checksums, and both are committed. Every tool is part of the `go` command, including formatting and tests. Only your own module can import from an `internal` directory.",
        [[`go mod init example.com/app
go get github.com/jackc/pgx/v5
go mod tidy
gofmt -w .
go vet ./...
GOOS=linux GOARCH=arm64 go build -o app ./cmd/app`, "", "sh"]]],
      ["JSON", "JSON",
        "Chỉ trường viết hoa mới được xuất ra JSON. Tag đặt tên khóa, `omitempty` bỏ qua giá trị rỗng.",
        "Only capitalised fields are exported to JSON. Tags set the key name, and `omitempty` skips empty values.",
        [[`type User struct {
	Name  string \`json:"name"\`
	Email string \`json:"email,omitempty"\`
	age   int
}

func main() {
	out, _ := json.Marshal(User{Name: "An", age: 20})
	fmt.Println(string(out))

	var u User
	err := json.Unmarshal([]byte(\`{"name":"Binh","email":"b@example.com"}\`), &u)
	fmt.Println(u.Name, u.Email, err)
}`, `{"name":"An"}
Binh b@example.com <nil>`]]],
      ["HTTP server", "An HTTP server",
        "Thư viện chuẩn đủ để làm API: từ Go 1.22 router hiểu phương thức và tham số đường dẫn. Mỗi request chạy trong goroutine riêng. Ví dụ dùng `httptest` để gọi thử mà không mở cổng thật.",
        "The standard library is enough for an API: since Go 1.22 the router understands methods and path parameters. Each request runs in its own goroutine. The example uses `httptest` to call it without opening a real port.",
        [[`func routes() http.Handler {
	mux := http.NewServeMux()
	mux.HandleFunc("GET /users/{id}", func(w http.ResponseWriter, r *http.Request) {
		w.Header().Set("Content-Type", "application/json")
		json.NewEncoder(w).Encode(map[string]string{"id": r.PathValue("id")})
	})
	return mux
}

func main() {
	// real server: http.ListenAndServe(":8080", routes())
	rec := httptest.NewRecorder()
	routes().ServeHTTP(rec, httptest.NewRequest("GET", "/users/7", nil))
	fmt.Print(rec.Code, " ", rec.Body)

	rec = httptest.NewRecorder()
	routes().ServeHTTP(rec, httptest.NewRequest("POST", "/users/7", nil))
	fmt.Println(rec.Code)
}`, `200 {"id":"7"}
405`]]],
      ["Test", "Testing",
        "File kết thúc bằng `_test.go`, hàm bắt đầu bằng `Test`. Kiểu viết quen thuộc là table test: một danh sách ca, chạy từng ca bằng `t.Run`.",
        "Files end in `_test.go` and functions start with `Test`. The usual style is a table test: a list of cases, each run with `t.Run`.",
        [[`func TestSlug(t *testing.T) {
	cases := map[string]string{
		"Hello World": "hello-world",
		"  a  b ":     "a-b",
	}
	for in, want := range cases {
		t.Run(in, func(t *testing.T) {
			if got := Slug(in); got != want {
				t.Errorf("Slug(%q) = %q, want %q", in, got, want)
			}
		})
	}
}`, ""]]]
    ]]
  ],
  c: [
    ["Cú pháp và kiểu dữ liệu", "Syntax and types", [
      ["Chương trình đầu tiên", "A first program",
        "Preprocessor chép nội dung `#include` vào, compiler dịch từng file `.c` thành file object, linker ghép lại thành file chạy. `main` trả về `0` là thành công. Luôn bật cảnh báo vì compiler C cho qua rất nhiều code sai.",
        "The preprocessor pastes in `#include` files, the compiler turns each `.c` file into an object file, and the linker joins them into an executable. `main` returning `0` means success. Always enable warnings, because C compilers accept a lot of broken code.",
        [[`#include <stdio.h>

int main(void) {
    printf("Hello %s\\n", "C");
    return 0;
}`, `Hello C`],
        [`gcc -std=c17 -Wall -Wextra -g main.c -o main
./main`, "", "sh"]]],
      ["Biến và kiểu số", "Variables and number types",
        "Kích thước `int`, `long` tùy hệ thống; cần chắc chắn thì dùng `int32_t`, `uint64_t` trong `stdint.h`. Biến cục bộ chưa gán chứa giá trị rác. Số có dấu bị tràn là hành vi không xác định, số không dấu thì quay vòng.",
        "The size of `int` and `long` depends on the system; for certainty use `int32_t` and `uint64_t` from `stdint.h`. Uninitialised local variables hold garbage. Signed overflow is undefined behaviour, while unsigned wraps around.",
        [[`#include <stdio.h>
#include <stdint.h>
#include <stdbool.h>

int main(void) {
    int a = 7, b = 2;
    double half = a / (double)b;
    uint8_t byte = 255;
    byte++;
    bool ok = a > b;
    printf("%d %.1f %d %u %d\\n", a / b, half, a % b, byte, ok);
    printf("%zu %zu %zu\\n", sizeof(char), sizeof(int32_t), sizeof(double));
}`, `3 3.5 1 0 1
1 4 8`]]],
      ["printf và scanf", "printf and scanf",
        "Ký hiệu phải khớp kiểu: `%d` int, `%ld` long, `%f` double, `%c` ký tự, `%s` chuỗi, `%p` con trỏ, `%zu` cho `size_t`. Đừng dùng `%s` không giới hạn khi nhập, vì sẽ ghi tràn bộ nhớ; đọc cả dòng bằng `fgets` an toàn hơn.",
        "Format codes must match the types: `%d` int, `%ld` long, `%f` double, `%c` char, `%s` string, `%p` pointer and `%zu` for `size_t`. Never read with an unlimited `%s`, which can overflow memory; reading a line with `fgets` is safer.",
        [[`#include <stdio.h>

int main(void) {
    int day, month;
    if (sscanf("24/12", "%d/%d", &day, &month) == 2)
        printf("[%5d] [%-5d] [%05.1f] [%x]\\n", day, month, 3.14159, 255);
}`, `[   24] [12   ] [003.1] [ff]`]]]
    ]],
    ["Điều kiện, vòng lặp, hàm", "Conditions, loops, functions", [
      ["if và switch", "if and switch",
        "Số `0` là sai, khác `0` là đúng. Viết nhầm `=` thay cho `==` vẫn biên dịch được, cảnh báo `-Wall` sẽ bắt lỗi này. `switch` cần `break` ở mỗi nhánh.",
        "`0` is false and anything else is true. Writing `=` instead of `==` still compiles, but `-Wall` catches it. Each `switch` branch needs a `break`.",
        [[`#include <stdio.h>

int main(void) {
    int score = 72;
    char grade;
    if (score >= 80) grade = 'A';
    else if (score >= 65) grade = 'B';
    else grade = 'C';

    switch (grade) {
        case 'A':
        case 'B': puts("pass"); break;
        default: puts("retry");
    }
    puts(score % 2 ? "odd" : "even");
}`, `pass
even`]]],
      ["Vòng lặp", "Loops",
        "Có `for`, `while` và `do while`, dạng cuối luôn chạy ít nhất một lần. C không kiểm tra giới hạn mảng, vòng lặp đi quá một phần tử là lỗi rất hay gặp.",
        "There are `for`, `while` and `do while`, the last of which always runs at least once. C doesn't check array bounds, and looping one element too far is a classic bug.",
        [[`#include <stdio.h>

int main(void) {
    int nums[] = {3, 1, 2};
    size_t len = sizeof nums / sizeof nums[0];
    int sum = 0;
    for (size_t i = 0; i < len; i++) sum += nums[i];

    int n = 27, steps = 0;
    while (n != 1) { n = n % 2 ? 3 * n + 1 : n / 2; steps++; }
    printf("%d %d\\n", sum, steps);
}`, `6 111`]]],
      ["Hàm và file header", "Functions and header files",
        "Hàm phải được khai báo trước khi gọi. File `.h` chứa khai báo, file `.c` chứa phần thân, và `#pragma once` tránh chép trùng. Tham số luôn được chép. `static` giới hạn hàm trong một file.",
        "A function must be declared before it is called. A `.h` file holds declarations and a `.c` file the bodies, with `#pragma once` preventing double inclusion. Arguments are always copied. `static` limits a function to one file.",
        [[`#include <stdio.h>

int gcd(int a, int b);            // declaration, usually in a .h file

static int square(int x) { return x * x; }

int main(void) {
    printf("%d %d\\n", gcd(48, 18), square(5));
}

int gcd(int a, int b) { return b == 0 ? a : gcd(b, a % b); }`, `6 25`]]]
    ]],
    ["Con trỏ và bộ nhớ", "Pointers and memory", [
      ["Con trỏ", "Pointers",
        "Con trỏ là biến chứa địa chỉ. `&x` lấy địa chỉ, `*p` đọc hoặc ghi tại địa chỉ đó. Muốn hàm sửa được biến của nơi gọi thì truyền con trỏ. Đọc qua con trỏ `NULL` hoặc con trỏ đã giải phóng sẽ hỏng chương trình.",
        "A pointer is a variable holding an address. `&x` takes an address and `*p` reads or writes there. To let a function change the caller's variable, pass a pointer. Reading through `NULL` or a freed pointer breaks the program.",
        [[`#include <stdio.h>

void swap(int *a, int *b) {
    int t = *a;
    *a = *b;
    *b = t;
}

int main(void) {
    int x = 1, y = 2;
    int *p = &x;
    *p = 10;
    swap(&x, &y);
    printf("%d %d %d\\n", x, y, *p);
}`, `2 10 2`]]],
      ["Mảng và con trỏ", "Arrays and pointers",
        "Khi truyền vào hàm, mảng biến thành con trỏ tới phần tử đầu và mất thông tin độ dài, nên phải truyền độ dài kèm theo. `a[i]` chính là `*(a + i)`.",
        "Passed to a function, an array becomes a pointer to its first element and loses its length, so pass the length too. `a[i]` is exactly `*(a + i)`.",
        [[`#include <stdio.h>

int max(const int *a, size_t len) {
    int best = a[0];
    for (size_t i = 1; i < len; i++) if (a[i] > best) best = a[i];
    return best;
}

int main(void) {
    int a[4] = {3, 9, 4, 1};
    int grid[2][3] = {{1, 2, 3}, {4, 5, 6}};
    printf("%d %d %d %d\\n", max(a, 4), *(a + 2), (int)(&a[3] - a), grid[1][2]);
}`, `9 4 3 6`]]],
      ["Chuỗi", "Strings",
        "Chuỗi là mảng `char` kết thúc bằng ký tự `'\\0'`, nên mảng phải dài hơn chuỗi một ô. `strcpy` và `strcat` không kiểm tra độ dài, hãy dùng `snprintf`. So sánh bằng `strcmp`, trả về `0` là bằng nhau.",
        "A string is a `char` array ending in `'\\0'`, so the array must be one longer than the text. `strcpy` and `strcat` check no lengths; use `snprintf`. Compare with `strcmp`, where `0` means equal.",
        [[`#include <stdio.h>
#include <string.h>

int main(void) {
    char name[] = "tokyo";
    char buf[8];
    int need = snprintf(buf, sizeof buf, "%s-%d", name, 2026);
    printf("%s %d %zu %zu\\n", buf, need, strlen(name), sizeof name);
    printf("%d %s\\n", strcmp(name, "tokyo") == 0, strchr(name, 'k'));
}`, `tokyo-2 10 5 6
1 kyo`]]],
      ["malloc và free", "malloc and free",
        "Biến cục bộ nằm trên stack và mất khi hàm kết thúc. Dữ liệu sống lâu hơn hoặc kích thước chưa biết thì xin trên heap bằng `malloc`, xong phải `free` đúng một lần. Quên là rò rỉ, dùng sau khi free là lỗ hổng bảo mật.",
        "Local variables live on the stack and vanish when the function ends. For data that outlives it or has an unknown size, ask the heap with `malloc` and `free` it exactly once. Forgetting leaks memory; using it after freeing is a security hole.",
        [[`#include <stdio.h>
#include <stdlib.h>

int main(void) {
    size_t len = 0, cap = 2;
    int *list = malloc(cap * sizeof *list);
    if (!list) return 1;

    for (int i = 0; i < 5; i++) {
        if (len == cap) {
            int *bigger = realloc(list, (cap *= 2) * sizeof *list);
            if (!bigger) { free(list); return 1; }
            list = bigger;
        }
        list[len++] = i * i;
    }
    printf("%zu %zu %d\\n", len, cap, list[4]);
    free(list);
}`, `5 8 16`]]],
      ["Tìm lỗi bộ nhớ", "Finding memory errors",
        "Nhiều lỗi bộ nhớ vẫn chạy bình thường trên máy bạn rồi hỏng ở máy khác. Biên dịch với AddressSanitizer và UBSan khi phát triển để chương trình dừng ngay tại dòng sai. Valgrind làm việc tương tự mà không cần biên dịch lại.",
        "Many memory bugs run fine on your machine and fail on another. During development, compile with AddressSanitizer and UBSan so the program stops at the faulty line. Valgrind does something similar without recompiling.",
        [[`gcc -g -fsanitize=address,undefined main.c -o main && ./main
valgrind --leak-check=full ./main
gdb ./main`, "", "sh"]]]
    ]],
    ["Dữ liệu và file", "Data and files", [
      ["struct, enum, typedef", "struct, enum, typedef",
        "`struct` gom nhiều trường. Gán struct là chép toàn bộ, nên với struct lớn hãy truyền `const` con trỏ. `->` truy cập trường qua con trỏ. `enum` đặt tên cho hằng số nguyên.",
        "A `struct` groups fields. Assigning one copies all of it, so pass large ones by `const` pointer. `->` reaches a field through a pointer. An `enum` names integer constants.",
        [[`#include <stdio.h>

typedef enum { LOW, MID = 5, HIGH } Level;
typedef struct {
    const char *name;
    Level level;
} User;

void promote(User *u) { u->level = HIGH; }

int main(void) {
    User a = {.name = "An", .level = LOW};
    User b = a;
    promote(&b);
    printf("%s %d %d\\n", b.name, a.level, b.level);
}`, `An 0 6`]]],
      ["Danh sách liên kết", "A linked list",
        "Bài tập kinh điển để hiểu con trỏ: mỗi nút giữ dữ liệu và địa chỉ nút kế tiếp. Khi xóa phải lưu con trỏ kế tiếp trước khi `free`.",
        "The classic exercise for understanding pointers: each node holds data and the address of the next. When deleting, save the next pointer before calling `free`.",
        [[`#include <stdio.h>
#include <stdlib.h>

typedef struct Node { int value; struct Node *next; } Node;

Node *push(Node *head, int value) {
    Node *n = malloc(sizeof *n);
    if (!n) abort();
    *n = (Node){value, head};
    return n;
}

int main(void) {
    Node *head = NULL;
    for (int i = 1; i <= 3; i++) head = push(head, i);
    for (Node *n = head; n; n = n->next) printf("%d ", n->value);
    while (head) { Node *next = head->next; free(head); head = next; }
}`, `3 2 1`]]],
      ["Đọc và ghi file", "Reading and writing files",
        "`fopen` trả về `NULL` khi thất bại, lý do nằm trong `errno`. Luôn `fclose` để dữ liệu được ghi hết xuống đĩa. Thêm `b` vào chế độ mở khi làm việc với file nhị phân.",
        "`fopen` returns `NULL` on failure with the reason in `errno`. Always `fclose` so data reaches the disk. Add `b` to the mode for binary files.",
        [[`#include <stdio.h>
#include <string.h>
#include <errno.h>

int main(void) {
    FILE *f = tmpfile();              // or fopen("notes.txt", "w+")
    if (!f) return 1;
    fputs("line 1\\nline 2\\n", f);
    rewind(f);

    char line[64];
    while (fgets(line, sizeof line, f)) printf("> %s", line);
    fclose(f);

    if (!fopen("missing.txt", "r")) printf("%s\\n", strerror(errno));
}`, `> line 1
> line 2
No such file or directory`]]],
      ["Con trỏ hàm và macro", "Function pointers and macros",
        "Con trỏ hàm cho phép truyền hành vi, như hàm so sánh của `qsort`. Macro chỉ thay thế văn bản trước khi biên dịch, nên phải bọc ngoặc mọi tham số; khi có thể hãy dùng `static inline` hoặc `enum`.",
        "Function pointers let you pass behaviour, such as the comparator for `qsort`. Macros are plain text replacement before compiling, so wrap every parameter in parentheses; prefer `static inline` or `enum` where possible.",
        [[`#include <stdio.h>
#include <stdlib.h>

#define BAD(x) x * 2
#define GOOD(x) ((x) * 2)

int ascending(const void *a, const void *b) {
    int x = *(const int *)a, y = *(const int *)b;
    return (x > y) - (x < y);
}

int main(void) {
    int nums[] = {30, 4, 12};
    qsort(nums, 3, sizeof *nums, ascending);
    printf("%d %d %d\\n", nums[0], nums[1], nums[2]);
    printf("%d %d\\n", BAD(1 + 2), GOOD(1 + 2));
}`, `4 12 30
5 6`]]],
      ["Dự án nhiều file với CMake", "Multi-file projects with CMake",
        "CMake sinh ra file build cho Ninja, Make hoặc Visual Studio. C không có trình quản lý thư viện chính thức, thường dùng vcpkg hoặc Conan.",
        "CMake generates build files for Ninja, Make or Visual Studio. C has no official package manager; vcpkg and Conan are common choices.",
        [[`cmake_minimum_required(VERSION 3.20)
project(app C)
set(CMAKE_C_STANDARD 17)

add_executable(app src/main.c src/list.c)
target_include_directories(app PRIVATE include)
target_compile_options(app PRIVATE -Wall -Wextra)`, ""]]]
    ]]
  ],
  cpp: [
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
text`]]]
    ]],
    ["Class và bộ nhớ", "Classes and memory", [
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
    ]]
  ],
  rust: [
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
hello`]]]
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
9 c`]]]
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
error: 99999 is out of range`]]]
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
cargo fmt`, "", "sh"]]]
    ]]
  ],
  zig: [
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
zig build-exe main.zig -target aarch64-linux`, "", "sh"]]]
    ]]
  ],
  php: [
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
11 42 A,B`]]]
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
done`]]]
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
    ]]
  ],
  ruby: [
    ["Cú pháp và kiểu dữ liệu", "Syntax and types", [
      ["Chạy Ruby", "Running Ruby",
        "Ruby đề cao code đọc như câu văn. Mọi thứ đều là object, kể cả số. Ngoặc tròn khi gọi phương thức thường bỏ được. `irb` mở chế độ gõ thử từng dòng.",
        "Ruby aims for code that reads like prose. Everything is an object, numbers included. Parentheses on method calls are usually optional. `irb` opens an interactive prompt.",
        [[`name = "Ruby"
puts "Hello #{name}"
puts 5.even?, 3.7.round, -4.abs`, `Hello Ruby
false
4
4`]]],
      ["Chuỗi và symbol", "Strings and symbols",
        "Nháy kép chèn được `#{}`, nháy đơn thì không. Symbol `:name` là tên bất biến, dùng làm khóa. Phương thức kết thúc bằng `!` thường sửa tại chỗ, bằng `?` trả về đúng sai.",
        "Double quotes allow `#{}` and single quotes don't. A symbol `:name` is an immutable name used for keys. Methods ending in `!` usually modify in place and those ending in `?` return true or false.",
        [[`city = +"tokyo"
puts city.upcase, city[0, 3], city[-1], city.include?("ky")
city << "!"
city.capitalize!
puts city, city.length
puts "a,b,c".split(",").join("-"), "ab" * 2, format("%05.1f|%03d", 3.14159, 7)
puts :name.class, "42".to_i + 1, 7 / 2, 7.fdiv(2)`, `TOKYO
tok
o
true
Tokyo!
6
a-b-c
abab
003.1|007
Symbol
43
3
3.5`]]],
      ["nil và truthy", "nil and truthiness",
        "Chỉ `nil` và `false` là sai; `0` và chuỗi rỗng đều đúng. `&.` gọi an toàn khi có thể là `nil`, `||=` gán nếu đang trống.",
        "Only `nil` and `false` are falsy; `0` and the empty string are true. `&.` calls safely when something may be `nil`, and `||=` assigns if empty.",
        [[`user = nil
puts user&.name.inspect
title = user || "guest"
count ||= 10
puts title, count
puts "zero is true" if 0`, `nil
guest
10
zero is true`]]]
    ]],
    ["Điều kiện, vòng lặp, collection", "Conditions, loops, collections", [
      ["if, unless, case", "if, unless, case",
        "Điều kiện đặt được sau câu lệnh. `unless` là `if not`. `case ... in` khớp theo cấu trúc dữ liệu.",
        "A condition can follow the statement. `unless` means `if not`. `case ... in` matches the structure of data.",
        [[`score = 72
grade = case score
        when 80.. then "A"
        when 65...80 then "B"
        else "C"
        end
puts grade
puts "pass" unless score < 50

config = { db: { user: "an", port: 5432 } }
case config
in { db: { user: String => user, port: Integer => port } } if port > 1000
  puts "#{user} #{port}"
end`, `B
pass
an 5432`]]],
      ["Vòng lặp và block", "Loops and blocks",
        "Ruby ít dùng `for`, thay vào đó gọi phương thức kèm block. Block là đoạn code trong `do ... end` hoặc `{ }`, nhận tham số giữa hai dấu gạch đứng.",
        "Ruby rarely uses `for`; you call methods with a block instead. A block is code in `do ... end` or `{ }`, taking parameters between vertical bars.",
        [[`3.times { |i| print i, " " }
1.step(10, 3) { |i| print i, " " }
%w[a b].each_with_index { |s, i| print i, s, " " }

n, steps = 27, 0
until n == 1
  n = n.even? ? n / 2 : 3 * n + 1
  steps += 1
end
puts steps`, `0 1 2 1 4 7 10 0a 1b 111`]]],
      ["Array", "Arrays",
        "Mảng chứa được mọi kiểu. `map`, `select`, `reject`, `sum`, `sort_by` có sẵn. `&:name` là viết gọn cho block chỉ gọi một phương thức.",
        "Arrays hold any type. `map`, `select`, `reject`, `sum` and `sort_by` are built in. `&:name` is shorthand for a block calling one method.",
        [[`nums = [3, 1, 2]
nums << 5
p nums.sort, nums.first, nums[1..], nums.include?(5)
p nums.select(&:odd?).map { |n| n * n }, nums.sum, nums.max
p nums.partition { |n| n > 2 }, nums.each_slice(2).to_a
first, *rest = nums
p first, rest`, `[1, 2, 3, 5]
3
[1, 2, 5]
true
[9, 1, 25]
11
5
[[3, 5], [1, 2]]
[[3, 1], [2, 5]]
3
[1, 2, 5]`]]],
      ["Hash", "Hashes",
        "Hash giữ thứ tự thêm vào. `fetch` báo lỗi khi thiếu khóa, `[]` trả về `nil`. `Hash.new(0)` đặt giá trị mặc định.",
        "Hashes keep insertion order. `fetch` raises when a key is missing, `[]` returns `nil`. `Hash.new(0)` sets a default value.",
        [[`user = { name: "An", age: 20 }
user[:city] = "Hue"
p user[:phone], user.fetch(:phone, "none"), user.keys
user.each { |key, value| print key, "=", value, " " }
puts

count = Hash.new(0)
"to be or not to be".split.each { |w| count[w] += 1 }
p count, count.max_by { |_, n| n }, user.transform_values(&:to_s)
p %w[a b a].tally, (1..4).group_by(&:even?)`, `nil
"none"
[:name, :age, :city]
name=An age=20 city=Hue 
{"to" => 2, "be" => 2, "or" => 1, "not" => 1}
["to", 2]
{name: "An", age: "20", city: "Hue"}
{"a" => 2, "b" => 1}
{false => [1, 3], true => [2, 4]}`]]]
    ]],
    ["Phương thức và object", "Methods and objects", [
      ["Phương thức", "Methods",
        "Giá trị của dòng cuối được trả về tự động. Tham số có tên giúp lời gọi rõ ràng. `yield` chạy block được truyền vào.",
        "The last line's value is returned automatically. Keyword arguments make calls clear. `yield` runs the block passed in.",
        [[`def greet(name, prefix: "Hi", **extra)
  "#{prefix} #{name} #{extra.size}"
end
puts greet("An"), greet("Binh", prefix: "Yo", vip: true)

def timed(label)
  result = yield 10
  "#{label}: #{result}"
end
puts timed("sum") { |n| (1..n).sum }

square = ->(x) { x * x }
puts square.call(5), square.(6), [1, 2].map(&square).inspect`, `Hi An 0
Yo Binh 1
sum: 55
25
36
[1, 4]`]]],
      ["Class", "Classes",
        "Biến bắt đầu bằng `@` thuộc về object và luôn kín. `attr_reader`, `attr_accessor` sinh phương thức đọc ghi. `self.` khai báo phương thức của class.",
        "Variables starting with `@` belong to the object and are always private. `attr_reader` and `attr_accessor` generate accessors. `self.` defines a class method.",
        [[`class Account
  attr_reader :owner, :balance

  def initialize(owner)
    @owner = owner
    @balance = 0
  end

  def self.open(owner) = new(owner)

  def deposit(amount)
    raise ArgumentError, "amount must be positive" unless amount.positive?
    @balance += amount
    self
  end

  def to_s = "#{owner}: #{balance}"
end

puts Account.open("An").deposit(50).deposit(20)`, `An: 70`]]],
      ["Kế thừa và module", "Inheritance and modules",
        "Mỗi class kế thừa một class, nhưng `include` được nhiều module (mixin). `Comparable`, `Enumerable` cho rất nhiều phương thức chỉ từ một phương thức bạn viết. `Data.define` tạo class dữ liệu bất biến.",
        "A class inherits from one class but can `include` many modules (mixins). `Comparable` and `Enumerable` give many methods from the single one you write. `Data.define` creates an immutable data class.",
        [[`module Greets
  def hello = "I am #{name}"
end

class Animal
  include Greets
  include Comparable
  attr_reader :name, :size
  def initialize(name, size) = (@name, @size = name, size)
  def <=>(other) = size <=> other.size
end

class Dog < Animal
  def hello = super + ", woof"
end

rex = Dog.new("Rex", 5)
puts rex.hello, rex > Animal.new("Cat", 3)

Point = Data.define(:x, :y)
p Point.new(x: 1, y: 2).with(y: 9), Point.new(1, 2) == Point.new(1, 2)`, `I am Rex, woof
true
#<data Point x=1, y=9>
true`]]],
      ["Lỗi", "Errors",
        "`begin ... rescue ... ensure`. Trong phương thức có thể viết thẳng `rescue`. Nên kế thừa `StandardError` khi tạo lỗi riêng; `rescue` trống chỉ bắt nhóm này.",
        "Use `begin ... rescue ... ensure`; inside a method you can write `rescue` directly. Inherit from `StandardError` for your own errors, which is what a bare `rescue` catches.",
        [[`class ConfigError < StandardError; end

def port(text)
  n = Integer(text)
  raise ConfigError, "#{n} is out of range" unless (1..65535).cover?(n)
  n
rescue ArgumentError
  "not a number"
ensure
  print "checked "
end

puts port("80"), port("x")
begin
  port("99999")
rescue ConfigError => e
  puts "error: #{e.message}"
end`, `checked checked 80
not a number
checked error: 99999 is out of range`]]],
      ["Metaprogramming", "Metaprogramming",
        "Class vẫn mở, có thể thêm phương thức cho cả kiểu có sẵn. `define_method` sinh phương thức lúc chạy. Rails dựa nhiều vào cơ chế này; trong code thường hãy dùng ít thôi vì khó tìm nguồn gốc.",
        "Classes stay open, so you can add methods even to built-in types. `define_method` creates methods at runtime. Rails relies on this heavily; use it sparingly in ordinary code because origins become hard to trace.",
        [[`class Integer
  def minutes = self * 60
end
puts 5.minutes

class Settings
  %w[host port].each do |key|
    define_method("#{key}=") { |v| (@data ||= {})[key] = v }
    define_method(key) { @data&.fetch(key, nil) }
  end
end
s = Settings.new
s.host = "localhost"
puts s.host, s.respond_to?(:port), s.public_send(:host)`, `300
localhost
true
localhost`]]]
    ]],
    ["Dùng trong dự án thật", "In real projects", [
      ["Gem và Bundler", "Gems and Bundler",
        "Thư viện gọi là gem. `Gemfile` khai báo, `Gemfile.lock` ghi phiên bản chính xác và phải commit. Chạy lệnh qua `bundle exec` để dùng đúng phiên bản.",
        "Libraries are called gems. The `Gemfile` declares them and `Gemfile.lock` records exact versions, so commit it. Run commands through `bundle exec` to use the right versions.",
        [[`bundle init
bundle add rspec
bundle install
bundle exec rspec`, "", "sh"]]],
      ["Ruby on Rails", "Ruby on Rails",
        "Rails theo nguyên tắc quy ước thay cho cấu hình: đặt tên đúng thì các phần tự nối với nhau. Active Record biến mỗi bảng thành một class.",
        "Rails favours convention over configuration: name things right and the parts connect themselves. Active Record turns each table into a class.",
        [[`# app/models/post.rb
class Post < ApplicationRecord
  belongs_to :user
  has_many :comments, dependent: :destroy
  validates :title, presence: true, length: { maximum: 100 }
  scope :recent, -> { order(created_at: :desc).limit(10) }
end

# app/controllers/posts_controller.rb
class PostsController < ApplicationController
  def create
    @post = current_user.posts.build(params.expect(post: [:title, :body]))
    if @post.save
      redirect_to @post
    else
      render :new, status: :unprocessable_entity
    end
  end
end`, ""]]]
    ]]
  ],
  lua: [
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
Hi An	Yo Binh`]]]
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
Rex: ... woof`]]]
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
  ],
  kotlin: [
    ["Cú pháp và kiểu dữ liệu", "Syntax and types", [
      ["Chương trình đầu tiên", "A first program",
        "Kotlin chạy trên JVM và dùng chung thư viện với Java, là ngôn ngữ chính để viết app Android. Kotlin Multiplatform chia sẻ code với iOS, web, desktop. Hàm không cần nằm trong class, không cần dấu chấm phẩy.",
        "Kotlin runs on the JVM and shares Java's libraries, and it is the main language for Android apps. Kotlin Multiplatform shares code with iOS, web and desktop. Functions needn't live in a class and semicolons aren't needed.",
        [[`fun main() {
    val name = "Kotlin"
    println("Hello $name")
}`, `Hello Kotlin`]]],
      ["val, var và kiểu", "val, var and types",
        "`val` không gán lại được, `var` thì được; ưu tiên `val`. Kiểu tự suy ra. Không có ép kiểu ngầm, phải gọi `toLong`, `toDouble`.",
        "`val` can't be reassigned and `var` can; prefer `val`. Types are inferred. There is no implicit conversion, so call `toLong` or `toDouble`.",
        [[`fun main() {
    val a = 7
    var count: Int = 0
    count += a
    println("\${a / 2} \${a / 2.0} \${a.toLong()} $count")
    println("42".toInt() + 1)
    println("4x".toIntOrNull())
    println("%.2f".format(3.14159))
}`, `3 3.5 7 7
43
null
3.14`]]],
      ["Null safety", "Null safety",
        "`String` không bao giờ null, `String?` thì có thể. `?.` gọi an toàn, `?:` cho giá trị thay thế, `!!` ép và ném lỗi nếu null nên hạn chế dùng. `?.let` chạy khối lệnh khi có giá trị.",
        "`String` is never null and `String?` may be. `?.` calls safely, `?:` gives a fallback, and `!!` forces and throws on null, so avoid it. `?.let` runs a block when there is a value.",
        [[`fun find(id: Int): String? = if (id == 1) "An" else null

fun main() {
    println(find(2)?.length ?: 0)
    find(1)?.let { println("found $it") }

    val name = find(1)
    if (name != null) println(name.uppercase())   // smart cast
}`, `0
found An
AN`],
        [`fun main() {
    val name: String? = null
    println(name.length)
}`, `line 3: Only safe (?.) or non-null asserted (!!.) calls are allowed on a nullable receiver of type 'String?'.`, "err"]]],
      ["Chuỗi", "Strings",
        "`\"$x\"` và `\"${...}\"` chèn giá trị. `==` so sánh nội dung, `===` so tham chiếu. Ba dấu nháy kép cho chuỗi nhiều dòng.",
        "`\"$x\"` and `\"${...}\"` insert values. `==` compares contents and `===` references. Triple quotes make multi-line text.",
        [[`fun main() {
    val city = "tokyo"
    println("\${city.replaceFirstChar { it.uppercase() }} \${city.take(3)} \${city.last()} \${"ky" in city}")
    println("a,b,c".split(",").joinToString("-") { it.uppercase() })
    println("""
        |name: $city
        |size: \${city.length}
    """.trimMargin())
}`, `Tokyo tok o true
A-B-C
name: tokyo
size: 5`]]]
    ]],
    ["Điều kiện, vòng lặp, collection", "Conditions, loops, collections", [
      ["if và when", "if and when",
        "Cả hai đều trả về giá trị nên không cần toán tử ba ngôi. `when` khớp theo giá trị, khoảng, kiểu hoặc điều kiện.",
        "Both return values, so there is no ternary operator. `when` matches values, ranges, types or conditions.",
        [[`fun describe(x: Any) = when (x) {
    in 1..9 -> "digit"
    is String -> "text \${x.length}"
    42, 43 -> "special"
    else -> "other"
}

fun main() {
    val score = 72
    val grade = when {
        score >= 80 -> "A"
        score >= 65 -> "B"
        else -> "C"
    }
    println(grade + " " + if (score >= 50) "pass" else "fail")
    println(listOf(5, "hi", 42, 3.5).map(::describe))
}`, `B pass
[digit, text 2, special, other]`]]],
      ["Vòng lặp", "Loops",
        "`1..5` gồm cả 5, `0..<5` thì không. Có `step`, `downTo`, `withIndex`.",
        "`1..5` includes 5 and `0..<5` doesn't. There are also `step`, `downTo` and `withIndex`.",
        [[`fun main() {
    for (i in 0..<3) print("$i ")
    for (i in 10 downTo 1 step 4) print("$i ")
    for ((i, s) in listOf("a", "b").withIndex()) print("$i$s ")

    var n = 27
    var steps = 0
    while (n != 1) {
        n = if (n % 2 == 0) n / 2 else 3 * n + 1
        steps++
    }
    println(steps)
}`, `0 1 2 10 6 2 0a 1b 111`]]],
      ["Collection", "Collections",
        "`listOf`, `mapOf` chỉ đọc; `mutableListOf`, `mutableMapOf` sửa được. Có sẵn rất nhiều phép biến đổi. Dữ liệu lớn nhiều bước thì gọi `asSequence` để tính lười.",
        "`listOf` and `mapOf` are read-only; `mutableListOf` and `mutableMapOf` can change. Many transformations are built in. For large data with many steps call `asSequence` to compute lazily.",
        [[`data class Item(val name: String, val type: String, val price: Int)

fun main() {
    val items = listOf(Item("pen", "office", 2), Item("lamp", "home", 30), Item("desk", "office", 90))
    println(items.filter { it.price > 10 }.sortedByDescending { it.price }.map { it.name })
    println("\${items.sumOf { it.price }} \${items.maxBy { it.price }.name} \${items.any { it.price > 50 }}")
    println(items.groupBy { it.type }.mapValues { (_, v) -> v.size })

    val count = mutableMapOf<String, Int>()
    for (w in "to be or not to be".split(" ")) count[w] = (count[w] ?: 0) + 1
    println(count)
    println(setOf(1, 1, 2) + 5)
}`, `[desk, lamp]
122 desk true
{office=2, home=1}
{to=2, be=2, or=1, not=1}
[1, 2, 5]`]]]
    ]],
    ["Hàm và class", "Functions and classes", [
      ["Hàm và lambda", "Functions and lambdas",
        "Hàm một biểu thức viết bằng `=`. Tham số có mặc định và gọi theo tên. Lambda cuối cùng đặt được ngoài ngoặc, `it` là tham số duy nhất. Extension function thêm phương thức cho kiểu có sẵn.",
        "Single-expression functions use `=`. Parameters have defaults and can be named. A trailing lambda goes outside the parentheses, and `it` is the single parameter. Extension functions add methods to existing types.",
        [[`fun greet(name: String, prefix: String = "Hi") = "$prefix $name"
fun String.shout() = uppercase() + "!"

fun <T> repeatTo(n: Int, make: (Int) -> T): List<T> {
    val out = mutableListOf<T>()
    for (i in 0..<n) out += make(i)
    return out
}

fun main() {
    println(greet(prefix = "Yo", name = "An") + " " + "go".shout())
    println(repeatTo(3) { it * it })
    val add: (Int, Int) -> Int = { a, b -> a + b }
    println(add(2, 3))
}`, `Yo An GO!
[0, 1, 4]
5`]]],
      ["Class và data class", "Classes and data classes",
        "Constructor chính đặt ngay sau tên class. Class mặc định không kế thừa được, cần `open`. `data class` tự có `equals`, `toString`, `copy`. `object` là singleton.",
        "The primary constructor follows the class name. Classes are closed by default and need `open` to be extended. A `data class` gets `equals`, `toString` and `copy`. `object` is a singleton.",
        [[`class Account(val owner: String) {
    var balance = 0
        private set

    fun deposit(amount: Int) = apply {
        require(amount > 0) { "amount must be positive" }
        balance += amount
    }
    companion object { const val CURRENCY = "VND" }
}

data class User(val name: String, val age: Int = 18)
object Registry { val names = mutableListOf<String>() }

fun main() {
    println(Account("An").deposit(50).deposit(20).balance)
    val a = User("An")
    val (name, age) = a
    println("\${a.copy(age = 21)} \${a == User("An")} $name $age \${Account.CURRENCY}")
    Registry.names += "x"
    println(Registry.names)
}`, `70
User(name=An, age=21) true An 18 VND
[x]`]]],
      ["Interface và sealed class", "Interfaces and sealed classes",
        "`sealed` giới hạn các class con trong cùng module, nên `when` kiểm tra đủ mọi trường hợp mà không cần `else`. Mẫu này rất hay dùng cho trạng thái màn hình Android.",
        "`sealed` limits subclasses to the same module, so `when` checks every case with no `else`. It is a common pattern for Android screen state.",
        [[`sealed interface UiState {
    data object Loading : UiState
    data class Ready(val items: List<String>) : UiState
    data class Failed(val reason: String) : UiState
}

fun render(s: UiState) = when (s) {
    UiState.Loading -> "..."
    is UiState.Ready -> s.items.joinToString()
    is UiState.Failed -> "error: \${s.reason}"
}

interface Shape { val name: String; fun area(): Double; fun info() = "$name \${area()}" }
class Square(private val side: Double) : Shape {
    override val name = "Square"
    override fun area() = side * side
}

fun main() {
    println(render(UiState.Ready(listOf("a", "b"))) + " | " + render(UiState.Failed("timeout")))
    println(Square(3.0).info())
}`, `a, b | error: timeout
Square 9.0`]]],
      ["Scope function", "Scope functions",
        "`let` để xử lý giá trị và trả kết quả khác, `apply` để cấu hình object rồi trả lại chính nó, `also` để làm thêm việc phụ, `run` và `with` để gọi nhiều phương thức. Lồng nhiều tầng sẽ khó đọc.",
        "`let` transforms a value, `apply` configures an object and returns it, `also` adds a side effect, and `run` and `with` call several methods. Nesting them makes code hard to read.",
        [[`fun main() {
    val text = StringBuilder().apply {
        append("a")
        append("b")
    }.toString()
    val size = text.let { it.length * 10 }
    val list = mutableListOf(3, 1, 2).also { println("before $it") }.apply { sort() }
    println("$text $size $list \${with(list) { first() + last() }}")
}`, `before [3, 1, 2]
ab 20 [1, 2, 3] 4`]]],
      ["Lỗi", "Errors",
        "Không có checked exception. `try` là biểu thức. `use` tự đóng tài nguyên. `runCatching` gói kết quả hoặc lỗi vào `Result`.",
        "There are no checked exceptions. `try` is an expression. `use` closes resources. `runCatching` wraps a result or an error in a `Result`.",
        [[`fun port(text: String): Int {
    val n = text.toInt()
    require(n in 1..65535) { "$n is out of range" }
    return n
}

fun main() {
    val p = try { port("x") } catch (e: NumberFormatException) { 8080 }
    println(p)
    println(runCatching { port("99999") }.getOrElse { "error: \${it.message}" })
    println("a\\nb".reader().buffered().use { it.readLine() })
}`, `8080
error: 99999 is out of range
a`]]]
    ]],
    ["Coroutine và dự án", "Coroutines and projects", [
      ["Coroutine", "Coroutines",
        "Hàm `suspend` tạm dừng được mà không chặn thread. `launch` chạy không lấy kết quả, `async` trả về `Deferred` để `await`. Coroutine luôn thuộc một scope, scope bị hủy thì mọi việc bên trong dừng theo.",
        "A `suspend` function can pause without blocking its thread. `launch` runs without a result and `async` returns a `Deferred` to `await`. A coroutine always belongs to a scope, and cancelling the scope stops everything inside.",
        [[`import kotlinx.coroutines.*

suspend fun load(name: String, ms: Long): String {
    delay(ms)
    return "$name done"
}

fun main() = runBlocking {
    val a = async { load("a", 60) }
    val b = async { load("b", 30) }
    println("\${a.await()}, \${b.await()}")
    println(withTimeoutOrNull(20) { load("slow", 5000) })
    launch { println("launched") }
    println("first")
}`, `a done, b done
null
first
launched`]]],
      ["Flow", "Flow",
        "Flow là dòng dữ liệu bất đồng bộ, chỉ chạy khi có người `collect`. `StateFlow` giữ giá trị mới nhất, thường nối dữ liệu từ ViewModel ra giao diện.",
        "A Flow is an asynchronous stream that runs only when collected. `StateFlow` holds the latest value and typically links a ViewModel to the interface.",
        [[`import kotlinx.coroutines.*
import kotlinx.coroutines.flow.*

fun ticks() = flow {
    for (i in 1..5) {
        delay(5)
        emit(i)
    }
}

fun main() = runBlocking {
    ticks().filter { it % 2 == 1 }.map { it * 10 }.collect { print("$it ") }
    val state = MutableStateFlow(0)
    state.update { it + 1 }
    println(state.value)
}`, `10 30 50 1`]]],
      ["Màn hình Compose", "A Compose screen",
        "Jetpack Compose dựng giao diện Android bằng hàm `@Composable`. State đổi thì phần liên quan tự vẽ lại. `remember` giữ giá trị qua các lần vẽ.",
        "Jetpack Compose builds Android interfaces from `@Composable` functions. When state changes, the affected parts redraw. `remember` keeps a value between redraws.",
        [[`@Composable
fun Counter(modifier: Modifier = Modifier) {
    var count by rememberSaveable { mutableIntStateOf(0) }

    Column(modifier.padding(16.dp)) {
        Text("Count: $count", style = MaterialTheme.typography.titleLarge)
        Button(onClick = { count++ }) {
            Text("Add")
        }
    }
}`, ""]]],
      ["Gradle", "Gradle",
        "Dự án Kotlin build bằng Gradle, file cấu hình cũng viết bằng Kotlin.",
        "Kotlin projects build with Gradle, whose configuration is also Kotlin.",
        [[`plugins {
    kotlin("jvm") version "2.4.21"
    application
}

repositories { mavenCentral() }

dependencies {
    implementation("org.jetbrains.kotlinx:kotlinx-coroutines-core:1.10.2")
    testImplementation(kotlin("test"))
}

application { mainClass = "MainKt" }`, ""]]]
    ]]
  ],
  swift: [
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
2`]]]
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
true 9 true`]]]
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
  ],
  dart: [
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
{to: 2, be: 2, or: 1, not: 1} 2 null`]]]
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
dart test`, "", "sh"]]]
    ]]
  ],
  scala: [
    ["Cú pháp và kiểu dữ liệu", "Syntax and types", [
      ["Chương trình đầu tiên", "A first program",
        "Scala chạy trên JVM, kết hợp hướng đối tượng với lập trình hàm, là ngôn ngữ của Apache Spark và Akka. Scala 3 cho phép dùng thụt lề thay ngoặc nhọn. Các ví dụ dùng Scala 3; nhiều dự án Spark vẫn ở Scala 2.",
        "Scala runs on the JVM and combines object-oriented with functional programming; Apache Spark and Akka are written in it. Scala 3 allows indentation instead of braces. These examples use Scala 3; many Spark projects are still on Scala 2.",
        [[`@main def hello(): Unit =
  val name = "Scala"
  println(s"Hello $name")`, `Hello Scala`],
        [`scala run hello.scala
sbt new scala/scala3.g8`, "", "sh"]]],
      ["val, var, chuỗi", "val, var, strings",
        "`val` không gán lại được và là mặc định, `var` ít dùng. Kiểu tự suy ra. `s\"...\"` chèn biểu thức, `f\"...\"` có định dạng. `==` so sánh nội dung.",
        "`val` can't be reassigned and is the default; `var` is rare. Types are inferred. `s\"...\"` embeds expressions and `f\"...\"` formats. `==` compares contents.",
        [[`@main def run(): Unit =
  val a = 7
  var total = 0.0
  total += a / 2.0
  val city = "tokyo"
  println(s"\${a / 2} $total \${city.capitalize} \${city.take(3)} \${city.reverse}")
  println(f"\${3.14159}%.2f \${7}%03d")
  println("a,b,c".split(",").mkString("-") + " " + "42".toInt + " " + "4x".toIntOption)`, `3 3.5 Tokyo tok oykot
3.14 007
a-b-c 42 None`]]],
      ["if, match, vòng lặp", "if, match, loops",
        "Gần như mọi thứ là biểu thức có giá trị. `match` tách được cấu trúc dữ liệu. `for ... yield` tạo collection mới, viết gọn cho `map` và `flatMap`.",
        "Nearly everything is an expression with a value. `match` takes data structures apart. `for ... yield` builds a new collection and is shorthand for `map` and `flatMap`.",
        [[`def describe(x: Any): String = x match
  case n: Int if n > 40 => s"big $n"
  case n: Int => s"int $n"
  case first :: _ => s"list from $first"
  case (a, b) => s"pair $a $b"
  case _ => "other"

@main def run(): Unit =
  val score = 72
  println(if score >= 80 then "A" else if score >= 65 then "B" else "C")
  println(List(42, 7, List(1, 2), (1, "x"), "text").map(describe))

  val pairs = for
    x <- 1 to 3
    y <- 1 to 3
    if x < y
  yield (x, y)
  println(pairs)
  for i <- 0 until 3 do print(s"$i ")`, `B
List(big 42, int 7, list from 1, pair 1 x, other)
Vector((1,2), (1,3), (2,3))
0 1 2`]]]
    ]],
    ["Lập trình hàm", "Functional programming", [
      ["Hàm", "Functions",
        "Hàm là giá trị. `_` là tham số ngắn gọn. Hàm nhiều nhóm tham số có thể gọi từng phần. Đệ quy đuôi ghi `@tailrec` để compiler bảo đảm không tràn stack.",
        "Functions are values. `_` is a short parameter. A function with several parameter lists can be applied in parts. Mark tail recursion with `@tailrec` so the compiler guarantees no stack overflow.",
        [[`import scala.annotation.tailrec

def greet(name: String, prefix: String = "Hi") = s"$prefix $name"
def scale(factor: Int)(x: Int) = x * factor

@tailrec
def gcd(a: Int, b: Int): Int = if b == 0 then a else gcd(b, a % b)

@main def run(): Unit =
  val triple = scale(3)
  val addThenTriple = ((x: Int) => x + 1).andThen(triple)
  println(greet(prefix = "Yo", name = "An"))
  println(s"\${triple(5)} \${addThenTriple(1)} \${gcd(48, 18)}")`, `Yo An
15 6 6`]]],
      ["Collection", "Collections",
        "Mặc định bất biến: mỗi phép biến đổi trả về collection mới. `List` nhanh ở đầu, `Vector` truy cập ngẫu nhiên tốt. `LazyList` tính khi cần.",
        "Collections are immutable by default, so every operation returns a new one. `List` is fast at the front and `Vector` is good for random access. `LazyList` computes on demand.",
        [[`case class Item(name: String, kind: String, price: Int)

@main def run(): Unit =
  val items = List(Item("pen", "office", 2), Item("lamp", "home", 30), Item("desk", "office", 90))
  println(items.filter(_.price > 10).sortBy(-_.price).map(_.name))
  println(s"\${items.map(_.price).sum} \${items.maxBy(_.price).name} \${items.exists(_.price > 50)}")
  println(items.groupMapReduce(_.kind)(_ => 1)(_ + _))

  val ages = Map("An" -> 20) + ("Binh" -> 25)
  println(s"\${ages.getOrElse("Chi", 0)} \${0 :: List(1, 2)} \${Vector(1, 2) :+ 3} \${Set(1, 1, 2)}")
  println(LazyList.iterate(1)(_ * 2).takeWhile(_ < 50).toList)`, `List(desk, lamp)
122 desk true
Map(office -> 2, home -> 1)
0 List(0, 1, 2) Vector(1, 2, 3) Set(1, 2)
List(1, 2, 4, 8, 16, 32)`]]],
      ["Option, Either, Try", "Option, Either, Try",
        "Scala tránh `null` và exception: `Option` là có hoặc không, `Either` mang lỗi bên trái và kết quả bên phải, `Try` bọc code có thể ném lỗi. Nối các bước bằng `for`.",
        "Scala avoids `null` and exceptions: `Option` is present or absent, `Either` holds an error on the left and a result on the right, and `Try` wraps code that may throw. Chain steps with `for`.",
        [[`import scala.util.Try

def number(text: String): Either[String, Int] =
  Try(text.toInt).toOption.toRight(s"not a number: $text")

def port(text: String): Either[String, Int] =
  for
    n <- number(text)
    ok <- Either.cond(n > 0 && n < 65536, n, s"$n is out of range")
  yield ok

@main def run(): Unit =
  println(List("80", "x", "99999").map(port))
  println(Map("a" -> 1).get("b").map(_ * 2).getOrElse(0))
  port("443") match
    case Right(p) => println(s"port $p")
    case Left(error) => println(error)`, `List(Right(80), Left(not a number: x), Left(99999 is out of range))
0
port 443`]]]
    ]],
    ["Kiểu dữ liệu", "Types", [
      ["Class, case class, object", "Classes, case classes, objects",
        "`case class` là dữ liệu bất biến, tự có so sánh, `copy` và tách được trong `match`. `object` là singleton, thường đặt cùng tên với class để chứa hàm tạo.",
        "A `case class` is immutable data with equality, `copy` and pattern matching. `object` is a singleton, often named after a class to hold its constructors.",
        [[`class Account(val owner: String):
  private var _balance = 0
  def balance = _balance
  def deposit(amount: Int): this.type =
    require(amount > 0, "amount must be positive")
    _balance += amount
    this

object Account:
  def apply(owner: String) = new Account(owner)

case class User(name: String, age: Int = 18)

@main def run(): Unit =
  println(Account("An").deposit(50).deposit(20).balance)
  val a = User("An")
  val User(name, age) = a
  println(s"\${a.copy(age = 21)} \${a == User("An")} $name $age")`, `70
User(An,21) true An 18`]]],
      ["Trait và enum", "Traits and enums",
        "Trait giống interface nhưng có sẵn code và trộn được nhiều cái. `enum` trong Scala 3 mô tả gọn kiểu dữ liệu gồm nhiều dạng, `match` cảnh báo khi thiếu dạng nào.",
        "A trait is like an interface that can contain code, and several can be mixed in. `enum` in Scala 3 neatly describes a type with several forms, and `match` warns when one is missing.",
        [[`enum Shape:
  case Circle(r: Double)
  case Rect(w: Double, h: Double)

  def area: Double = this match
    case Circle(r) => 3.14 * r * r
    case Rect(w, h) => w * h

trait Named { def name: String; def hello = s"I am $name" }
trait Loud extends Named { override def hello = super.hello.toUpperCase + "!" }
class Dog(val name: String) extends Named, Loud

@main def run(): Unit =
  println(List(Shape.Circle(1), Shape.Rect(2, 3)).map(_.area))
  println(Dog("Rex").hello)`, `List(3.14, 6.0)
I AM REX!`]]],
      ["given, using, extension", "given, using, extension",
        "Compiler tự tìm và truyền giá trị `given` vào tham số `using`. Đây là cách làm type class: thêm khả năng cho kiểu có sẵn mà không sửa nó. Trong Scala 2 là `implicit`.",
        "The compiler finds a `given` value and passes it to a `using` parameter. This is how type classes work: adding an ability to an existing type without changing it. In Scala 2 the keyword is `implicit`.",
        [[`trait Json[T]:
  def write(value: T): String

given Json[Int] with
  def write(value: Int) = value.toString
given Json[String] with
  def write(value: String) = "\\"" + value + "\\""
given [T](using j: Json[T]): Json[List[T]] with
  def write(value: List[T]) = value.map(j.write).mkString("[", ",", "]")

extension [T](value: T)(using j: Json[T]) def toJson = j.write(value)

@main def run(): Unit =
  println(List("a", "b").toJson)
  println(42.toJson)`, `["a","b"]
42`]]]
    ]],
    ["Đồng thời và dữ liệu lớn", "Concurrency and big data", [
      ["Future", "Futures",
        "`Future` bắt đầu chạy ngay khi tạo, trên một `ExecutionContext`. Muốn chạy song song thì tạo trước rồi mới ghép bằng `for`. Dự án lớn hay dùng Cats Effect hoặc ZIO.",
        "A `Future` starts as soon as it is created, on an `ExecutionContext`. For parallel work create them first and combine with `for` afterwards. Large projects often use Cats Effect or ZIO.",
        [[`import scala.concurrent.*
import scala.concurrent.duration.*
import ExecutionContext.Implicits.global

def load(name: String, ms: Int) = Future { Thread.sleep(ms); s"$name done" }

@main def run(): Unit =
  val a = load("a", 40)
  val b = load("b", 20)
  val both = for x <- a; y <- b yield s"$x, $y"
  println(Await.result(both, 2.seconds))
  println(Await.result(Future(1 / 0).recover { case e => e.getMessage }, 1.second))`, `a done, b done
/ by zero`]]],
      ["Spark", "Spark",
        "Spark xử lý dữ liệu trên nhiều máy. Phép biến đổi chỉ lập kế hoạch, tới khi có hành động như `show` hay `write` mới chạy.",
        "Spark processes data across many machines. Transformations only build a plan; an action such as `show` or `write` runs it.",
        [[`import org.apache.spark.sql.SparkSession
import org.apache.spark.sql.functions._

val spark = SparkSession.builder.appName("sales").getOrCreate()
import spark.implicits._

spark.read.option("header", "true").csv("s3://bucket/sales.csv")
  .withColumn("amount", $"amount".cast("double"))
  .where($"amount" > 0)
  .groupBy($"city")
  .agg(sum($"amount").as("total"), count("*").as("orders"))
  .orderBy($"total".desc)
  .write.parquet("s3://bucket/report")`, ""]]],
      ["sbt", "sbt",
        "Công cụ build phổ biến nhất của Scala. `%%` tự thêm phiên bản Scala vào tên thư viện.",
        "The most common Scala build tool. `%%` appends the Scala version to the library name.",
        [[`ThisBuild / scalaVersion := "3.9.0"

lazy val root = (project in file("."))
  .settings(
    name := "app",
    libraryDependencies += "org.scalameta" %% "munit" % "1.1.0" % Test
  )`, ""]]]
    ]]
  ],
  elixir: [
    ["Cú pháp và kiểu dữ liệu", "Syntax and types", [
      ["Chạy Elixir", "Running Elixir",
        "Elixir chạy trên BEAM, máy ảo của Erlang vốn làm cho tổng đài điện thoại: chịu được hàng triệu process nhẹ và tự phục hồi khi lỗi. `iex` mở chế độ gõ thử. File `.exs` chạy thẳng, `.ex` thì biên dịch.",
        "Elixir runs on BEAM, the Erlang virtual machine built for telephone switches: it handles millions of light processes and recovers from failures. `iex` opens an interactive prompt. `.exs` files run directly and `.ex` files are compiled.",
        [[`name = "Elixir"
IO.puts("Hello #{name}")
IO.inspect([7 / 2, div(7, 2), rem(7, 2), 1_000_000])`, `Hello Elixir
[3.5, 3, 1, 1000000]`]]],
      ["Kiểu dữ liệu", "Data types",
        "Mọi dữ liệu đều bất biến. Atom `:ok` là hằng số mang tên chính nó. Tuple `{}` có kích thước cố định, list `[]` là danh sách liên kết, map `%{}` tra theo khóa. Chỉ `nil` và `false` là sai.",
        "All data is immutable. An atom `:ok` is a constant named after itself. Tuples `{}` have a fixed size, lists `[]` are linked and maps `%{}` look up by key. Only `nil` and `false` are falsy.",
        [[`user = %{name: "An", age: 20}
older = %{user | age: 21}
IO.inspect({user.age, older.age, user[:phone], Map.put(user, :city, "Hue")})

list = [1, 2, 3]
IO.inspect([0 | list] ++ [4])
IO.inspect({hd(list), tl(list), length(list), elem({:ok, 5}, 1)})
IO.inspect(String.upcase("hà nội") <> "!")
IO.inspect(String.split("a,b", ","))`, `{20, 21, nil, %{name: "An", age: 20, city: "Hue"}}
[0, 1, 2, 3, 4]
{1, [2, 3], 3, 5}
"HÀ NỘI!"
["a", "b"]`]]],
      ["Pattern matching", "Pattern matching",
        "Dấu `=` là khớp mẫu chứ không phải gán: hai bên phải khớp, và biến bên trái nhận giá trị tương ứng. `^x` dùng giá trị cũ của `x` thay vì gán lại.",
        "`=` matches a pattern rather than assigning: both sides must fit and variables on the left take the matching values. `^x` uses the existing value of `x` instead of rebinding.",
        [[`{:ok, value} = {:ok, 42}
[first | rest] = [1, 2, 3]
%{name: name} = %{name: "An", age: 20}
IO.inspect({value, first, rest, name})

x = 1
result =
  case {1, 5} do
    {^x, y} when y > 3 -> "matched #{y}"
    _ -> "no"
  end
IO.puts(result)

try do
  {:ok, _} = {:error, :timeout}
rescue
  e in MatchError -> IO.puts(Exception.message(e))
end`, `{42, 1, [2, 3], "An"}
matched 5
no match of right hand side value:

    {:error, :timeout}`]]]
    ]],
    ["Hàm và dữ liệu", "Functions and data", [
      ["Module và hàm", "Modules and functions",
        "Hàm nằm trong module, có thể có nhiều mệnh đề chọn theo mẫu. `def` công khai, `defp` riêng tư. Tên hàm luôn đi kèm số tham số, như `area/1`.",
        "Functions live in modules and can have several clauses chosen by pattern. `def` is public and `defp` private. A function is always named with its arity, such as `area/1`.",
        [[`defmodule Geometry do
  @pi 3.14

  def area({:circle, r}), do: @pi * r * r
  def area({:rect, w, h}) when w > 0 and h > 0, do: w * h
  def area(_), do: {:error, :unknown_shape}

  def greet(name, prefix \\\\ "Hi"), do: join(prefix, name)
  defp join(a, b), do: "#{a} #{b}"
end

IO.inspect(Enum.map([{:circle, 1}, {:rect, 2, 3}, :line], &Geometry.area/1))
IO.puts(Geometry.greet("An"))`, `[3.14, 6, {:error, :unknown_shape}]
Hi An`]]],
      ["Pipe và Enum", "Pipes and Enum",
        "`|>` đưa kết quả bên trái vào tham số đầu của hàm bên phải, đọc từ trên xuống. `Enum` xử lý ngay, `Stream` tính lười cho dữ liệu lớn.",
        "`|>` passes the left result as the first argument of the function on the right, reading top to bottom. `Enum` works eagerly and `Stream` lazily for large data.",
        [[`"to be or not to be"
|> String.split()
|> Enum.frequencies()
|> Enum.sort_by(fn {word, n} -> {-n, word} end)
|> IO.inspect()

items = [%{name: "pen", price: 2}, %{name: "lamp", price: 30}, %{name: "desk", price: 90}]
items |> Enum.filter(&(&1.price > 10)) |> Enum.map(& &1.name) |> IO.inspect()
IO.inspect(Enum.reduce(items, 0, fn i, sum -> i.price + sum end))

IO.inspect(for x <- 1..3, y <- 1..3, x < y, do: {x, y})
1 |> Stream.iterate(&(&1 * 2)) |> Enum.take(6) |> IO.inspect()`, `[{"be", 2}, {"to", 2}, {"not", 1}, {"or", 1}]
["lamp", "desk"]
122
[{1, 2}, {1, 3}, {2, 3}]
[1, 2, 4, 8, 16, 32]`]]],
      ["Đệ quy", "Recursion",
        "Không có vòng lặp kiểu `while`; lặp bằng đệ quy hoặc `Enum`. Đệ quy đuôi với biến tích lũy không tốn stack.",
        "There is no `while` loop; repeat with recursion or `Enum`. Tail recursion with an accumulator uses no extra stack.",
        [[`defmodule Collatz do
  def steps(n, count \\\\ 0)
  def steps(1, count), do: count
  def steps(n, count) when rem(n, 2) == 0, do: steps(div(n, 2), count + 1)
  def steps(n, count), do: steps(3 * n + 1, count + 1)
end

IO.puts(Collatz.steps(27))`, `111`]]],
      ["if, cond, with", "if, cond, with",
        "`cond` thay chuỗi if-else. `with` nối nhiều bước có thể thất bại: bước nào không khớp thì trả về ngay giá trị đó.",
        "`cond` replaces an if-else chain. `with` joins several steps that may fail: the first that doesn't match is returned at once.",
        [[`defmodule Settings do
  def port(params) do
    with {:ok, text} <- Map.fetch(params, "port"),
         {n, ""} <- Integer.parse(text),
         true <- n in 1..65_535 do
      {:ok, n}
    else
      :error -> {:error, :invalid}
      false -> {:error, :out_of_range}
      {_, rest} -> {:error, {:extra, rest}}
    end
  end
end

for p <- [%{"port" => "80"}, %{}, %{"port" => "99999"}, %{"port" => "80x"}] do
  IO.inspect(Settings.port(p))
end

score = 72
IO.puts(cond do
  score >= 80 -> "A"
  score >= 65 -> "B"
  true -> "C"
end)`, `{:ok, 80}
{:error, :invalid}
{:error, :out_of_range}
{:error, {:extra, "x"}}
B`]]],
      ["Struct và protocol", "Structs and protocols",
        "Struct là map có khóa cố định, thuộc một module. Protocol cho phép cùng một hàm hoạt động khác nhau theo kiểu.",
        "A struct is a map with fixed keys belonging to a module. A protocol lets one function behave differently per type.",
        [[`defmodule User do
  @enforce_keys [:name]
  defstruct [:name, age: 18]
end

defprotocol Describe do
  def text(value)
end
defimpl Describe, for: User do
  def text(u), do: "#{u.name} (#{u.age})"
end
defimpl Describe, for: Integer do
  def text(n), do: "number #{n}"
end

defmodule Main do
  def run do
    user = %User{name: "An"}
    IO.inspect(%{user | age: 21})
    IO.puts(Describe.text(user) <> ", " <> Describe.text(7))
  end
end
Main.run()`, `%User{name: "An", age: 21}
An (18), number 7`]]]
    ]],
    ["Process và dự án", "Processes and projects", [
      ["Process", "Processes",
        "Process của BEAM nhẹ hơn thread rất nhiều, không chia sẻ bộ nhớ, chỉ gửi tin nhắn cho nhau. `Task` chạy việc song song và lấy kết quả.",
        "BEAM processes are far lighter than threads, share no memory and only send messages. `Task` runs work in parallel and collects results.",
        [[`parent = self()
spawn(fn -> send(parent, {:result, Enum.sum(1..100)}) end)

receive do
  {:result, n} -> IO.puts("got #{n}")
after
  1000 -> IO.puts("timed out")
end

1..4
|> Task.async_stream(fn n -> Process.sleep(10); n * n end)
|> Enum.map(fn {:ok, n} -> n end)
|> IO.inspect()`, `got 5050
[1, 4, 9, 16]`]]],
      ["GenServer", "GenServer",
        "Khuôn mẫu cho process giữ trạng thái. `call` chờ trả lời, `cast` thì không. Tin nhắn được xử lý lần lượt nên không cần khóa.",
        "The template for a process that keeps state. `call` waits for a reply and `cast` doesn't. Messages are handled one at a time, so no locks are needed.",
        [[`defmodule Counter do
  use GenServer

  def start_link(n), do: GenServer.start_link(__MODULE__, n, name: __MODULE__)
  def add(n), do: GenServer.cast(__MODULE__, {:add, n})
  def value, do: GenServer.call(__MODULE__, :value)

  @impl true
  def init(n), do: {:ok, n}
  @impl true
  def handle_cast({:add, n}, state), do: {:noreply, state + n}
  @impl true
  def handle_call(:value, _from, state), do: {:reply, state, state}
end

{:ok, _pid} = Counter.start_link(10)
Counter.add(5)
Counter.add(1)
IO.puts(Counter.value())`, `16`]]],
      ["Supervisor", "Supervisors",
        "Triết lý là cứ để lỗi xảy ra: process hỏng thì supervisor khởi động lại từ trạng thái sạch, thay vì viết code phòng thủ khắp nơi.",
        "The philosophy is to let it crash: when a process fails, its supervisor restarts it from a clean state instead of defensive code everywhere.",
        [[`defmodule Worker do
  use Agent
  def start_link(_), do: Agent.start_link(fn -> 0 end, name: __MODULE__)
end

{:ok, _} = Supervisor.start_link([Worker], strategy: :one_for_one)
Agent.update(Worker, &(&1 + 5))
old = Process.whereis(Worker)
IO.puts(Agent.get(Worker, & &1))

Process.exit(old, :kill)
Process.sleep(50)
IO.puts("restarted: #{Process.whereis(Worker) != old}, state: #{Agent.get(Worker, & &1)}")`, `5
restarted: true, state: 0`]]],
      ["Mix và Phoenix", "Mix and Phoenix",
        "Mix tạo dự án, tải thư viện từ Hex, chạy test. Phoenix là web framework chính; LiveView làm giao diện thời gian thực mà gần như không viết JavaScript.",
        "Mix creates projects, fetches libraries from Hex and runs tests. Phoenix is the main web framework; LiveView builds real-time interfaces with almost no JavaScript.",
        [[`mix new app
mix deps.get
mix test
mix phx.new shop
mix phx.server`, "", "sh"],
        [`defmodule ShopWeb.CounterLive do
  use ShopWeb, :live_view

  def mount(_params, _session, socket), do: {:ok, assign(socket, count: 0)}

  def handle_event("add", _params, socket) do
    {:noreply, update(socket, :count, &(&1 + 1))}
  end

  def render(assigns) do
    ~H"""
    <p>Count: {@count}</p>
    <button phx-click="add">Add</button>
    """
  end
end`, ""]]]
    ]]
  ],
  haskell: [
    ["Cú pháp và kiểu dữ liệu", "Syntax and types", [
      ["Chương trình đầu tiên", "A first program",
        "Haskell là ngôn ngữ hàm thuần: hàm chỉ phụ thuộc tham số, tác dụng phụ như in ra màn hình phải ghi rõ trong kiểu `IO`. Giá trị chỉ được tính khi cần. GHC là compiler, `ghci` để gõ thử.",
        "Haskell is a purely functional language: a function depends only on its arguments, and side effects such as printing are marked with the `IO` type. Values are computed only when needed. GHC is the compiler and `ghci` the interactive prompt.",
        [[`main :: IO ()
main = do
  let name = "Haskell"
  putStrLn ("Hello " ++ name)`, `Hello Haskell`],
        [`runghc Main.hs
ghc -O2 Main.hs -o main`, "", "sh"]]],
      ["Kiểu và biểu thức", "Types and expressions",
        "Dòng `::` khai báo kiểu, compiler tự suy ra được nhưng nên viết cho hàm chính. Không có biến gán lại. Gọi hàm không cần ngoặc. `$` thay cho cặp ngoặc tới cuối dòng.",
        "A `::` line declares a type; the compiler can infer it, but write it for top-level functions. There is no reassignment. Function calls need no parentheses. `$` replaces parentheses up to the end of the line.",
        [[`square :: Int -> Int
square x = x * x

average :: Double -> Double -> Double
average a b = (a + b) / 2

main :: IO ()
main = do
  print (7 \`div\` 2, 7 \`mod\` 2, 7 / 2, 2 ^ 10)
  print $ square 5 + 1
  print $ average 3 (fromIntegral (square 2))
  print (if square 3 > 8 then "big" else "small", 'a' < 'b', not True)`, `(3,1,3.5,1024)
26
3.5
("big",True,False)`]]],
      ["List và chuỗi", "Lists and strings",
        "List là danh sách liên kết cùng kiểu. `:` thêm vào đầu, `++` nối. `String` là list ký tự, chương trình thật nên dùng `Data.Text`. List comprehension giống ký hiệu tập hợp trong toán.",
        "A list is linked and holds one type. `:` adds to the front and `++` joins. `String` is a list of characters; real programs should use `Data.Text`. List comprehensions resemble set notation in maths.",
        [[`import Data.Char (toUpper)

main :: IO ()
main = do
  let nums = [3, 1, 2]
  print (0 : nums ++ [9], length nums, sum nums, maximum nums)
  print [(x, y) | x <- [1 .. 3], y <- [1 .. 3], x < y]
  print (map toUpper "tokyo", take 3 "tokyo", reverse "tokyo", words "a b c")
  print (take 5 (iterate (* 2) 1), takeWhile (< 20) [x * x | x <- [1 ..]])`, `([0,3,1,2,9],3,6,3)
[(1,2),(1,3),(2,3)]
("TOKYO","tok","oykot",["a","b","c"])
([1,2,4,8,16],[1,4,9,16])`]]]
    ]],
    ["Hàm và dữ liệu", "Functions and data", [
      ["Khớp mẫu và guard", "Pattern matching and guards",
        "Định nghĩa hàm bằng nhiều dòng, mỗi dòng một mẫu. Guard `|` chọn theo điều kiện. Thay vì vòng lặp thì dùng đệ quy hoặc hàm có sẵn. `where` đặt tên cho phần phụ.",
        "Define a function with several lines, one pattern each. A guard `|` chooses by condition. Instead of loops use recursion or library functions. `where` names helper parts.",
        [[`grade :: Int -> Char
grade s
  | s >= 80 = 'A'
  | s >= 65 = 'B'
  | otherwise = 'C'

total :: [Int] -> Int
total [] = 0
total (x : xs) = x + total xs

collatz :: Int -> Int
collatz n = go n 0
  where
    go 1 steps = steps
    go m steps
      | even m = go (m \`div\` 2) (steps + 1)
      | otherwise = go (3 * m + 1) (steps + 1)

main :: IO ()
main = print (grade 72, total [1, 2, 3], collatz 27)`, `('B',6,111)`]]],
      ["Hàm bậc cao", "Higher-order functions",
        "Mọi hàm thật ra nhận một tham số, nên truyền thiếu sẽ được hàm mới. Dấu chấm ghép hai hàm. `foldr`, `foldl'` gộp list thành một giá trị.",
        "Every function really takes one parameter, so passing fewer gives a new function. The dot composes two functions. `foldr` and `foldl'` reduce a list to a value.",
        [[`import Data.List (sortBy, foldl')
import Data.Ord (comparing, Down (..))
import qualified Data.Map as Map

main :: IO ()
main = do
  let addTen = (+ 10)
      shout = (++ "!") . concatMap (replicate 2)
  print (map addTen [1, 2], filter even [1 .. 6], shout "ab")
  print (foldr (\\x acc -> x * 10 + acc) 0 [1, 2, 3])

  let count = foldl' (\\m w -> Map.insertWith (+) w (1 :: Int) m) Map.empty (words "to be or not to be")
  print (Map.toList count)
  print (sortBy (comparing (Down . snd)) (Map.toList count) !! 0, Map.lookup "xyz" count)`, `([11,12],[2,4,6],"aabb!")
60
[("be",2),("not",1),("or",1),("to",2)]
(("be",2),Nothing)`]]],
      ["Kiểu dữ liệu riêng", "Custom data types",
        "`data` mô tả các dạng mà giá trị có thể có. Cú pháp record đặt tên cho trường và tạo bản sao có sửa. `deriving` tự sinh so sánh, in ra. `newtype` bọc một kiểu mà không tốn gì khi chạy.",
        "`data` lists the forms a value can take. Record syntax names the fields and makes changed copies. `deriving` generates comparison and printing. `newtype` wraps a type at no runtime cost.",
        [[`data Shape = Circle Double | Rect Double Double deriving (Show, Eq)

data User = User {name :: String, age :: Int} deriving (Show, Eq)

data Tree a = Leaf | Node (Tree a) a (Tree a)

insert :: Ord a => a -> Tree a -> Tree a
insert x Leaf = Node Leaf x Leaf
insert x t@(Node l v r)
  | x < v = Node (insert x l) v r
  | x > v = Node l v (insert x r)
  | otherwise = t

toList :: Tree a -> [a]
toList Leaf = []
toList (Node l v r) = toList l ++ [v] ++ toList r

area :: Shape -> Double
area (Circle r) = 3.14 * r * r
area (Rect w h) = w * h

main :: IO ()
main = do
  print (map area [Circle 1, Rect 2 3])
  let an = User {name = "An", age = 20}
  print (an {age = 21})
  print (toList (foldr insert Leaf [3, 1, 2, 3 :: Int]))`, `[3.14,6.0]
User {name = "An", age = 21}
[1,2,3]`]]],
      ["Type class", "Type classes",
        "Type class là nhóm hàm mà một kiểu cam kết có, giống interface nhưng cài được cho kiểu có sẵn. `Eq`, `Ord`, `Show`, `Num` đều là type class.",
        "A type class is a set of functions a type promises to have, like an interface that can be added to existing types. `Eq`, `Ord`, `Show` and `Num` are all type classes.",
        [[`class Describe a where
  describe :: a -> String
  describe _ = "something"
  shout :: a -> String
  shout x = describe x ++ "!"

instance Describe Bool where
  describe True = "yes"
  describe False = "no"

instance Describe Int

instance Describe a => Describe [a] where
  describe xs = concatMap describe xs

largest :: Ord a => [a] -> a
largest = foldr1 max

main :: IO ()
main = do
  putStrLn (shout True ++ " " ++ describe (1 :: Int) ++ " " ++ describe [True, False])
  print (largest [3, 9, 4 :: Int], largest "tokyo")`, `yes! something yesno
(9,'y')`]]]
    ]],
    ["Maybe, monad, IO", "Maybe, monads, IO", [
      ["Maybe và Either", "Maybe and Either",
        "Không có null: `Maybe` là `Just x` hoặc `Nothing`. `Either` mang lý do lỗi ở `Left`. Khối `do` nối nhiều bước, gặp lỗi đầu tiên là dừng.",
        "There is no null: `Maybe` is `Just x` or `Nothing`. `Either` carries the failure reason in `Left`. A `do` block chains steps and stops at the first failure.",
        [[`import Text.Read (readMaybe)

port :: String -> Either String Int
port text = do
  n <- maybe (Left ("not a number: " ++ text)) Right (readMaybe text)
  if n > 0 && n < 65536 then Right n else Left (show n ++ " is out of range")

main :: IO ()
main = do
  mapM_ (print . port) ["80", "x", "99999"]
  print (fmap (* 2) (Just 4), (+) <$> Just 1 <*> Nothing)
  print (lookup "a" [("a", 1), ("b", 2)] >>= \\x -> if x > 0 then Just (x + 1) else Nothing)`, `Right 80
Left "not a number: x"
Left "99999 is out of range"
(Just 8,Nothing)
Just 2`]]],
      ["Functor, Applicative, Monad", "Functor, Applicative, Monad",
        "`fmap` áp hàm vào giá trị trong hộp. Applicative áp hàm khi cả hai đều ở trong hộp. Monad (`>>=`) cho bước sau phụ thuộc kết quả bước trước. List, `Maybe`, `IO` đều theo cùng luật này.",
        "`fmap` applies a function to a value in a box. Applicative applies a function when both are boxed. Monad (`>>=`) lets the next step depend on the previous result. Lists, `Maybe` and `IO` all follow the same laws.",
        [[`safeDiv :: Int -> Int -> Maybe Int
safeDiv _ 0 = Nothing
safeDiv a b = Just (a \`div\` b)

main :: IO ()
main = do
  print (Just 100 >>= (\`safeDiv\` 5) >>= (\`safeDiv\` 2))
  print (Just 100 >>= (\`safeDiv\` 0) >>= (\`safeDiv\` 2))
  print (do x <- [1, 2]; y <- "ab"; pure (x, y))
  print (traverse (safeDiv 60) [2, 3], traverse (safeDiv 60) [2, 0])`, `Just 10
Nothing
[(1,'a'),(1,'b'),(2,'a'),(2,'b')]
(Just [30,20],Nothing)`]]],
      ["IO", "IO",
        "`<-` lấy kết quả ra khỏi hành động IO, `let` cho giá trị thuần. Nên giữ phần tính toán là hàm thuần, chỉ vỏ ngoài mới dùng IO. Biến đổi được có `IORef`, đồng thời an toàn có `STM`.",
        "`<-` takes a result out of an IO action and `let` names pure values. Keep the computation in pure functions and only the outer shell in IO. `IORef` gives mutable variables and `STM` safe concurrency.",
        [[`import Control.Exception (evaluate, try, ArithException)
import Control.Monad (forM_, when)
import Data.IORef

main :: IO ()
main = do
  counter <- newIORef (0 :: Int)
  forM_ [1 .. 10] $ \\i -> when (even i) (modifyIORef counter (+ i))
  readIORef counter >>= print

  result <- try (evaluate (1 \`div\` (0 :: Int))) :: IO (Either ArithException Int)
  putStrLn (either (\\e -> "error: " ++ show e) show result)`, `30
error: divide by zero`]]],
      ["Cabal và Stack", "Cabal and Stack",
        "Thư viện nằm trên Hackage. GHCup cài GHC, Cabal, Stack và language server. Một cách dùng phổ biến là viết công cụ xử lý ngôn ngữ, như Pandoc và ShellCheck.",
        "Libraries live on Hackage. GHCup installs GHC, Cabal, Stack and the language server. A common use is language-processing tools such as Pandoc and ShellCheck.",
        [[`ghcup tui
cabal init
cabal build
cabal run
cabal test`, "", "sh"]]]
    ]]
  ],
  r: [
    ["Cú pháp và kiểu dữ liệu", "Syntax and types", [
      ["Chạy R", "Running R",
        "R là ngôn ngữ cho thống kê và vẽ biểu đồ, thường dùng trong RStudio. Gán bằng `<-`. Chỉ số đếm từ 1. Mọi số đơn thực ra là vector dài 1.",
        "R is a language for statistics and plotting, usually used in RStudio. Assign with `<-`. Indexes start at 1. A single number is really a vector of length 1.",
        [[`name <- "R"
cat("Hello", name, "\\n")
print(7 %/% 2)
print(c(7 / 2, 7 %% 2, 2^10, length(name)))`, `Hello R 
[1] 3
[1]    3.5    1.0 1024.0    1.0`]]],
      ["Vector", "Vectors",
        "Phép toán áp cho cả vector, không cần vòng lặp. Lọc bằng điều kiện trong ngoặc vuông. Chỉ số âm là bỏ phần tử đó. Vector ngắn được lặp lại cho đủ độ dài, đôi khi gây lỗi khó thấy.",
        "Operations apply to whole vectors, so no loop is needed. Filter with a condition in square brackets. A negative index drops that element. A shorter vector is recycled to fit, which can hide bugs.",
        [[`x <- c(3, 9, 4, 1)
x * 2
x[x > 3]
x[-1]
c(sum = sum(x), mean = mean(x), sd = sd(x))
sort(x, decreasing = TRUE)
seq(0, 1, by = 0.25)
which.max(x)`, `[1]  6 18  8  2
[1] 9 4
[1] 9 4 1
     sum     mean       sd 
17.00000  4.25000  3.40343 
[1] 9 4 3 1
[1] 0.00 0.25 0.50 0.75 1.00
[1] 2`]]],
      ["Kiểu và giá trị thiếu", "Types and missing values",
        "Kiểu cơ bản: numeric, integer (`5L`), character, logical. `NA` là thiếu dữ liệu và lan ra mọi phép tính, nên phải có `na.rm = TRUE`. `NULL` là không có gì.",
        "Basic types are numeric, integer (`5L`), character and logical. `NA` means missing data and spreads through every calculation, hence `na.rm = TRUE`. `NULL` is nothing at all.",
        [[`sapply(list(3.5, 5L, "a", TRUE, NULL), class)
v <- c(1, NA, 3)
mean(v)
mean(v, na.rm = TRUE)
is.na(v)
c(1, "a", TRUE)
as.numeric("42") + 1`, `[1] "numeric"   "integer"   "character" "logical"   "NULL"     
[1] NA
[1] 2
[1] FALSE  TRUE FALSE
[1] "1"    "a"    "TRUE"
[1] 43`]]],
      ["Chuỗi và factor", "Strings and factors",
        "`paste0` nối chuỗi, áp được cho cả vector. Factor lưu dữ liệu phân loại với các mức có thứ tự, ảnh hưởng tới thứ tự trên biểu đồ.",
        "`paste0` joins text and works on whole vectors. A factor stores categories with ordered levels, which controls the order on charts.",
        [[`paste0("item_", 1:3)
toupper("tokyo")
substr("tokyo", 1, 3)
strsplit("a,b,c", ",")[[1]]
sprintf("%.2f and %03d", 3.14159, 7L)
gsub("[aeiou]", "*", "tokyo")

size <- factor(c("L", "S", "M", "S"), levels = c("S", "M", "L"))
table(size)`, `[1] "item_1" "item_2" "item_3"
[1] "TOKYO"
[1] "tok"
[1] "a" "b" "c"
[1] "3.14 and 007"
[1] "t*ky*"
size
S M L 
2 1 1`]]]
    ]],
    ["Điều khiển và hàm", "Control flow and functions", [
      ["if và vòng lặp", "if and loops",
        "`if` chỉ nhận một giá trị; với cả vector dùng `ifelse`. Có `for`, `while`, nhưng thường thay bằng phép toán vector vì nhanh và gọn hơn.",
        "`if` takes a single value; for a whole vector use `ifelse`. There are `for` and `while`, but vector operations are usually faster and shorter.",
        [[`score <- 72
grade <- if (score >= 80) "A" else if (score >= 65) "B" else "C"
grade
ifelse(c(80, 40, 65) >= 50, "pass", "fail")

for (s in c("a", "b")) cat(s, "")
n <- 27; steps <- 0
while (n != 1) {
  n <- if (n %% 2 == 0) n / 2 else 3 * n + 1
  steps <- steps + 1
}
cat(steps, "\\n")`, `[1] "B"
[1] "pass" "fail" "pass"
a b 111`]]],
      ["Hàm và apply", "Functions and apply",
        "Biểu thức cuối là giá trị trả về. `sapply`, `lapply` áp hàm lên từng phần tử. `|>` đưa kết quả sang hàm tiếp theo. `\\(x)` là hàm viết gọn.",
        "The last expression is the return value. `sapply` and `lapply` apply a function to each element. `|>` passes a result to the next function. `\\(x)` is a short function.",
        [[`bmi <- function(weight, height = 1.7) {
  stopifnot(weight > 0)
  round(weight / height^2, 1)
}
bmi(60)
bmi(height = 1.8, weight = 75)

sapply(1:4, \\(x) x^2)
c(5, 2, 8) |> sort() |> rev() |> head(2)

result <- tryCatch(bmi(-1), error = function(e) "invalid weight")
result`, `[1] 20.8
[1] 23.1
[1]  1  4  9 16
[1] 8 5
[1] "invalid weight"`]]],
      ["List", "Lists",
        "List chứa được nhiều kiểu khác nhau. `$tên` và `[[\"tên\"]]` lấy phần tử, `[\"tên\"]` trả về list con.",
        "A list holds mixed types. `$name` and `[[\"name\"]]` fetch an element, while `[\"name\"]` returns a smaller list.",
        [[`user <- list(name = "An", age = 20, tags = c("dev", "data"))
user$name
user[["tags"]][2]
user$city <- "Hue"
names(user)
str(user)`, `[1] "An"
[1] "data"
[1] "name" "age"  "tags" "city"
List of 4
 $ name: chr "An"
 $ age : num 20
 $ tags: chr [1:2] "dev" "data"
 $ city: chr "Hue"`]]]
    ]],
    ["Phân tích dữ liệu", "Data analysis", [
      ["Data frame", "Data frames",
        "Bảng dữ liệu, mỗi cột là một vector cùng độ dài. Truy cập dạng `df[hàng, cột]`. `summary` cho cái nhìn đầu tiên. Đọc file bằng `read.csv`.",
        "A table where each column is a vector of equal length. Access it as `df[rows, columns]`. `summary` gives a first look. Read files with `read.csv`.",
        [[`df <- data.frame(
  city = c("Hue", "Hanoi", "Hue", "Hanoi"),
  month = c(1, 1, 2, 2),
  sales = c(10, 25, 14, 31)
)
df[df$sales > 12, c("city", "sales")]
df$tax <- df$sales * 0.1
nrow(df)
aggregate(sales ~ city, data = df, FUN = sum)
df[order(-df$sales), ][1:2, ]
summary(df$sales)`, `   city sales
2 Hanoi    25
3   Hue    14
4 Hanoi    31
[1] 4
   city sales
1 Hanoi    56
2   Hue    24
   city month sales tax
4 Hanoi     2    31 3.1
2 Hanoi     1    25 2.5
   Min. 1st Qu.  Median    Mean 3rd Qu.    Max. 
   10.0    13.0    19.5    20.0    26.5    31.0`]]],
      ["dplyr", "dplyr",
        "Bộ tidyverse là cách làm phổ biến hiện nay: mỗi động từ một việc, nối bằng `|>`. Tên cột viết thẳng, không cần nháy.",
        "The tidyverse is today's common approach: one verb per job, joined with `|>`. Column names are written directly without quotes.",
        [[`library(dplyr)

sales |>
  filter(year == 2026, amount > 0) |>
  mutate(tax = amount * 0.1) |>
  group_by(city) |>
  summarise(total = sum(amount), orders = n()) |>
  arrange(desc(total)) |>
  left_join(regions, by = "city")`, ""]]],
      ["Biểu đồ với ggplot2", "Charts with ggplot2",
        "Ghép biểu đồ từ nhiều lớp: dữ liệu, ánh xạ cột vào trục và màu (`aes`), rồi hình vẽ (`geom_`). Các lớp nối bằng dấu `+`.",
        "Build a chart from layers: data, a mapping of columns to axes and colours (`aes`), then shapes (`geom_`). Layers join with `+`.",
        [[`library(ggplot2)

ggplot(mtcars, aes(x = wt, y = mpg, colour = factor(cyl))) +
  geom_point(size = 3) +
  geom_smooth(method = "lm", se = FALSE) +
  labs(x = "Weight", y = "Miles per gallon", colour = "Cylinders") +
  theme_minimal()

ggsave("cars.png", width = 7, height = 4)`, ""]]],
      ["Thống kê", "Statistics",
        "R có sẵn kiểm định và hồi quy. Công thức `y ~ x` đọc là y phụ thuộc x. `mtcars` là bộ dữ liệu có sẵn để tập.",
        "Tests and regression are built in. The formula `y ~ x` reads as y depends on x. `mtcars` is a built-in practice dataset.",
        [[`model <- lm(mpg ~ wt, data = mtcars)
round(coef(model), 2)
round(summary(model)$r.squared, 3)
round(predict(model, data.frame(wt = 3)), 1)

test <- t.test(mpg ~ am, data = mtcars)
test$p.value < 0.05
round(cor(mtcars$mpg, mtcars$wt), 2)

set.seed(1)
round(quantile(rnorm(1000), c(0.025, 0.975)), 1)`, `(Intercept)          wt 
      37.29       -5.34 
[1] 0.753
   1 
21.3 
[1] TRUE
[1] -0.87
 2.5% 97.5% 
 -2.1   2.0`]]],
      ["Gói và báo cáo", "Packages and reports",
        "Gói tải từ CRAN. `renv` khóa phiên bản cho từng dự án. Quarto trộn chữ, code và biểu đồ thành báo cáo HTML, PDF. Shiny làm ứng dụng web từ R.",
        "Packages come from CRAN. `renv` pins versions per project. Quarto mixes text, code and charts into HTML or PDF reports. Shiny builds web apps from R.",
        [[`install.packages("tidyverse")

install.packages("renv")
renv::init()
renv::snapshot()

library(shiny)
ui <- fluidPage(
  sliderInput("n", "Samples", 10, 500, 100),
  plotOutput("hist")
)
server <- function(input, output) {
  output$hist <- renderPlot(hist(rnorm(input$n)))
}
shinyApp(ui, server)`, ""]]]
    ]]
  ],
  julia: [
    ["Cú pháp và kiểu dữ liệu", "Syntax and types", [
      ["Chạy Julia", "Running Julia",
        "Julia dành cho tính toán khoa học: viết ngắn như Python nhưng biên dịch ra mã máy lúc chạy, tốc độ gần C. Lần gọi hàm đầu tiên chậm hơn vì phải biên dịch. Chỉ số đếm từ 1.",
        "Julia targets scientific computing: as concise as Python but compiled to machine code at runtime, with speed near C. The first call to a function is slower because it compiles. Indexes start at 1.",
        [[`name = "Julia"
println("Hello $name")
println(7 / 2, " ", 7 ÷ 2, " ", 7 % 2, " ", 2^10, " ", 1 // 3 + 1 // 6)`, `Hello Julia
3.5 3 1 1024 1//2`]]],
      ["Kiểu và chuỗi", "Types and strings",
        "Kiểu là tùy chọn và chủ yếu để chọn phương thức. Hỗ trợ sẵn phân số, số phức, số lớn tùy ý. Chuỗi nối bằng `*`. Viết được `2x` thay cho `2 * x`.",
        "Types are optional and mainly used to choose methods. Fractions, complex numbers and big integers are built in. Strings join with `*`. You can write `2x` for `2 * x`.",
        [[`x = 3
println(typeof(x), " ", typeof(2.5), " ", typeof("a"), " ", typeof('a'))
println(2x + 1, " ", big(2)^70, " ", (1 + 2im) * im)
println("to" * "kyo", " ", uppercase("tokyo"), " ", "tokyo"[1:3], " ", parse(Int, "42") + 1)
println(join(split("a,b,c", ","), "-"), " ", round(3.14159, digits = 2))
println(something(nothing, "default"))`, `Int64 Float64 String Char
7 1180591620717411303424 -2 + 1im
tokyo TOKYO tok 43
a-b-c 3.14
default`]]],
      ["if và vòng lặp", "if and loops",
        "Khối kết thúc bằng `end`. Vòng lặp nhanh ngang phép toán trên mảng, không cần né như Python. Điều kiện phải là `Bool`.",
        "Blocks finish with `end`. Loops are as fast as array operations, so there's no need to avoid them as in Python. Conditions must be `Bool`.",
        [[`score = 72
grade = score >= 80 ? "A" : score >= 65 ? "B" : "C"
println(grade)

for i in 1:3, j in 1:3
    i < j && print((i, j), " ")
end
for (i, s) in enumerate(["a", "b"])
    print(i, s, " ")
end

function collatz(n)
    steps = 0
    while n != 1
        n = iseven(n) ? n ÷ 2 : 3n + 1
        steps += 1
    end
    steps
end
println(collatz(27))`, `B
(1, 2) (1, 3) (2, 3) 1a 2b 111`]]]
    ]],
    ["Hàm và kiểu", "Functions and types", [
      ["Hàm", "Functions",
        "Hàm ngắn viết trên một dòng. Tham số sau dấu `;` gọi theo tên. Dấu chấm áp hàm bất kỳ lên từng phần tử. Tên kết thúc bằng `!` là hàm sửa tham số.",
        "Short functions fit on one line. Parameters after `;` are named. A dot applies any function element by element. A name ending in `!` means the function modifies its argument.",
        [[`square(x) = x^2
greet(name; prefix = "Hi") = "$prefix $name"

println(square(5), " ", square.([1, 2, 3]), " ", greet("An", prefix = "Yo"))
println(map(x -> x + 1, [1, 2]), " ", filter(isodd, 1:6), " ", sum(square, 1:3))

v = [3, 1, 2]
sort!(v)
lo, hi = extrema(v)
println(v, " ", lo, " ", hi)
[1, 2, 3, 4] |> sum |> sqrt |> println`, `25 [1, 4, 9] Yo An
[2, 3] [1, 3, 5] 14
[1, 2, 3] 1 3
3.1622776601683795`]]],
      ["Multiple dispatch", "Multiple dispatch",
        "Ý tưởng trung tâm của Julia: một hàm có nhiều phương thức, được chọn theo kiểu của mọi tham số chứ không chỉ object đầu tiên. Nhờ vậy các thư viện viết riêng rẽ vẫn ghép với nhau được.",
        "Julia's central idea: one function has many methods, chosen by the types of all arguments rather than just the first object. This lets independently written libraries work together.",
        [[`abstract type Shape end
struct Circle <: Shape
    r::Float64
end
struct Rect <: Shape
    w::Float64
    h::Float64
end

area(c::Circle) = 3.14 * c.r^2
area(r::Rect) = r.w * r.h
info(s::Shape) = "$(nameof(typeof(s))) $(area(s))"

meet(a::Shape, b::Shape) = "generic"
meet(a::Circle, b::Rect) = "circle and rect"

println(info.([Circle(1), Rect(2, 3)]))
println(meet(Circle(1), Rect(1, 1)), ", ", meet(Rect(1, 1), Rect(1, 1)))

Base.:+(a::Rect, b::Rect) = Rect(a.w + b.w, a.h + b.h)
println(Rect(1, 2) + Rect(3, 4))`, `["Circle 3.14", "Rect 6.0"]
circle and rect, generic
Rect(4.0, 6.0)`]]],
      ["Lỗi", "Errors",
        "`try ... catch ... finally`, ném bằng `throw` hoặc `error`. Hàm có thể không tìm thấy thường trả về `nothing`.",
        "Use `try ... catch ... finally` and raise with `throw` or `error`. Functions that may find nothing usually return `nothing`.",
        [[`function port(text)
    n = tryparse(Int, text)
    n === nothing && error("not a number: $text")
    1 <= n <= 65535 || throw(DomainError(n, "out of range"))
    n
end

for t in ["80", "x", "99999"]
    try
        println(port(t))
    catch e
        println(e isa ErrorException ? e.msg : "bad value $(e.val)")
    end
end
println(findfirst(==(5), [1, 2]) === nothing)`, `80
not a number: x
bad value 99999
true`]]]
    ]],
    ["Mảng và khoa học", "Arrays and science", [
      ["Mảng và ma trận", "Arrays and matrices",
        "Mảng nhiều chiều có sẵn trong ngôn ngữ. Phép có dấu chấm (`.*`) làm trên từng phần tử, `*` là nhân ma trận. Cắt mảng tạo bản sao, dùng `@view` để tránh.",
        "Multidimensional arrays are part of the language. Dotted operators (`.*`) work element by element and `*` is matrix multiplication. Slicing copies; use `@view` to avoid it.",
        [[`using LinearAlgebra

A = [2 1; 1 3]
b = [3, 5]
println(A * A, " ", A .* A)
println(A \\ b, " ", det(A), " ", A')
println(size(A), " ", A[1, :], " ", A[A .> 1])

v = collect(1:5)
push!(v, 6)
println(v[end], " ", v[2:3], " ", [x^2 for x in v if iseven(x)])
println(sum(A, dims = 1), " ", zeros(2))`, `[5 5; 5 10] [4 1; 1 9]
[0.8, 1.4] 5.0 [2 1; 1 3]
(2, 2) [2, 1] [2, 3]
6 [2, 3] [4, 16, 36]
[3 4] [0.0, 0.0]`]]],
      ["Dict, Set, tuple", "Dicts, sets, tuples",
        "`Dict` tra theo khóa, không giữ thứ tự. Named tuple gọn như một struct nhỏ. Tuple không sửa được.",
        "A `Dict` looks up by key and keeps no order. A named tuple is like a tiny struct. Tuples can't be changed.",
        [[`count = Dict{String,Int}()
for w in split("to be or not to be")
    count[w] = get(count, w, 0) + 1
end
println(sort(collect(count)))
println(haskey(count, "xyz"), " ", length(Set([1, 1, 2])))

user = (name = "An", age = 20)
println(user.name, " ", merge(user, (age = 21,)))`, `["be" => 2, "not" => 1, "or" => 1, "to" => 2]
false 2
An (name = "An", age = 21)`]]],
      ["Thống kê và tốc độ", "Statistics and speed",
        "Đặt code trong hàm vì biến toàn cục làm chậm. Hàm nên trả về cùng một kiểu trong mọi nhánh. Đo bằng `@time` hoặc gói BenchmarkTools, kiểm tra kiểu bằng `@code_warntype`.",
        "Put code in functions, because globals slow it down. A function should return one type on every branch. Measure with `@time` or BenchmarkTools and check types with `@code_warntype`.",
        [[`using Statistics, Random

function estimate_pi(n)
    hits = 0
    for _ in 1:n
        hits += rand()^2 + rand()^2 <= 1
    end
    4hits / n
end

Random.seed!(1)
println(abs(estimate_pi(10^7) - pi) < 0.01)
data = [2, 4, 4, 5, 9]
println(mean(data), " ", median(data), " ", round(std(data), digits = 2))
println(round(cor([1, 2, 3], [2, 4, 7]), digits = 3))`, `true
4.8 4.0 2.59
0.993`]]],
      ["Song song", "Parallelism",
        "`Threads.@threads` chia vòng lặp ra nhiều thread, phải khởi động bằng `julia -t auto`. Nhiều thread cùng ghi thì dùng `Atomic` hoặc khóa. `@async` hợp với việc chờ I/O.",
        "`Threads.@threads` splits a loop across threads; start with `julia -t auto`. For shared writes use `Atomic` or a lock. `@async` suits waiting on I/O.",
        [[`total = Threads.Atomic{Int}(0)
Threads.@threads for i in 1:1000
    Threads.atomic_add!(total, i)
end
println(total[])

tasks = [@async (sleep(0.02); i^2) for i in 1:4]
println(fetch.(tasks))`, `500500
[1, 4, 9, 16]`]]],
      ["Gói và môi trường", "Packages and environments",
        "Trình quản lý gói có sẵn, mỗi dự án có `Project.toml` và `Manifest.toml` riêng. Hay dùng: DataFrames, Plots, DifferentialEquations, JuMP, Flux.",
        "The package manager is built in, and each project has its own `Project.toml` and `Manifest.toml`. Popular packages are DataFrames, Plots, DifferentialEquations, JuMP and Flux.",
        [[`using Pkg
Pkg.activate(".")
Pkg.add(["DataFrames", "Plots"])

using DataFrames, Plots
df = DataFrame(city = ["Hue", "Hanoi", "Hue"], sales = [10, 25, 14])
combine(groupby(df, :city), :sales => sum => :total)

x = range(0, 2pi, length = 100)
plot(x, sin.(x), label = "sin", xlabel = "x")
savefig("sin.png")`, ""]]]
    ]]
  ],
  solidity: [
    ["Cơ bản", "Basics", [
      ["Hợp đồng đầu tiên", "A first contract",
        "Solidity viết smart contract chạy trên EVM: Ethereum và các chuỗi tương thích như Base, Arbitrum, Polygon. Contract đã triển khai thì không sửa được, và mỗi lệnh ghi đều tốn phí gas. Cách học nhanh nhất là Remix, chạy ngay trên trình duyệt.",
        "Solidity writes smart contracts for the EVM: Ethereum and compatible chains such as Base, Arbitrum and Polygon. A deployed contract can't be edited, and every write costs gas. The quickest way to learn is Remix, which runs in the browser.",
        [[`// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

contract Counter {
    uint256 public count;

    function increment() external {
        count += 1;
    }
}`, ""]]],
      ["Kiểu dữ liệu", "Data types",
        "Không có số thực: tiền tính bằng đơn vị nhỏ nhất, `1 ether` là `10^18` wei. Biến chưa gán có giá trị 0. Từ bản 0.8, tràn số tự làm giao dịch thất bại.",
        "There are no floating-point numbers: money is counted in the smallest unit, and `1 ether` is `10^18` wei. Unassigned variables are 0. Since 0.8, overflow makes the transaction fail.",
        [[`contract Types {
    uint256 public total = 100;       // 0 to 2^256 - 1
    int256 public delta = -5;
    bool public open = true;
    address public owner = msg.sender;
    bytes32 public id = keccak256("order-1");
    string public name = "Shop";

    uint256 public constant FEE = 0.01 ether;
    uint256 public immutable startedAt = block.timestamp;

    enum Status { Pending, Paid, Shipped }
    Status public status = Status.Paid;
}`, ""]]],
      ["Struct, mapping, mảng", "Structs, mappings, arrays",
        "`mapping` tra theo khóa, không duyệt được và không biết có bao nhiêu khóa. Tránh lặp qua mảng dài không giới hạn vì có thể hết gas và kẹt vĩnh viễn.",
        "A `mapping` looks up by key, but can't be iterated or counted. Avoid looping over an unbounded array, since it may run out of gas and get stuck forever.",
        [[`contract Orders {
    struct Order {
        address buyer;
        uint96 amount;
        bool paid;
    }

    Order[] public orders;
    mapping(address => uint256) public spent;
    mapping(address => mapping(address => bool)) public trusted;

    function add(uint96 amount) external returns (uint256 id) {
        id = orders.length;
        orders.push(Order({buyer: msg.sender, amount: amount, paid: false}));
        spent[msg.sender] += amount;
    }
}`, ""]]],
      ["storage, memory, calldata", "storage, memory, calldata",
        "`storage` nằm trên blockchain, ghi rất đắt. `memory` là bộ nhớ tạm trong lúc gọi. `calldata` là tham số chỉ đọc, rẻ nhất cho hàm `external`.",
        "`storage` lives on the blockchain and is very expensive to write. `memory` is temporary for the call. `calldata` is read-only input and the cheapest for `external` functions.",
        [[`contract Locations {
    uint256[] private items;

    function sum(uint256[] calldata input) external pure returns (uint256 total) {
        for (uint256 i = 0; i < input.length; i++) total += input[i];
    }

    function firstToZero() external {
        uint256[] storage ref = items;    // points at the real data
        ref[0] = 0;
    }

    function copyFirst() external view returns (uint256) {
        uint256[] memory copy = items;    // full copy, changes are lost
        copy[0] = 0;
        return items[0];
    }
}`, ""]]]
    ]],
    ["Hàm và quyền", "Functions and permissions", [
      ["Hàm và visibility", "Functions and visibility",
        "`external` gọi từ ngoài, `public` cả hai, `internal` cho contract con, `private` chỉ trong contract. `view` chỉ đọc, `pure` không đụng tới state. `private` không giấu được dữ liệu: ai cũng đọc được storage trên chuỗi.",
        "`external` is called from outside, `public` from both, `internal` includes derived contracts and `private` only this one. `view` only reads and `pure` touches no state. `private` hides nothing: anyone can read storage on the chain.",
        [[`contract Pricing {
    uint256 private base = 100;

    function price(uint256 qty) public view returns (uint256) {
        return _discount(base * qty, qty);
    }

    function _discount(uint256 total, uint256 qty) internal pure returns (uint256) {
        return qty >= 10 ? (total * 90) / 100 : total;   // multiply before dividing
    }
}`, ""]]],
      ["Kiểm tra và báo lỗi", "Checks and errors",
        "`require` và `revert` hủy toàn bộ giao dịch, trả lại mọi thay đổi. Lỗi tự định nghĩa rẻ gas hơn chuỗi thông báo. `modifier` dùng lại điều kiện cho nhiều hàm.",
        "`require` and `revert` cancel the whole transaction and undo every change. Custom errors use less gas than text messages. A `modifier` reuses a condition across functions.",
        [[`contract Vault {
    error NotOwner(address caller);
    error TooMuch(uint256 asked, uint256 available);

    address public immutable owner = msg.sender;
    uint256 public limit = 10 ether;

    modifier onlyOwner() {
        if (msg.sender != owner) revert NotOwner(msg.sender);
        _;
    }

    function setLimit(uint256 value) external onlyOwner {
        require(value > 0, "limit is zero");
        if (value > 100 ether) revert TooMuch(value, 100 ether);
        limit = value;
    }
}`, ""]]],
      ["Event", "Events",
        "Event ghi log để ứng dụng bên ngoài theo dõi, rẻ hơn storage nhiều nhưng contract không đọc lại được. Tham số `indexed` lọc được khi tìm, tối đa ba.",
        "Events write logs for outside applications to follow. They cost far less than storage, but contracts can't read them back. `indexed` parameters can be filtered, up to three.",
        [[`contract Shop {
    event Purchased(address indexed buyer, uint256 indexed itemId, uint256 price);

    function buy(uint256 itemId) external payable {
        emit Purchased(msg.sender, itemId, msg.value);
    }
}`, ""]]],
      ["Kế thừa và interface", "Inheritance and interfaces",
        "Kế thừa bằng `is`, hàm muốn ghi đè được phải có `virtual`. Interface dùng để gọi contract khác. Đừng tự viết token hay phân quyền từ đầu, hãy kế thừa OpenZeppelin đã được kiểm tra kỹ.",
        "Inherit with `is`; only `virtual` functions can be overridden. Interfaces are used to call other contracts. Don't write tokens or access control from scratch; inherit from the well-reviewed OpenZeppelin.",
        [[`import {ERC20} from "@openzeppelin/contracts/token/ERC20/ERC20.sol";
import {Ownable} from "@openzeppelin/contracts/access/Ownable.sol";

contract Points is ERC20, Ownable {
    constructor() ERC20("Points", "PTS") Ownable(msg.sender) {
        _mint(msg.sender, 1_000 * 10 ** decimals());
    }

    function mint(address to, uint256 amount) external onlyOwner {
        _mint(to, amount);
    }
}

interface IPrice {
    function latest() external view returns (uint256);
}`, ""]]]
    ]],
    ["Tiền và bảo mật", "Money and security", [
      ["Nhận và gửi ETH", "Receiving and sending ETH",
        "Hàm nhận tiền phải có `payable`, số tiền nằm trong `msg.value`. Gửi bằng `call` và luôn kiểm tra kết quả. Nên để người dùng tự rút thay vì tự động gửi cho nhiều người.",
        "Functions that take money must be `payable`, with the amount in `msg.value`. Send with `call` and always check the result. Let users withdraw for themselves instead of pushing payments to many people.",
        [[`contract Bank {
    mapping(address => uint256) public balances;

    receive() external payable {
        balances[msg.sender] += msg.value;
    }

    function withdraw(uint256 amount) external {
        require(balances[msg.sender] >= amount, "not enough");
        balances[msg.sender] -= amount;                      // update first
        (bool ok, ) = msg.sender.call{value: amount}("");    // then send
        require(ok, "send failed");
    }
}`, ""]]],
      ["Reentrancy", "Reentrancy",
        "Khi bạn gửi tiền cho một contract, nó có thể gọi ngược lại hàm của bạn trước khi hàm chạy xong. Nếu số dư chưa trừ, nó rút được nhiều lần. Thứ tự đúng: kiểm tra, cập nhật state, rồi mới gọi ra ngoài; thêm `ReentrancyGuard` cho chắc.",
        "When you send money to a contract, it can call back into your function before it finishes. If the balance hasn't been reduced yet, it withdraws repeatedly. The right order is check, update state, then call out; add `ReentrancyGuard` for safety.",
        [[`// WRONG: sends before updating the balance
function withdrawAll() external {
    uint256 amount = balances[msg.sender];
    (bool ok, ) = msg.sender.call{value: amount}("");
    require(ok);
    balances[msg.sender] = 0;
}

// RIGHT
function withdrawAllSafe() external nonReentrant {
    uint256 amount = balances[msg.sender];
    balances[msg.sender] = 0;
    (bool ok, ) = msg.sender.call{value: amount}("");
    require(ok, "send failed");
}`, ""]]],
      ["Lỗi bảo mật hay gặp", "Common security mistakes",
        "Contract giữ tiền thật nên phải được kiểm tra độc lập trước khi chạy. Các lỗi thường gặp: quên phân quyền, dùng `tx.origin` để xác thực, lấy số ngẫu nhiên từ dữ liệu block, tin vào giá từ một sàn duy nhất.",
        "Contracts hold real money, so get an independent audit before launch. Common mistakes are missing access control, authenticating with `tx.origin`, taking randomness from block data and trusting the price from a single exchange.",
        [[`// WRONG: a malicious contract in the middle passes this check
require(tx.origin == owner);

// RIGHT
require(msg.sender == owner);

// WRONG: block producers can influence this
uint256 winner = uint256(keccak256(abi.encode(block.timestamp))) % players.length;

// RIGHT: use a verifiable random function such as Chainlink VRF`, ""]]]
    ]],
    ["Công cụ", "Tools", [
      ["Test với Foundry", "Testing with Foundry",
        "Foundry viết test bằng chính Solidity và chạy rất nhanh. Hàm test có tham số sẽ được thử với nhiều giá trị ngẫu nhiên. Hardhat là lựa chọn nếu muốn viết test bằng TypeScript.",
        "Foundry writes tests in Solidity itself and runs fast. A test function with parameters is tried with many random values. Hardhat is the choice if you prefer tests in TypeScript.",
        [[`import {Test} from "forge-std/Test.sol";
import {Bank} from "../src/Bank.sol";

contract BankTest is Test {
    Bank bank = new Bank();
    address user = makeAddr("user");

    function testFuzz_DepositThenWithdraw(uint96 amount) public {
        vm.deal(user, amount);
        vm.startPrank(user);
        (bool ok, ) = address(bank).call{value: amount}("");
        assertTrue(ok);
        bank.withdraw(amount);
        assertEq(user.balance, amount);
    }

    function test_RevertWhen_NotEnough() public {
        vm.expectRevert("not enough");
        bank.withdraw(1);
    }
}`, ""],
        [`forge init shop
forge test -vvv
anvil                    # local test chain`, "", "sh"]]],
      ["Gọi từ web", "Calling from the web",
        "Giao diện web nói chuyện với contract qua địa chỉ và ABI. Thư viện hay dùng là viem và ethers. Đọc thì miễn phí, ghi thì người dùng phải ký bằng ví. Thử trên testnet như Sepolia trước.",
        "A web page talks to a contract through its address and ABI. The common libraries are viem and ethers. Reads are free, while writes must be signed in the user's wallet. Try a testnet such as Sepolia first.",
        [[`import { createPublicClient, createWalletClient, custom, http, parseEther } from "viem";
import { sepolia } from "viem/chains";

const reader = createPublicClient({ chain: sepolia, transport: http() });
const balance = await reader.readContract({
  address, abi, functionName: "balances", args: [user],
});

const wallet = createWalletClient({ chain: sepolia, transport: custom(window.ethereum) });
const [account] = await wallet.requestAddresses();
const hash = await wallet.writeContract({
  address, abi, functionName: "withdraw", args: [parseEther("0.1")], account,
});
await reader.waitForTransactionReceipt({ hash });`, ""]]]
    ]]
  ],
  numpy: [
    ["Mảng", "Arrays", [
      ["Vì sao dùng NumPy", "Why NumPy",
        "`ndarray` lưu các số cùng kiểu nằm liền nhau trong bộ nhớ, phép toán chạy bằng code C nên nhanh hơn vòng lặp Python hàng chục lần. pandas, scikit-learn, OpenCV đều dùng mảng NumPy, còn tensor của PyTorch chuyển qua lại được.",
        "An `ndarray` stores numbers of one type side by side in memory, and operations run in C, tens of times faster than Python loops. pandas, scikit-learn and OpenCV all use NumPy arrays, and PyTorch tensors convert to and from them.",
        [[`import numpy as np

prices = np.array([10, 20, 30])
print(prices * 1.1)
print(prices + prices, prices > 15)`, `[11. 22. 33.]
[20 40 60] [False  True  True]`]]],
      ["Tạo mảng", "Creating arrays",
        "`arange` tạo dãy theo bước, `linspace` tạo số điểm cho trước. Số ngẫu nhiên nên lấy từ `default_rng` có seed để chạy lại ra cùng kết quả.",
        "`arange` makes a sequence by step and `linspace` a given number of points. Take random numbers from a seeded `default_rng` so reruns give the same result.",
        [[`import numpy as np

print(np.zeros((2, 3)))
print(np.arange(0, 10, 3), np.linspace(0, 1, 5))
print(np.eye(2, dtype=int))
rng = np.random.default_rng(42)
print(rng.integers(1, 7, size=5), rng.normal(size=2).round(2))`, `[[0. 0. 0.]
 [0. 0. 0.]]
[0 3 6 9] [0.   0.25 0.5  0.75 1.  ]
[[1 0]
 [0 1]]
[1 5 4 3 3] [ 0.94 -1.95]`]]],
      ["shape và dtype", "shape and dtype",
        "`shape` là kích thước từng chiều, `dtype` là kiểu số. Mảng số nguyên nhỏ như `uint8` (ảnh) tràn số trong im lặng, nên đổi kiểu trước khi cộng.",
        "`shape` is the size of each dimension and `dtype` the number type. Small integer arrays such as `uint8` images overflow silently, so convert before adding.",
        [[`import numpy as np

a = np.array([[1, 2, 3], [4, 5, 6]])
print(a.shape, a.ndim, a.size, a.dtype)
pixels = np.array([250, 10], dtype=np.uint8)
print(pixels + pixels, pixels.astype(int) + pixels)
print(a.astype(np.float32).nbytes)`, `(2, 3) 2 6 int64
[244  20] [500  20]
24`]]]
    ]],
    ["Lấy và biến đổi dữ liệu", "Selecting and reshaping", [
      ["Chỉ số và slice", "Indexing and slicing",
        "Viết `a[hàng, cột]`. Slice là view, sửa slice là sửa mảng gốc; cần bản riêng thì gọi `copy()`.",
        "Write `a[row, column]`. A slice is a view, so changing it changes the original; call `copy()` for a separate array.",
        [[`import numpy as np

a = np.arange(12).reshape(3, 4)
print(a[1, 2], a[-1], a[:, 0])
print(a[:2, 1:3])
view = a[0]
view[0] = 99
print(a[0, 0], a[0].copy() is a)`, `6 [ 8  9 10 11] [0 4 8]
[[1 2]
 [5 6]]
99 False`]]],
      ["Lọc bằng điều kiện", "Boolean masks",
        "Mảng `True/False` chọn ra phần tử thỏa điều kiện. Ghép điều kiện bằng `&`, `|` và phải có ngoặc. `np.where` chọn một trong hai giá trị.",
        "An array of `True/False` picks matching elements. Combine conditions with `&` and `|`, in parentheses. `np.where` chooses between two values.",
        [[`import numpy as np

t = np.array([18, 25, 31, 22])
print(t[t > 20], t[(t > 20) & (t < 30)])
print(np.where(t > 24, "hot", "ok"))
t[t > 30] = 30
print(t, np.argmax(t), np.argsort(t))`, `[25 31 22] [25 22]
['ok' 'hot' 'hot' 'ok']
[18 25 30 22] 2 [0 3 1 2]`]]],
      ["Đổi hình dạng, ghép mảng", "Reshaping and joining",
        "`reshape` không chép dữ liệu, `-1` để NumPy tự tính chiều đó. `T` chuyển vị. `concatenate` nối theo chiều có sẵn, `stack` tạo chiều mới.",
        "`reshape` doesn't copy, and `-1` lets NumPy work out that dimension. `T` transposes. `concatenate` joins along an existing axis and `stack` creates a new one.",
        [[`import numpy as np

a = np.arange(6)
m = a.reshape(2, -1)
print(m.T.shape, m.ravel())
print(np.concatenate([m, m], axis=0).shape, np.stack([m, m]).shape)
print(a[:, None].shape)`, `(3, 2) [0 1 2 3 4 5]
(4, 3) (2, 2, 3)
(6, 1)`]]]
    ]],
    ["Tính toán", "Computing", [
      ["Gộp theo trục", "Aggregating along axes",
        "`axis=0` gộp theo hàng, cho một kết quả mỗi cột. `axis=1` cho một kết quả mỗi hàng. `keepdims=True` giữ số chiều để tính tiếp.",
        "`axis=0` collapses the rows, giving one result per column. `axis=1` gives one per row. `keepdims=True` keeps the dimensions for later steps.",
        [[`import numpy as np

s = np.array([[7, 8, 9], [4, 6, 5]])
print(s.sum(), s.mean(axis=0), s.max(axis=1))
print((s - s.mean(axis=1, keepdims=True)).round(1))
print(np.cumsum(s[0]), np.percentile(s, 50))`, `39 [5.5 7.  7. ] [9 6]
[[-1.  0.  1.]
 [-1.  1.  0.]]
[ 7 15 24] 6.5`]]],
      ["Broadcasting", "Broadcasting",
        "Hai mảng khác hình dạng vẫn tính được với nhau nếu so từ chiều cuối, mỗi cặp chiều bằng nhau hoặc một bên bằng 1. Đây là nguồn lỗi hay gặp: kết quả ra sai hình dạng mà không báo lỗi.",
        "Arrays of different shapes work together if, compared from the last dimension, each pair is equal or one of them is 1. It is a common source of bugs: a wrongly shaped result with no error.",
        [[`import numpy as np

x = np.array([[1, 2, 3], [4, 5, 6]], dtype=float)
print((x - x.mean(axis=0)) / x.std(axis=0))

row, col = np.arange(3), np.arange(3)[:, None]
print((row + col).shape)
try:
    x + np.arange(2)
except ValueError as e:
    print(e)`, `[[-1. -1. -1.]
 [ 1.  1.  1.]]
(3, 3)
operands could not be broadcast together with shapes (2,3) (2,)`]]],
      ["Đại số tuyến tính", "Linear algebra",
        "`@` là nhân ma trận, `*` là nhân từng phần tử. Giải hệ phương trình bằng `solve`, đừng tính ma trận nghịch đảo vì chậm và kém chính xác hơn.",
        "`@` is matrix multiplication and `*` is element by element. Solve equations with `solve` instead of inverting the matrix, which is slower and less accurate.",
        [[`import numpy as np

A = np.array([[2.0, 1.0], [1.0, 3.0]])
b = np.array([3.0, 5.0])
x = np.linalg.solve(A, b)
print(x, A @ x, np.allclose(A @ x, b))
print(np.linalg.norm([3, 4]), np.linalg.det(A).round(2))`, `[0.8 1.4] [3. 5.] True
5.0 5.0`]]],
      ["Ví dụ: hồi quy tuyến tính", "Example: linear regression",
        "Gradient descent viết bằng NumPy: đoán, tính sai số, chỉnh tham số ngược hướng gradient. PyTorch làm đúng việc này nhưng tự tính gradient.",
        "Gradient descent in NumPy: predict, measure the error, move the parameters against the gradient. PyTorch does the same but computes gradients for you.",
        [[`import numpy as np

rng = np.random.default_rng(0)
x = rng.uniform(0, 1, 200)
y = 3 * x + 2 + rng.normal(0, 0.05, 200)

w = b = 0.0
for _ in range(2000):
    error = w * x + b - y
    w -= 0.1 * 2 * (error * x).mean()
    b -= 0.1 * 2 * error.mean()
print(round(w, 1), round(b, 1))`, `3.0 2.0`]]],
      ["Lưu và đọc", "Saving and loading",
        "`.npy` lưu một mảng, `.npz` lưu nhiều mảng. Giữ `allow_pickle=False` (mặc định) khi mở file từ nguồn lạ. Mảng lớn hơn RAM thì mở bằng `mmap_mode`.",
        "`.npy` stores one array and `.npz` several. Keep `allow_pickle=False`, the default, for files from unknown sources. For arrays larger than RAM use `mmap_mode`.",
        [[`import numpy as np, tempfile, os

path = os.path.join(tempfile.mkdtemp(), "data.npz")
np.savez_compressed(path, x=np.arange(3), y=np.eye(2))
data = np.load(path)
print(data.files, data["x"])`, `['x', 'y'] [0 1 2]`]]]
    ]]
  ],
  pandas: [
    ["Bảng dữ liệu", "Tables", [
      ["Series và DataFrame", "Series and DataFrame",
        "`DataFrame` là bảng, mỗi cột là một `Series` có kiểu riêng, mỗi hàng có nhãn index. `head`, `info`, `describe` là ba lệnh đầu tiên khi mở dữ liệu mới.",
        "A `DataFrame` is a table, each column is a `Series` with its own type, and rows carry an index label. `head`, `info` and `describe` are the first three commands on new data.",
        [[`import pandas as pd

df = pd.DataFrame({
    "city": ["Hue", "Hanoi", "Hue", "Hanoi"],
    "month": [1, 1, 2, 2],
    "sales": [10, 25, 14, 31],
})
print(df.head(2))
print(df.shape, df.dtypes.to_dict())
print(df["sales"].describe()[["mean", "min", "max"]])`, `    city  month  sales
0    Hue      1     10
1  Hanoi      1     25
(4, 3) {'city': <StringDtype(storage='python', na_value=nan)>, 'month': dtype('int64'), 'sales': dtype('int64')}
mean    20.0
min     10.0
max     31.0
Name: sales, dtype: float64`]]],
      ["Đọc và ghi", "Reading and writing",
        "`read_csv` tự đoán kiểu; mã số có số 0 ở đầu phải khai `dtype=str` kẻo mất số 0. Parquet nhỏ hơn, nhanh hơn CSV và giữ nguyên kiểu, nhưng cần cài thêm `pyarrow`.",
        "`read_csv` guesses types; codes with leading zeros need `dtype=str` or the zeros vanish. Parquet is smaller and faster than CSV and keeps types, but needs `pyarrow`.",
        [[`import io
import pandas as pd

text = "code,date,amount\\n007,2026-01-05,12.5\\n012,2026-01-06,8\\n"
df = pd.read_csv(io.StringIO(text), dtype={"code": str}, parse_dates=["date"])
print(df)
print(df["date"].dt.day_name().tolist())
print(df.to_csv(index=False).splitlines()[1])`, `  code       date  amount
0  007 2026-01-05    12.5
1  012 2026-01-06     8.0
['Monday', 'Tuesday']
007,2026-01-05,12.5`]]],
      ["Chọn hàng và cột", "Selecting rows and columns",
        "`loc` theo nhãn hoặc điều kiện, `iloc` theo vị trí. Ghép điều kiện bằng `&`, `|` kèm ngoặc. Từ pandas 3, gán kiểu `df[\"a\"][mask] = x` không còn sửa bảng gốc, phải dùng một lệnh `loc`.",
        "`loc` selects by label or condition and `iloc` by position. Combine conditions with `&` and `|` in parentheses. Since pandas 3, chained `df[\"a\"][mask] = x` no longer changes the original; use a single `loc`.",
        [[`import pandas as pd

df = pd.DataFrame({"name": ["An", "Binh", "Chi"], "age": [20, 35, 28]})
print(df.loc[df["age"] > 25, ["name"]])
print(df.iloc[0]["name"], df.query("20 < age < 30")["name"].tolist())
df.loc[df["name"] == "An", "age"] = 21
print(df["age"].tolist())`, `   name
1  Binh
2   Chi
An ['Chi']
[21, 35, 28]`]]]
    ]],
    ["Làm sạch và biến đổi", "Cleaning and transforming", [
      ["Cột mới", "New columns",
        "Tính trên cả cột thay vì lặp từng hàng. `assign` trả về bảng mới nên nối chuỗi được. `apply` theo hàng rất chậm, chỉ dùng khi không còn cách nào.",
        "Compute on whole columns rather than looping over rows. `assign` returns a new table and chains well. Row-wise `apply` is very slow; use it only as a last resort.",
        [[`import pandas as pd

df = pd.DataFrame({"item": ["pen", "desk"], "price": [2.0, 90.0], "qty": [10, 1]})
out = (
    df.assign(total=lambda d: d["price"] * d["qty"])
      .assign(size=lambda d: d["total"].where(d["total"] > 50, 0))
      .sort_values("total", ascending=False)
      .rename(columns={"qty": "quantity"})
)
print(out)
print(pd.cut(df["price"], [0, 10, 100], labels=["low", "high"]).tolist())`, `   item  price  quantity  total  size
1  desk   90.0         1   90.0  90.0
0   pen    2.0        10   20.0   0.0
['low', 'high']`]]],
      ["Dữ liệu thiếu và trùng", "Missing and duplicate data",
        "Đếm chỗ thiếu trước rồi mới quyết định bỏ hay điền. Giá trị thiếu là `NaN`, không so sánh được bằng `==` mà phải dùng `isna`.",
        "Count what is missing before deciding to drop or fill. A missing value is `NaN`, which can't be compared with `==`; use `isna`.",
        [[`import pandas as pd

df = pd.DataFrame({"name": ["An", "An", "Chi"], "age": [20, 20, None], "city": ["Hue", "Hue", None]})
print(df.isna().sum().to_dict(), df.duplicated().sum())
clean = df.drop_duplicates().fillna({"age": df["age"].median(), "city": "unknown"})
print(clean)
print(pd.to_numeric(pd.Series(["1", "x"]), errors="coerce").tolist())`, `{'name': 0, 'age': 1, 'city': 1} 1
  name   age     city
0   An  20.0      Hue
2  Chi  20.0  unknown
[1.0, nan]`]]],
      ["Chuỗi và ngày tháng", "Text and dates",
        "`.str` và `.dt` áp phép xử lý cho cả cột. `resample` gộp theo khoảng thời gian khi index là ngày.",
        "`.str` and `.dt` apply operations to a whole column. `resample` groups by time period when the index holds dates.",
        [[`import pandas as pd

s = pd.Series([" An Tran ", "binh LE"])
print(s.str.strip().str.title().str.split().str[-1].tolist())

daily = pd.Series(range(1, 32), index=pd.date_range("2026-01-01", periods=31))
print(daily.resample("W").sum().head(2))
print(daily.rolling(7).mean().iloc[-1])`, `['Tran', 'Le']
2026-01-04    10
2026-01-11    56
Freq: W-SUN, dtype: int64
28.0`]]]
    ]],
    ["Gộp và ghép", "Grouping and joining", [
      ["groupby", "groupby",
        "Chia nhóm, tính trên từng nhóm, ghép lại. `agg` đặt tên cho từng cột kết quả. `transform` trả kết quả về đúng số hàng ban đầu, tiện để tính tỉ lệ trong nhóm.",
        "Split into groups, compute on each, combine. `agg` names each result column. `transform` returns as many rows as the original, handy for shares within a group.",
        [[`import pandas as pd

df = pd.DataFrame({"city": ["Hue", "Hanoi", "Hue", "Hanoi"], "sales": [10, 25, 14, 31]})
print(df.groupby("city").agg(total=("sales", "sum"), orders=("sales", "count")))
df["share"] = (df["sales"] / df.groupby("city")["sales"].transform("sum")).round(2)
print(df)`, `       total  orders
city                
Hanoi     56       2
Hue       24       2
    city  sales  share
0    Hue     10   0.42
1  Hanoi     25   0.45
2    Hue     14   0.58
3  Hanoi     31   0.55`]]],
      ["merge và concat", "merge and concat",
        "`merge` ghép theo khóa như JOIN trong SQL. Luôn đặt `validate` để phát hiện khóa bị trùng làm nhân đôi số hàng. `concat` xếp chồng các bảng.",
        "`merge` joins on a key like SQL. Set `validate` to catch duplicate keys that would multiply rows. `concat` stacks tables.",
        [[`import pandas as pd

orders = pd.DataFrame({"id": [1, 2, 3], "user": ["a", "b", "x"]})
users = pd.DataFrame({"user": ["a", "b"], "city": ["Hue", "Hanoi"]})
print(orders.merge(users, on="user", how="left", validate="many_to_one"))
print(len(pd.concat([orders, orders], ignore_index=True)))`, `   id user   city
0   1    a    Hue
1   2    b  Hanoi
2   3    x    NaN
6`]]],
      ["Bảng xoay", "Pivot tables",
        "`pivot_table` đưa giá trị một cột thành nhiều cột, `melt` làm ngược lại. Dạng dài (mỗi hàng một quan sát) thường dễ xử lý và vẽ hơn.",
        "`pivot_table` spreads one column's values into many columns and `melt` does the reverse. Long form, one observation per row, is usually easier to process and plot.",
        [[`import pandas as pd

df = pd.DataFrame({"city": ["Hue", "Hue", "Hanoi"], "month": ["Jan", "Feb", "Jan"], "sales": [10, 14, 25]})
wide = df.pivot_table(index="city", columns="month", values="sales", aggfunc="sum", fill_value=0)
print(wide)
print(wide.reset_index().melt(id_vars="city", value_name="sales").shape)`, `month  Feb  Jan
city           
Hanoi    0   25
Hue     14   10
(4, 3)`]]]
    ]],
    ["Hiệu năng", "Performance", [
      ["Dữ liệu lớn", "Large data",
        "pandas giữ hết dữ liệu trong RAM. Trước tiên chỉ đọc cột cần, đổi chữ lặp lại sang `category`, hoặc đọc theo từng phần bằng `chunksize`. Vẫn không đủ thì chuyển sang Polars hoặc DuckDB.",
        "pandas holds everything in RAM. First read only the columns you need, turn repeated text into `category`, or read in pieces with `chunksize`. If that isn't enough, move to Polars or DuckDB.",
        [[`import io
import pandas as pd

city = pd.Series(["Hanoi", "Hue"] * 50_000)
small = city.astype("category")
print(small.memory_usage(deep=True) < city.memory_usage(deep=True) / 5)

text = "a,b\\n" + "\\n".join(f"{i},{i * 2}" for i in range(1000))
total = sum(part["b"].sum() for part in pd.read_csv(io.StringIO(text), usecols=["b"], chunksize=300))
print(total)`, `True
999000`]]]
    ]]
  ],
  pytorch: [
    ["Tensor và gradient", "Tensors and gradients", [
      ["Tensor", "Tensors",
        "Tensor giống mảng NumPy nhưng chạy được trên GPU và tính được gradient. Số thực mặc định là `float32`. Hai tensor phải cùng thiết bị và cùng kiểu mới tính chung được, đây là lỗi gặp nhiều nhất khi mới học.",
        "A tensor is like a NumPy array that can run on a GPU and compute gradients. Floats default to `float32`. Two tensors must share a device and a type to be combined, which is the most common beginner error.",
        [[`import torch

x = torch.tensor([[1.0, 2.0], [3.0, 4.0]])
print(x.shape, x.dtype, x.device)

device = "cuda" if torch.cuda.is_available() else "cpu"
x = x.to(device)
y = torch.randn(2, 2, device=device)     # create on the device directly
print((x @ y).cpu().numpy())`, ""]]],
      ["Hình dạng", "Shapes",
        "Phần lớn lỗi là sai hình dạng, nên in `shape` thường xuyên. Quy ước: chiều đầu là batch, ảnh là `(N, C, H, W)`, văn bản là `(N, độ dài, số chiều)`.",
        "Most bugs are shape mismatches, so print `shape` often. By convention the first dimension is the batch: images are `(N, C, H, W)` and text is `(N, length, features)`.",
        [[`x = torch.arange(24)
a = x.view(2, 3, 4)          # no copy, needs contiguous memory
b = a.permute(0, 2, 1)       # (2, 4, 3)
c = b.reshape(2, -1)         # (2, 12)
d = c.unsqueeze(1)           # (2, 1, 12)
e = torch.cat([d, d], dim=1) # (2, 2, 12)`, ""]]],
      ["Autograd", "Autograd",
        "Với `requires_grad=True`, PyTorch ghi lại phép toán. `backward()` tính đạo hàm của kết quả theo từng tham số và cộng dồn vào `.grad`. Vì cộng dồn nên phải xóa gradient trước mỗi bước.",
        "With `requires_grad=True`, PyTorch records operations. `backward()` computes the derivative of the result for each parameter and adds it to `.grad`. Because it adds, clear gradients before every step.",
        [[`w = torch.tensor(3.0, requires_grad=True)
loss = (w * 2 - 10) ** 2     # d(loss)/dw = 2 * (2w - 10) * 2 = -16
loss.backward()
print(w.grad)

with torch.no_grad():        # update without recording
    w -= 0.1 * w.grad
w.grad = None`, ""]]]
    ]],
    ["Xây model", "Building a model", [
      ["nn.Module", "nn.Module",
        "Khai báo layer trong `__init__`, nối chúng trong `forward`. Gọi `model(x)` chứ không gọi thẳng `forward`. Layer để trong list thường sẽ không được đăng ký, phải dùng `nn.ModuleList`.",
        "Declare layers in `__init__` and connect them in `forward`. Call `model(x)`, not `forward` directly. Layers in a plain list aren't registered; use `nn.ModuleList`.",
        [[`from torch import nn

class Classifier(nn.Module):
    def __init__(self, inputs: int, classes: int):
        super().__init__()
        self.net = nn.Sequential(
            nn.Linear(inputs, 128),
            nn.ReLU(),
            nn.Dropout(0.2),
            nn.Linear(128, classes),
        )

    def forward(self, x):
        return self.net(x)       # raw scores, no softmax

model = Classifier(784, 10).to(device)
print(sum(p.numel() for p in model.parameters()))`, ""]]],
      ["Loss và optimizer", "Loss and optimiser",
        "Phân loại nhiều lớp dùng `CrossEntropyLoss`, nhận điểm thô nên đừng thêm softmax. Hồi quy dùng `MSELoss`. Bắt đầu với `AdamW`; learning rate là tham số quan trọng nhất cần chỉnh.",
        "Use `CrossEntropyLoss` for multi-class problems; it takes raw scores, so don't add softmax. Use `MSELoss` for regression. Start with `AdamW`; the learning rate is the most important setting to tune.",
        [[`loss_fn = nn.CrossEntropyLoss()
optimizer = torch.optim.AdamW(model.parameters(), lr=3e-4, weight_decay=0.01)
scheduler = torch.optim.lr_scheduler.CosineAnnealingLR(optimizer, T_max=10)`, ""]]],
      ["Dataset và DataLoader", "Dataset and DataLoader",
        "`Dataset` trả về một mẫu, `DataLoader` gom thành batch, xáo trộn và nạp bằng nhiều process. Trên Windows, `num_workers` lớn hơn 0 cần đặt code chạy trong `if __name__ == \"__main__\":`.",
        "A `Dataset` returns one sample; a `DataLoader` batches, shuffles and loads with several processes. On Windows, `num_workers` above 0 requires the running code inside `if __name__ == \"__main__\":`.",
        [[`from torch.utils.data import Dataset, DataLoader

class TableData(Dataset):
    def __init__(self, features, labels):
        self.x = torch.as_tensor(features, dtype=torch.float32)
        self.y = torch.as_tensor(labels, dtype=torch.long)

    def __len__(self):
        return len(self.x)

    def __getitem__(self, i):
        return self.x[i], self.y[i]

train = DataLoader(TableData(x_train, y_train), batch_size=64, shuffle=True,
                   num_workers=4, pin_memory=True)`, ""]]]
    ]],
    ["Huấn luyện", "Training", [
      ["Vòng lặp huấn luyện", "The training loop",
        "Luôn là năm bước: dự đoán, tính loss, xóa gradient, `backward`, `step`. PyTorch để bạn tự viết vòng lặp nên dễ sửa và debug.",
        "It is always five steps: predict, compute the loss, clear gradients, `backward`, `step`. PyTorch leaves the loop to you, which makes it easy to change and debug.",
        [[`def train_epoch(model, loader):
    model.train()                       # dropout on
    total = 0.0
    for x, y in loader:
        x, y = x.to(device), y.to(device)
        loss = loss_fn(model(x), y)
        optimizer.zero_grad()
        loss.backward()
        torch.nn.utils.clip_grad_norm_(model.parameters(), 1.0)
        optimizer.step()
        total += loss.item() * len(x)   # item() drops the graph
    return total / len(loader.dataset)`, ""]]],
      ["Đánh giá", "Evaluation",
        "`model.eval()` tắt dropout và cố định batch norm, `inference_mode` bỏ ghi gradient cho nhanh và đỡ tốn bộ nhớ. Loss tập huấn luyện giảm mà tập kiểm tra tăng là dấu hiệu overfitting.",
        "`model.eval()` turns off dropout and freezes batch norm; `inference_mode` skips gradient recording to save time and memory. Training loss falling while validation loss rises means overfitting.",
        [[`@torch.inference_mode()
def accuracy(model, loader):
    model.eval()
    right = 0
    for x, y in loader:
        pred = model(x.to(device)).argmax(dim=1)
        right += (pred == y.to(device)).sum().item()
    return right / len(loader.dataset)

for epoch in range(10):
    loss = train_epoch(model, train)
    scheduler.step()
    print(epoch, round(loss, 4), round(accuracy(model, val), 3))`, ""]]],
      ["Lưu và nạp", "Saving and loading",
        "Lưu `state_dict` thay vì cả object. Muốn huấn luyện tiếp thì lưu cả optimizer. `torch.load` mặc định `weights_only=True` để file lạ không chạy được code.",
        "Save the `state_dict` rather than the whole object. To resume training, save the optimiser too. `torch.load` defaults to `weights_only=True` so an unknown file can't run code.",
        [[`torch.save({"model": model.state_dict(), "optimizer": optimizer.state_dict(), "epoch": epoch}, "last.pt")

state = torch.load("last.pt", map_location=device)
model.load_state_dict(state["model"])
optimizer.load_state_dict(state["optimizer"])`, ""]]]
    ]],
    ["Kiến trúc hay gặp", "Common architectures", [
      ["CNN cho ảnh", "CNNs for images",
        "Lớp tích chập quét bộ lọc nhỏ khắp ảnh để tìm cạnh, họa tiết rồi tới hình khối. Ít dữ liệu thì lấy model đã huấn luyện sẵn và chỉ thay lớp cuối (transfer learning), kết quả tốt hơn nhiều so với huấn luyện từ đầu.",
        "Convolutions slide small filters over an image to find edges, textures and then shapes. With little data, take a pretrained model and replace only the last layer (transfer learning), which beats training from scratch.",
        [[`from torchvision import models

weights = models.ResNet18_Weights.DEFAULT
model = models.resnet18(weights=weights)
for p in model.parameters():
    p.requires_grad = False                      # keep what it learned
model.fc = nn.Linear(model.fc.in_features, 5)    # 5 new classes
prepare = weights.transforms()                   # same preprocessing as training`, ""]]],
      ["Attention và Transformer", "Attention and Transformers",
        "Mỗi token so query của nó với key của mọi token để biết nên lấy thông tin từ đâu, rồi cộng các value theo trọng số đó. LLM là nhiều khối như vậy xếp chồng. `is_causal=True` không cho nhìn token phía sau.",
        "Each token compares its query with every token's key to decide where to take information from, then sums the values with those weights. LLMs stack many such blocks. `is_causal=True` hides later tokens.",
        [[`import torch.nn.functional as F

class SelfAttention(nn.Module):
    def __init__(self, dim: int, heads: int):
        super().__init__()
        self.heads = heads
        self.qkv = nn.Linear(dim, dim * 3)
        self.out = nn.Linear(dim, dim)

    def forward(self, x):                                  # (batch, length, dim)
        n, t, d = x.shape
        q, k, v = self.qkv(x).view(n, t, 3, self.heads, d // self.heads).permute(2, 0, 3, 1, 4)
        y = F.scaled_dot_product_attention(q, k, v, is_causal=True)
        return self.out(y.transpose(1, 2).reshape(n, t, d))`, ""]]]
    ]],
    ["Chạy nhanh và triển khai", "Speed and deployment", [
      ["Mixed precision và compile", "Mixed precision and compile",
        "`autocast` tính phần lớn bằng số 16 bit, nhanh hơn và đỡ VRAM. GPU hỗ trợ `bfloat16` thì không cần `GradScaler`. `torch.compile` biên dịch model, lần chạy đầu chậm.",
        "`autocast` does most work in 16-bit numbers, which is faster and uses less VRAM. GPUs with `bfloat16` don't need a `GradScaler`. `torch.compile` compiles the model; the first run is slow.",
        [[`model = torch.compile(model)

for x, y in train:
    x, y = x.to(device), y.to(device)
    with torch.autocast(device_type="cuda", dtype=torch.bfloat16):
        loss = loss_fn(model(x), y)
    optimizer.zero_grad()
    loss.backward()
    optimizer.step()`, ""]]],
      ["Hết VRAM", "Running out of VRAM",
        "Thử theo thứ tự: giảm batch size, dùng mixed precision, tích lũy gradient qua nhiều batch nhỏ, rồi gradient checkpointing. Cộng dồn `loss` mà quên `.item()` sẽ giữ cả graph và làm VRAM tăng dần.",
        "Try in this order: smaller batches, mixed precision, gradient accumulation over small batches, then gradient checkpointing. Summing `loss` without `.item()` keeps the whole graph and VRAM slowly fills.",
        [[`steps = 4                                 # acts like a batch 4 times larger
for i, (x, y) in enumerate(train):
    loss = loss_fn(model(x.to(device)), y.to(device)) / steps
    loss.backward()
    if (i + 1) % steps == 0:
        optimizer.step()
        optimizer.zero_grad()

print(torch.cuda.max_memory_allocated() / 1e9, "GB")`, ""]]],
      ["Nhiều GPU", "Multiple GPUs",
        "`DistributedDataParallel` chạy một process cho mỗi GPU và đồng bộ gradient. Model quá lớn cho một GPU thì dùng FSDP. Đừng dùng `DataParallel` cũ.",
        "`DistributedDataParallel` runs one process per GPU and synchronises gradients. If the model doesn't fit on one GPU use FSDP. Avoid the old `DataParallel`.",
        [[`torchrun --nproc_per_node=4 train.py`, "", "sh"]]],
      ["Xuất ONNX", "Exporting to ONNX",
        "ONNX là định dạng trung gian để chạy model ngoài Python: ONNX Runtime, TensorRT, OpenVINO, trình duyệt. Luôn so kết quả với model gốc sau khi xuất.",
        "ONNX is an exchange format for running models outside Python: ONNX Runtime, TensorRT, OpenVINO or a browser. Always compare results with the original after exporting.",
        [[`model.eval()
example = torch.randn(1, 3, 224, 224)
torch.onnx.export(model.cpu(), (example,), "model.onnx", dynamo=True)

import onnxruntime as ort
session = ort.InferenceSession("model.onnx")
name = session.get_inputs()[0].name
print(session.run(None, {name: example.numpy()})[0].shape)`, ""]]]
    ]]
  ],
  tensorflow: [
    ["Cơ bản", "Basics", [
      ["Tensor và Variable", "Tensors and variables",
        "`tf.Tensor` không sửa được, `tf.Variable` thì được và dùng để giữ tham số model. TensorFlow 2 chạy từng lệnh ngay như PyTorch. Trên Windows, bản mới chỉ dùng được GPU qua WSL2.",
        "A `tf.Tensor` can't be changed; a `tf.Variable` can and holds model parameters. TensorFlow 2 runs operations immediately, like PyTorch. On Windows, recent versions use the GPU only through WSL2.",
        [[`import tensorflow as tf

x = tf.constant([[1.0, 2.0], [3.0, 4.0]])
w = tf.Variable(tf.random.normal((2, 1)))
print(x @ w, x.shape, x.dtype)
print(tf.config.list_physical_devices("GPU"))`, ""]]],
      ["GradientTape", "GradientTape",
        "Ghi lại phép toán để tính gradient. Dùng khi cần vòng lặp huấn luyện riêng; bình thường `model.fit` là đủ.",
        "Records operations to compute gradients. Use it for custom training loops; otherwise `model.fit` is enough.",
        [[`w = tf.Variable(3.0)
with tf.GradientTape() as tape:
    loss = (w * 2 - 10) ** 2
grad = tape.gradient(loss, w)      # -16
w.assign_sub(0.1 * grad)`, ""]]],
      ["tf.function", "tf.function",
        "Biên dịch hàm Python thành graph để chạy nhanh và xuất đi nơi khác. Code Python như `print` chỉ chạy một lần lúc dựng graph, muốn in mỗi lần thì dùng `tf.print`.",
        "Compiles a Python function into a graph for speed and export. Python code such as `print` runs only once while the graph is built; use `tf.print` to print every time.",
        [[`@tf.function
def step(x, y):
    with tf.GradientTape() as tape:
        loss = loss_fn(y, model(x, training=True))
    grads = tape.gradient(loss, model.trainable_variables)
    optimizer.apply_gradients(zip(grads, model.trainable_variables))
    return loss`, ""]]]
    ]],
    ["Dữ liệu và triển khai", "Data and deployment", [
      ["tf.data", "tf.data",
        "Đường ống nạp dữ liệu. `prefetch` chuẩn bị batch sau trong khi GPU đang tính batch trước. Đặt `cache` trước bước tăng cường ngẫu nhiên, nếu không mọi epoch sẽ giống nhau.",
        "A data loading pipeline. `prefetch` prepares the next batch while the GPU works on the current one. Put `cache` before random augmentation, or every epoch will be identical.",
        [[`def load(path, label):
    img = tf.io.decode_jpeg(tf.io.read_file(path), channels=3)
    return tf.image.resize(img, (224, 224)) / 255.0, label

data = (
    tf.data.Dataset.from_tensor_slices((paths, labels))
    .shuffle(1000)
    .map(load, num_parallel_calls=tf.data.AUTOTUNE)
    .batch(32)
    .prefetch(tf.data.AUTOTUNE)
)`, ""]]],
      ["Huấn luyện bằng Keras", "Training with Keras",
        "Từ TensorFlow 2.16, `tf.keras` là Keras 3. Xem ga Keras để biết chi tiết cách dựng model.",
        "Since TensorFlow 2.16, `tf.keras` is Keras 3. See the Keras station for details on building models.",
        [[`model = tf.keras.Sequential([
    tf.keras.layers.Input((224, 224, 3)),
    tf.keras.layers.Conv2D(32, 3, activation="relu"),
    tf.keras.layers.GlobalAveragePooling2D(),
    tf.keras.layers.Dense(5),
])
model.compile("adam", tf.keras.losses.SparseCategoricalCrossentropy(from_logits=True), metrics=["accuracy"])
model.fit(data, epochs=5)`, ""]]],
      ["SavedModel và TF Serving", "SavedModel and TF Serving",
        "`export` tạo thư mục SavedModel chứa cả graph lẫn trọng số, chạy được mà không cần code Python gốc. TF Serving phục vụ nó qua REST và gRPC.",
        "`export` creates a SavedModel folder with graph and weights that runs without the original Python code. TF Serving exposes it over REST and gRPC.",
        [[`model.export("models/flowers/1")`, ""],
        [`docker run -p 8501:8501 -v "$PWD/models/flowers:/models/flowers" -e MODEL_NAME=flowers tensorflow/serving
curl http://localhost:8501/v1/models/flowers`, "", "sh"]]],
      ["Điện thoại và trình duyệt", "Phones and browsers",
        "TensorFlow Lite nay mang tên LiteRT, chạy trên Android, iOS và vi điều khiển. TensorFlow.js chạy trong trình duyệt. Lượng tử hóa về 8 bit làm file nhỏ đi khoảng 4 lần.",
        "TensorFlow Lite is now called LiteRT and runs on Android, iOS and microcontrollers. TensorFlow.js runs in the browser. 8-bit quantisation makes files about 4 times smaller.",
        [[`converter = tf.lite.TFLiteConverter.from_saved_model("models/flowers/1")
converter.optimizations = [tf.lite.Optimize.DEFAULT]
with open("flowers.tflite", "wb") as f:
    f.write(converter.convert())`, ""]]]
    ]]
  ],
  keras: [
    ["Dựng model", "Building models", [
      ["Chọn backend", "Choosing a backend",
        "Keras 3 chạy trên TensorFlow, JAX hoặc PyTorch với cùng một code. Phải đặt `KERAS_BACKEND` trước khi `import keras`.",
        "Keras 3 runs on TensorFlow, JAX or PyTorch with the same code. Set `KERAS_BACKEND` before `import keras`.",
        [[`import os
os.environ["KERAS_BACKEND"] = "torch"     # or "tensorflow", "jax"

import keras
print(keras.backend.backend())`, ""]]],
      ["Sequential", "Sequential",
        "Các layer xếp thẳng hàng, đủ cho nhiều bài đơn giản. `summary` cho xem hình dạng đầu ra và số tham số từng layer.",
        "Layers in a straight line, enough for many simple problems. `summary` shows each layer's output shape and parameter count.",
        [[`from keras import layers

model = keras.Sequential([
    keras.Input((28, 28)),
    layers.Rescaling(1 / 255),
    layers.Flatten(),
    layers.Dense(128, activation="relu"),
    layers.Dropout(0.2),
    layers.Dense(10, activation="softmax"),
])
model.summary()`, ""]]],
      ["Functional API", "Functional API",
        "Gọi layer như hàm để nối tự do: nhiều đầu vào, nhiều đầu ra, đường tắt. Cần logic riêng trong lúc chạy thì kế thừa `keras.Model`.",
        "Call layers like functions to connect them freely: several inputs, several outputs, skip connections. For custom runtime logic, subclass `keras.Model`.",
        [[`photo = keras.Input((64, 64, 3), name="photo")
info = keras.Input((4,), name="info")

x = layers.Conv2D(32, 3, activation="relu")(photo)
x = layers.GlobalAveragePooling2D()(x)
x = layers.concatenate([x, info])
price = layers.Dense(1, name="price")(x)

model = keras.Model([photo, info], price)`, ""]]]
    ]],
    ["Huấn luyện và dùng", "Training and using", [
      ["compile và fit", "compile and fit",
        "`compile` chọn optimizer, loss, thước đo. Nhãn là số nguyên thì dùng `sparse_categorical_crossentropy`, nhãn one-hot thì bỏ chữ `sparse`.",
        "`compile` picks the optimiser, loss and metrics. Integer labels use `sparse_categorical_crossentropy`; one-hot labels drop the `sparse`.",
        [[`(x_train, y_train), (x_test, y_test) = keras.datasets.mnist.load_data()

model.compile(optimizer="adam", loss="sparse_categorical_crossentropy", metrics=["accuracy"])
history = model.fit(x_train, y_train, epochs=5, batch_size=128, validation_split=0.1)
print(model.evaluate(x_test, y_test))
print(model.predict(x_test[:3]).argmax(axis=1))`, ""]]],
      ["Callback", "Callbacks",
        "Can thiệp trong lúc huấn luyện: dừng sớm khi hết tiến bộ, lưu bản tốt nhất, giảm learning rate.",
        "Act during training: stop early when progress ends, save the best version, lower the learning rate.",
        [[`callbacks = [
    keras.callbacks.EarlyStopping(patience=3, restore_best_weights=True),
    keras.callbacks.ModelCheckpoint("best.keras", save_best_only=True),
    keras.callbacks.ReduceLROnPlateau(factor=0.5, patience=2),
]
model.fit(x_train, y_train, epochs=50, validation_split=0.1, callbacks=callbacks)`, ""]]],
      ["Transfer learning", "Transfer learning",
        "Dùng lại model đã học trên ImageNet. Huấn luyện lớp cuối trước, sau đó mở khóa phần trên với learning rate rất nhỏ.",
        "Reuse a model trained on ImageNet. Train the final layer first, then unfreeze the upper part with a very small learning rate.",
        [[`base = keras.applications.EfficientNetV2B0(include_top=False, pooling="avg", input_shape=(224, 224, 3))
base.trainable = False

inputs = keras.Input((224, 224, 3))
x = layers.RandomFlip("horizontal")(inputs)
x = base(x, training=False)
model = keras.Model(inputs, layers.Dense(5, activation="softmax")(x))`, ""]]],
      ["Lưu model", "Saving",
        "File `.keras` chứa cả kiến trúc lẫn trọng số. Đừng tắt `safe_mode` khi mở file lạ.",
        "A `.keras` file holds architecture and weights. Don't turn off `safe_mode` for files from unknown sources.",
        [[`model.save("digits.keras")
same = keras.models.load_model("digits.keras")
model.save_weights("digits.weights.h5")`, ""]]]
    ]]
  ],
  jax: [
    ["Biến đổi hàm", "Function transformations", [
      ["NumPy trên GPU và TPU", "NumPy on GPU and TPU",
        "`jax.numpy` gần giống NumPy nhưng mảng không sửa được: thay `x[0] = 1` bằng `x.at[0].set(1)`. Số thực mặc định là `float32`. JAX không có GPU trên Windows, phải dùng WSL2 hoặc Linux.",
        "`jax.numpy` closely follows NumPy, but arrays can't be changed: write `x.at[0].set(1)` instead of `x[0] = 1`. Floats default to `float32`. JAX has no GPU support on Windows itself; use WSL2 or Linux.",
        [[`import jax
import jax.numpy as jnp

x = jnp.arange(5.0)
y = x.at[0].set(10.0)
print(x, y, jax.devices())`, ""]]],
      ["grad", "grad",
        "Biến một hàm thành hàm tính đạo hàm của nó. Hàm phải thuần: chỉ phụ thuộc tham số, không sửa gì bên ngoài. `value_and_grad` trả về cả hai.",
        "Turns a function into one computing its derivative. The function must be pure: it depends only on its arguments and changes nothing outside. `value_and_grad` returns both.",
        [[`def loss(w, x, y):
    return jnp.mean((x @ w - y) ** 2)

gradient = jax.grad(loss)              # with respect to the first argument
value, g = jax.value_and_grad(loss)(w, x, y)`, ""]]],
      ["jit", "jit",
        "Biên dịch hàm bằng XLA. Lần đầu chậm vì phải biên dịch, và biên dịch lại khi hình dạng đầu vào đổi. Không rẽ nhánh `if` theo giá trị của mảng được, dùng `jnp.where` hoặc `lax.cond`. Đo thời gian phải gọi `block_until_ready`.",
        "Compiles a function with XLA. The first call is slow, and it recompiles when input shapes change. You can't branch with `if` on array values; use `jnp.where` or `lax.cond`. Call `block_until_ready` when timing.",
        [[`@jax.jit
def step(w, x, y):
    return w - 0.1 * jax.grad(loss)(w, x, y)

for _ in range(100):
    w = step(w, x, y)
w.block_until_ready()`, ""]]],
      ["vmap", "vmap",
        "Viết hàm cho một mẫu, `vmap` cho phiên bản chạy cả batch. `in_axes` nói tham số nào có chiều batch.",
        "Write a function for one sample and `vmap` gives a version for a whole batch. `in_axes` says which arguments have a batch dimension.",
        [[`def predict(w, sample):
    return jnp.dot(w, sample)

batch_predict = jax.vmap(predict, in_axes=(None, 0))
per_sample_grads = jax.vmap(jax.grad(loss_one), in_axes=(None, 0, 0))(w, xs, ys)`, ""]]]
    ]],
    ["Dùng thật", "In practice", [
      ["Số ngẫu nhiên", "Random numbers",
        "Không có seed toàn cục. Bạn cầm một `key` và tách ra cho mỗi lần dùng; dùng lại key cũ sẽ ra đúng số cũ.",
        "There is no global seed. You hold a `key` and split it for each use; reusing a key gives the same numbers.",
        [[`key = jax.random.key(42)
key, sub = jax.random.split(key)
w = jax.random.normal(sub, (3,))`, ""]]],
      ["Mạng nơ-ron với Flax và Optax", "Neural networks with Flax and Optax",
        "JAX chỉ lo phần tính toán. Flax NNX cho layer, Optax cho optimizer, Orbax để lưu.",
        "JAX only does the computing. Flax NNX supplies layers, Optax optimisers and Orbax checkpoints.",
        [[`import optax
from flax import nnx

class MLP(nnx.Module):
    def __init__(self, rngs: nnx.Rngs):
        self.a = nnx.Linear(784, 128, rngs=rngs)
        self.b = nnx.Linear(128, 10, rngs=rngs)

    def __call__(self, x):
        return self.b(nnx.relu(self.a(x)))

model = MLP(nnx.Rngs(0))
optimizer = nnx.Optimizer(model, optax.adamw(1e-3), wrt=nnx.Param)

@nnx.jit
def train_step(model, optimizer, x, y):
    def loss_fn(m):
        return optax.softmax_cross_entropy_with_integer_labels(m(x), y).mean()
    loss, grads = nnx.value_and_grad(loss_fn)(model)
    optimizer.update(model, grads)
    return loss`, ""]]],
      ["Nhiều thiết bị", "Several devices",
        "Khai báo cách chia mảng trên các GPU hoặc TPU, `jit` tự sinh phần trao đổi dữ liệu.",
        "Declare how arrays are split across GPUs or TPUs, and `jit` generates the communication.",
        [[`from jax.sharding import NamedSharding, PartitionSpec

mesh = jax.make_mesh((jax.device_count(),), ("batch",))
x = jax.device_put(x, NamedSharding(mesh, PartitionSpec("batch")))
w = step(w, x, y)`, ""]]]
    ]]
  ],
  huggingface: [
    ["Hub", "The Hub", [
      ["Tìm và tải model", "Finding and downloading models",
        "Hub là kho Git chứa model, dataset và demo (Spaces). Đọc model card trước: giấy phép, dữ liệu huấn luyện, giới hạn. File tải về nằm trong cache `~/.cache/huggingface`. Model bị khóa (gated) phải chấp nhận điều khoản trên web trước.",
        "The Hub hosts Git repositories of models, datasets and demos (Spaces). Read the model card first: licence, training data and limits. Downloads are cached in `~/.cache/huggingface`. Gated models require accepting terms on the website first.",
        [[`pip install -U transformers datasets accelerate
hf auth login
hf download openai/whisper-tiny
hf cache ls`, "", "sh"]]],
      ["Đọc tên model", "Reading a model name",
        "Dạng `tổ-chức/tên`. `7B` là 7 tỉ tham số. `Instruct` hoặc `it` đã được dạy làm theo yêu cầu, `base` thì chỉ viết tiếp chữ. `GGUF` dành cho llama.cpp và Ollama, `AWQ`, `GPTQ` là bản đã lượng tử hóa. VRAM cần khoảng 2 GB cho mỗi tỉ tham số ở 16 bit, khoảng 0,6 GB ở 4 bit.",
        "The form is `organisation/name`. `7B` means 7 billion parameters. `Instruct` or `it` is trained to follow requests, while `base` only continues text. `GGUF` is for llama.cpp and Ollama; `AWQ` and `GPTQ` are quantised. Expect about 2 GB of VRAM per billion parameters at 16 bits and about 0.6 GB at 4 bits.",
        [[`from huggingface_hub import HfApi, hf_hub_download

for m in HfApi().list_models(filter="text-classification", sort="downloads", limit=3):
    print(m.id, m.downloads)

path = hf_hub_download("openai/whisper-tiny", "config.json", revision="main")`, ""]]]
    ]],
    ["Transformers", "Transformers", [
      ["pipeline", "pipeline",
        "Cách nhanh nhất để dùng model: chọn việc, chọn model, đưa dữ liệu vào. Luôn ghi rõ tên model, vì bản mặc định có thể thay đổi.",
        "The quickest way to use a model: choose a task and a model, then pass data. Always name the model, because the default may change.",
        [[`from transformers import pipeline

mood = pipeline("sentiment-analysis", model="distilbert/distilbert-base-uncased-finetuned-sst-2-english")
print(mood(["I love this", "This is broken"]))

listen = pipeline("automatic-speech-recognition", model="openai/whisper-tiny")
print(listen("meeting.wav")["text"])`, ""]]],
      ["Tokenizer", "Tokenisers",
        "Model không đọc chữ mà đọc số. Tokenizer cắt văn bản thành token, thường là mẩu từ, rồi đổi thành id. Phải dùng đúng tokenizer của model. Tiếng Việt thường tốn nhiều token hơn tiếng Anh.",
        "Models read numbers, not text. A tokeniser cuts text into tokens, often word pieces, and maps them to ids. Always use the model's own tokeniser. Vietnamese usually takes more tokens than English.",
        [[`from transformers import AutoTokenizer

tok = AutoTokenizer.from_pretrained("distilbert/distilbert-base-uncased")
batch = tok(["Hello world", "Hi"], padding=True, truncation=True, return_tensors="pt")
print(batch["input_ids"].shape)
print(batch["attention_mask"])            # 0 marks padding
print(tok.convert_ids_to_tokens(batch["input_ids"][0]))`, ""]]],
      ["AutoModel", "AutoModel",
        "Khi cần kiểm soát nhiều hơn `pipeline`. Đuôi của tên class cho biết đầu ra: `ForSequenceClassification` ra điểm từng nhãn, `ForCausalLM` ra token tiếp theo.",
        "For more control than `pipeline`. The class suffix tells the output: `ForSequenceClassification` gives label scores and `ForCausalLM` the next token.",
        [[`import torch
from transformers import AutoModelForSequenceClassification, AutoTokenizer

name = "distilbert/distilbert-base-uncased-finetuned-sst-2-english"
tok = AutoTokenizer.from_pretrained(name)
model = AutoModelForSequenceClassification.from_pretrained(name).eval()

with torch.inference_mode():
    logits = model(**tok("Great work", return_tensors="pt")).logits
probs = logits.softmax(dim=-1)[0]
print(model.config.id2label[probs.argmax().item()], probs.max().item())`, ""]]],
      ["Chạy LLM", "Running an LLM",
        "Model chat cần đúng khuôn hội thoại, `apply_chat_template` lo việc đó. `device_map=\"auto\"` tự chia model lên GPU và RAM. `temperature` càng cao câu trả lời càng đa dạng; `do_sample=False` cho kết quả ổn định.",
        "Chat models need the right conversation format, which `apply_chat_template` handles. `device_map=\"auto\"` spreads the model over GPU and RAM. Higher `temperature` gives more varied answers; `do_sample=False` gives stable ones.",
        [[`from transformers import AutoModelForCausalLM, AutoTokenizer

name = "Qwen/Qwen2.5-0.5B-Instruct"
tok = AutoTokenizer.from_pretrained(name)
model = AutoModelForCausalLM.from_pretrained(name, dtype="auto", device_map="auto")

messages = [
    {"role": "system", "content": "Answer in one sentence."},
    {"role": "user", "content": "What is a tensor?"},
]
inputs = tok.apply_chat_template(messages, add_generation_prompt=True,
                                 return_dict=True, return_tensors="pt").to(model.device)
out = model.generate(**inputs, max_new_tokens=80, do_sample=False)
print(tok.decode(out[0][inputs["input_ids"].shape[1]:], skip_special_tokens=True))`, ""]]],
      ["Embedding và tìm kiếm", "Embeddings and search",
        "Embedding biến câu thành vector, câu gần nghĩa thì vector gần nhau. Đây là nền của tìm kiếm theo nghĩa và RAG. Lưu vector vào pgvector, Qdrant hoặc FAISS khi có nhiều.",
        "An embedding turns a sentence into a vector, and similar meanings give nearby vectors. It underlies semantic search and RAG. For many vectors use pgvector, Qdrant or FAISS.",
        [[`from sentence_transformers import SentenceTransformer

model = SentenceTransformer("sentence-transformers/paraphrase-multilingual-MiniLM-L12-v2")
docs = ["Cách đổi mật khẩu", "Giờ mở cửa cửa hàng", "Chính sách hoàn tiền"]
scores = model.similarity(model.encode("quên password"), model.encode(docs))[0]
print(docs[scores.argmax().item()])`, ""]]]
    ]],
    ["Huấn luyện", "Training", [
      ["Datasets", "Datasets",
        "Đọc dữ liệu từ Hub, CSV, JSON hoặc Parquet mà không nạp hết vào RAM. `map` xử lý theo batch và lưu cache. `streaming=True` đọc dần bộ dữ liệu khổng lồ.",
        "Reads data from the Hub, CSV, JSON or Parquet without loading everything into RAM. `map` processes in batches and caches results. `streaming=True` reads huge datasets gradually.",
        [[`from datasets import load_dataset

data = load_dataset("csv", data_files="reviews.csv")["train"].train_test_split(test_size=0.1, seed=42)
data = data.map(lambda rows: tok(rows["text"], truncation=True, max_length=256), batched=True)
print(data["train"][0].keys())`, ""]]],
      ["Fine-tune với Trainer", "Fine-tuning with Trainer",
        "Bắt đầu từ model đã huấn luyện, dạy thêm trên dữ liệu của bạn với learning rate nhỏ. Vài nghìn mẫu sạch thường đủ cho bài phân loại.",
        "Start from a pretrained model and teach it your data with a small learning rate. A few thousand clean samples are often enough for classification.",
        [[`from transformers import AutoModelForSequenceClassification, DataCollatorWithPadding, Trainer, TrainingArguments

model = AutoModelForSequenceClassification.from_pretrained("distilbert/distilbert-base-uncased", num_labels=3)
args = TrainingArguments(
    output_dir="out",
    learning_rate=2e-5,
    per_device_train_batch_size=16,
    num_train_epochs=3,
    eval_strategy="epoch",
    save_strategy="epoch",
    load_best_model_at_end=True,
)
trainer = Trainer(model=model, args=args, train_dataset=data["train"], eval_dataset=data["test"],
                  processing_class=tok, data_collator=DataCollatorWithPadding(tok))
trainer.train()`, ""]]],
      ["LoRA và QLoRA", "LoRA and QLoRA",
        "LoRA giữ nguyên model gốc, chỉ huấn luyện vài ma trận nhỏ gắn thêm, nên file kết quả chỉ vài chục MB. QLoRA nạp model gốc ở 4 bit để fine-tune được trên một GPU phổ thông. Nên thử viết prompt tốt và RAG trước khi fine-tune.",
        "LoRA leaves the base model untouched and trains a few small added matrices, so the result is only tens of MB. QLoRA loads the base in 4 bits so a single consumer GPU can fine-tune it. Try better prompts and RAG before fine-tuning.",
        [[`import torch
from peft import LoraConfig, get_peft_model, prepare_model_for_kbit_training
from transformers import AutoModelForCausalLM, BitsAndBytesConfig

quant = BitsAndBytesConfig(load_in_4bit=True, bnb_4bit_quant_type="nf4", bnb_4bit_compute_dtype=torch.bfloat16)
model = AutoModelForCausalLM.from_pretrained("Qwen/Qwen2.5-0.5B-Instruct", quantization_config=quant, device_map="auto")
model = prepare_model_for_kbit_training(model)
model = get_peft_model(model, LoraConfig(r=16, lora_alpha=32, lora_dropout=0.05,
                                         target_modules=["q_proj", "v_proj"], task_type="CAUSAL_LM"))
model.print_trainable_parameters()`, ""]]]
    ]],
    ["Ảnh và triển khai", "Images and deployment", [
      ["Tạo ảnh với Diffusers", "Generating images with Diffusers",
        "Model diffusion bắt đầu từ nhiễu rồi khử dần theo mô tả. Nhiều bước hơn thì chi tiết hơn nhưng chậm hơn. Cố định seed để ra lại cùng một ảnh.",
        "A diffusion model starts from noise and removes it step by step following the description. More steps give more detail but take longer. Fix the seed to get the same image again.",
        [[`import torch
from diffusers import AutoPipelineForText2Image

pipe = AutoPipelineForText2Image.from_pretrained("stabilityai/sdxl-turbo", torch_dtype=torch.float16, variant="fp16")
pipe.enable_model_cpu_offload()           # for GPUs with little VRAM
seed = torch.Generator("cpu").manual_seed(7)
image = pipe("a small train station in the snow", num_inference_steps=2, guidance_scale=0.0, generator=seed).images[0]
image.save("station.png")`, ""]]],
      ["Phục vụ nhiều người dùng", "Serving many users",
        "`generate` của Transformers hợp để thử. Lên production thì dùng vLLM hoặc SGLang, chúng gộp nhiều yêu cầu để tận dụng GPU và có API kiểu OpenAI. Chạy trên máy cá nhân thì llama.cpp hoặc Ollama tiện hơn.",
        "Transformers' `generate` is fine for trying things. In production use vLLM or SGLang, which batch requests to use the GPU fully and expose an OpenAI-style API. On a personal machine llama.cpp or Ollama is easier.",
        [[`pip install vllm
vllm serve Qwen/Qwen2.5-0.5B-Instruct --port 8000
curl http://localhost:8000/v1/models`, "", "sh"]]],
      ["Demo với Gradio và Spaces", "Demos with Gradio and Spaces",
        "Gradio dựng giao diện thử model bằng vài dòng Python. Đẩy lên Spaces để có đường link công khai. Khóa API để trong Secrets, không ghi vào code.",
        "Gradio builds a test interface in a few lines of Python. Push it to Spaces for a public link. Keep API keys in Secrets, not in the code.",
        [[`import gradio as gr
from transformers import pipeline

mood = pipeline("sentiment-analysis", model="distilbert/distilbert-base-uncased-finetuned-sst-2-english")

def predict(text):
    return {r["label"]: r["score"] for r in mood(text, top_k=None)}

gr.Interface(predict, gr.Textbox(lines=3), gr.Label()).launch()`, ""]]]
    ]]
  ],
  sklearn: [
    ["Quy trình", "The workflow", [
      ["fit, predict, score", "fit, predict, score",
        "Mọi model có chung cách gọi: `fit` để học, `predict` để đoán. Đặc trưng là bảng `X` (hàng là mẫu, cột là đặc trưng), nhãn là `y`. Luôn để riêng tập test và chỉ dùng nó một lần ở cuối.",
        "Every model shares one interface: `fit` learns and `predict` guesses. Features are a table `X` (rows are samples, columns are features) and labels are `y`. Always hold out a test set and use it only once, at the end.",
        [[`from sklearn.datasets import load_breast_cancer
from sklearn.ensemble import RandomForestClassifier
from sklearn.model_selection import train_test_split

X, y = load_breast_cancer(return_X_y=True)
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, stratify=y, random_state=42)

model = RandomForestClassifier(n_estimators=300, random_state=42)
model.fit(X_train, y_train)
print(model.score(X_test, y_test))`, ""]]],
      ["Tiền xử lý và Pipeline", "Preprocessing and Pipeline",
        "Model tuyến tính, SVM, kNN cần đưa các cột về cùng thang đo; model dạng cây thì không. Đặt mọi bước vào `Pipeline` để thông tin tập test không lọt vào lúc huấn luyện (data leakage).",
        "Linear models, SVMs and kNN need columns on the same scale; tree models don't. Put every step in a `Pipeline` so nothing from the test set leaks into training.",
        [[`from sklearn.compose import ColumnTransformer
from sklearn.impute import SimpleImputer
from sklearn.linear_model import LogisticRegression
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import OneHotEncoder, StandardScaler

prepare = ColumnTransformer([
    ("numbers", make_pipeline(SimpleImputer(strategy="median"), StandardScaler()), ["age", "income"]),
    ("text", OneHotEncoder(handle_unknown="ignore"), ["city"]),
])
model = make_pipeline(prepare, LogisticRegression(max_iter=1000))
model.fit(train_df, train_df["bought"])`, ""]]],
      ["Cross-validation và chọn tham số", "Cross-validation and tuning",
        "Chia dữ liệu thành k phần, lần lượt lấy một phần để kiểm tra, cho kết quả đáng tin hơn một lần chia. `RandomizedSearchCV` thử tham số ngẫu nhiên, nhanh hơn thử hết mọi tổ hợp.",
        "Splitting data into k parts and testing on each in turn is more reliable than a single split. `RandomizedSearchCV` tries random settings and is faster than trying every combination.",
        [[`from scipy.stats import randint
from sklearn.model_selection import RandomizedSearchCV, cross_val_score

print(cross_val_score(model, X_train, y_train, cv=5, scoring="f1").mean())

search = RandomizedSearchCV(
    RandomForestClassifier(random_state=42),
    {"max_depth": randint(3, 20), "min_samples_leaf": randint(1, 10)},
    n_iter=20, cv=5, scoring="f1", n_jobs=-1, random_state=42,
)
search.fit(X_train, y_train)
print(search.best_params_, search.best_score_)`, ""]]]
    ]],
    ["Chọn model", "Choosing a model", [
      ["Phân loại và hồi quy", "Classification and regression",
        "Bắt đầu bằng model đơn giản làm mốc so sánh. Với dữ liệu bảng, gradient boosting thường tốt nhất và nhận luôn giá trị thiếu.",
        "Begin with a simple model as a baseline. On tabular data gradient boosting is usually best, and it accepts missing values directly.",
        [[`from sklearn.dummy import DummyClassifier
from sklearn.ensemble import HistGradientBoostingClassifier, HistGradientBoostingRegressor
from sklearn.linear_model import LogisticRegression, Ridge

candidates = {
    "always the most common": DummyClassifier(),
    "linear": make_pipeline(StandardScaler(), LogisticRegression(max_iter=1000)),
    "boosting": HistGradientBoostingClassifier(),
}
for name, m in candidates.items():
    print(name, cross_val_score(m, X_train, y_train, cv=5).mean())`, ""]]],
      ["Đo kết quả", "Measuring results",
        "Accuracy gây hiểu lầm khi dữ liệu lệch: 99% mẫu âm thì đoán toàn âm cũng đạt 99%. Precision trả lời \"báo dương thì đúng bao nhiêu\", recall trả lời \"tìm được bao nhiêu mẫu dương\". Chọn ngưỡng theo cái giá của từng loại sai.",
        "Accuracy misleads on unbalanced data: with 99% negatives, always guessing negative scores 99%. Precision asks how many positive calls are right, and recall how many positives are found. Choose the threshold by the cost of each mistake.",
        [[`from sklearn.metrics import classification_report, confusion_matrix, roc_auc_score

pred = model.predict(X_test)
print(confusion_matrix(y_test, pred))
print(classification_report(y_test, pred))

prob = model.predict_proba(X_test)[:, 1]
print(roc_auc_score(y_test, prob))
strict = prob > 0.8                   # fewer false alarms, more misses`, ""]]],
      ["Không có nhãn", "Without labels",
        "`KMeans` chia nhóm khi biết trước số nhóm, `HDBSCAN` tự tìm số nhóm. `PCA` rút bớt số cột mà giữ phần lớn thông tin. Nhớ chuẩn hóa thang đo trước.",
        "`KMeans` groups data when you know the number of groups, and `HDBSCAN` finds it. `PCA` reduces columns while keeping most of the information. Scale the data first.",
        [[`from sklearn.cluster import KMeans
from sklearn.decomposition import PCA

Z = StandardScaler().fit_transform(X)
flat = PCA(n_components=2).fit(Z)
print(flat.explained_variance_ratio_)
labels = KMeans(n_clusters=3, random_state=42).fit_predict(Z)`, ""]]]
    ]],
    ["Dùng thật", "In production", [
      ["Hiểu model", "Understanding the model",
        "`permutation_importance` xáo trộn từng cột rồi xem điểm giảm bao nhiêu. Cột quan trọng bất thường thường là dấu hiệu rò rỉ đáp án vào dữ liệu.",
        "`permutation_importance` shuffles each column and measures the drop in score. A suspiciously important column often means the answer leaked into the data.",
        [[`from sklearn.inspection import permutation_importance

r = permutation_importance(model, X_test, y_test, n_repeats=10, random_state=42)
for i in r.importances_mean.argsort()[::-1][:5]:
    print(i, r.importances_mean[i])`, ""]]],
      ["Lưu và triển khai", "Saving and deploying",
        "Lưu cả pipeline chứ không chỉ model. File joblib chạy được code khi mở, nên chỉ mở file của mình, và phải dùng đúng phiên bản scikit-learn lúc lưu.",
        "Save the whole pipeline, not only the model. A joblib file can run code when opened, so load only your own, with the same scikit-learn version that saved it.",
        [[`import joblib
import pandas as pd
from fastapi import FastAPI
from pydantic import BaseModel

model = joblib.load("model.joblib")       # saved with joblib.dump(model, "model.joblib")
app = FastAPI()

class Customer(BaseModel):
    age: int
    income: float
    city: str

@app.post("/predict")
def predict(c: Customer):
    return {"probability": float(model.predict_proba(pd.DataFrame([c.model_dump()]))[0, 1])}`, ""]]]
    ]]
  ],
  opencv: [
    ["Ảnh", "Images", [
      ["Ảnh là mảng NumPy", "Images are NumPy arrays",
        "Ảnh màu là mảng `(cao, rộng, 3)` kiểu `uint8`. OpenCV xếp kênh theo thứ tự BGR, còn matplotlib, PIL và model thường dùng RGB, quên đổi là màu bị sai. Tọa độ mảng là `[y, x]` nhưng hàm vẽ nhận `(x, y)`.",
        "A colour image is a `(height, width, 3)` array of `uint8`. OpenCV orders channels as BGR while matplotlib, PIL and most models use RGB; forget to convert and colours come out wrong. Arrays index as `[y, x]` but drawing functions take `(x, y)`.",
        [[`import cv2
import numpy as np

img = np.zeros((100, 200, 3), dtype=np.uint8)
cv2.rectangle(img, (20, 30), (80, 70), (0, 0, 255), thickness=-1)
print(img.shape, img[50, 40], img[5, 5])
print(cv2.cvtColor(img, cv2.COLOR_BGR2RGB)[50, 40])
print(cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)[50, 40])`, `(100, 200, 3) [  0   0 255] [0 0 0]
[255   0   0]
76`]]],
      ["Đọc, ghi, đổi kích thước", "Reading, writing, resizing",
        "`imread` trả về `None` khi sai đường dẫn chứ không báo lỗi, nên phải kiểm tra. Thu nhỏ dùng `INTER_AREA`, phóng to dùng `INTER_CUBIC`. Trên Windows, đường dẫn có dấu có thể đọc không được.",
        "`imread` returns `None` for a bad path rather than raising, so check it. Shrink with `INTER_AREA` and enlarge with `INTER_CUBIC`. On Windows, paths with accents may fail to load.",
        [[`import cv2, os, tempfile
import numpy as np

path = os.path.join(tempfile.mkdtemp(), "a.png")
cv2.imwrite(path, np.full((60, 120, 3), 200, np.uint8))
img = cv2.imread(path)
if img is None:
    raise FileNotFoundError(path)
small = cv2.resize(img, (60, 30), interpolation=cv2.INTER_AREA)   # (width, height)
print(img.shape, small.shape, img[10:20, 30:50].shape)
ok, data = cv2.imencode(".jpg", img)
print(ok, data.dtype)`, `(60, 120, 3) (30, 60, 3) (10, 20, 3)
True uint8`]]],
      ["Không gian màu", "Colour spaces",
        "Muốn tìm theo màu thì đổi sang HSV, vì tông màu (H) tách khỏi độ sáng. Trong OpenCV, H chạy từ 0 đến 179. Màu đỏ nằm ở cả hai đầu thang.",
        "To find things by colour convert to HSV, where hue (H) is separate from brightness. In OpenCV, H runs from 0 to 179. Red sits at both ends of the scale.",
        [[`import cv2
import numpy as np

img = np.zeros((50, 100, 3), np.uint8)
img[:, :50] = (0, 200, 0)
img[:, 50:] = (200, 0, 0)
hsv = cv2.cvtColor(img, cv2.COLOR_BGR2HSV)
mask = cv2.inRange(hsv, (40, 80, 80), (80, 255, 255))
print(hsv[0, 0], cv2.countNonZero(mask))`, `[ 60 255 200] 2500`]]]
    ]],
    ["Xử lý ảnh", "Processing", [
      ["Lọc và phân ngưỡng", "Filtering and thresholding",
        "Làm mờ để giảm nhiễu trước khi phân ngưỡng. Otsu tự chọn ngưỡng, `adaptiveThreshold` hợp khi ánh sáng không đều.",
        "Blur to reduce noise before thresholding. Otsu picks the threshold itself, and `adaptiveThreshold` suits uneven lighting.",
        [[`import cv2
import numpy as np

rng = np.random.default_rng(0)
gray = np.full((100, 100), 60, np.uint8)
gray[30:70, 30:70] = 180
noisy = cv2.add(gray, rng.integers(0, 40, gray.shape, dtype=np.uint8))
blur = cv2.GaussianBlur(noisy, (5, 5), 0)
level, binary = cv2.threshold(blur, 0, 255, cv2.THRESH_BINARY + cv2.THRESH_OTSU)
print(80 < level < 200, np.unique(binary), binary[50, 50], binary[5, 5])`, `True [  0 255] 255 0`]]],
      ["Cạnh và đường bao", "Edges and contours",
        "`Canny` tìm cạnh. `findContours` lấy đường bao của vùng trắng trên ảnh nhị phân, từ đó có diện tích, khung bao và hình dạng.",
        "`Canny` finds edges. `findContours` traces white regions in a binary image, giving area, bounding box and shape.",
        [[`import cv2
import numpy as np

img = np.zeros((200, 300), np.uint8)
cv2.rectangle(img, (20, 20), (80, 100), 255, -1)
cv2.circle(img, (200, 100), 40, 255, -1)
contours, _ = cv2.findContours(img, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)
for c in sorted(contours, key=lambda c: cv2.boundingRect(c)[0]):
    corners = cv2.approxPolyDP(c, 0.03 * cv2.arcLength(c, True), True)
    print(cv2.boundingRect(c), "rectangle" if len(corners) == 4 else "round")
print(cv2.Canny(img, 50, 150).any())`, `(20, 20, 61, 81) rectangle
(160, 60, 81, 81) round
True`]]],
      ["Phép hình thái", "Morphology",
        "Làm việc trên ảnh nhị phân: `OPEN` xóa đốm nhỏ, `CLOSE` lấp lỗ nhỏ.",
        "These work on binary images: `OPEN` removes small specks and `CLOSE` fills small holes.",
        [[`import cv2
import numpy as np

m = np.zeros((60, 60), np.uint8)
m[15:45, 15:45] = 255
m[30, 30] = 0
m[5, 5] = 255
k = np.ones((3, 3), np.uint8)
clean = cv2.morphologyEx(cv2.morphologyEx(m, cv2.MORPH_OPEN, k), cv2.MORPH_CLOSE, k)
print(m[30, 30], m[5, 5], "->", clean[30, 30], clean[5, 5])`, `0 255 -> 255 0`]]],
      ["Xoay và nắn phối cảnh", "Rotation and perspective",
        "Phép affine giữ các đường song song. Phép phối cảnh cần bốn cặp điểm, dùng để nắn thẳng ảnh chụp tài liệu.",
        "Affine transforms keep parallel lines parallel. A perspective transform needs four point pairs and is used to straighten photographed documents.",
        [[`import cv2
import numpy as np

img = np.zeros((200, 200), np.uint8)
cv2.fillPoly(img, [np.array([[60, 40], [150, 50], [170, 170], [30, 160]])], 255)
src = np.float32([[60, 40], [150, 50], [170, 170], [30, 160]])
dst = np.float32([[0, 0], [100, 0], [100, 140], [0, 140]])
flat = cv2.warpPerspective(img, cv2.getPerspectiveTransform(src, dst), (100, 140))
print(flat.shape, (flat > 0).mean() > 0.95)

M = cv2.getRotationMatrix2D((100, 100), 90, 1.0)
print(cv2.warpAffine(img, M, (200, 200)).shape)`, `(140, 100) True
(200, 200)`]]]
    ]],
    ["Video và nhận diện", "Video and detection", [
      ["Webcam và video", "Webcam and video",
        "`VideoCapture` nhận số camera, file hoặc địa chỉ RTSP. Luôn kiểm tra `ok`, và `release` khi xong. Bản `opencv-python-headless` không có `imshow`, hợp với server.",
        "`VideoCapture` takes a camera number, a file or an RTSP address. Always check `ok` and `release` when done. The `opencv-python-headless` build has no `imshow` and suits servers.",
        [[`import cv2

cap = cv2.VideoCapture(0)
while True:
    ok, frame = cap.read()
    if not ok:
        break
    gray = cv2.cvtColor(frame, cv2.COLOR_BGR2GRAY)
    cv2.imshow("camera", gray)
    if cv2.waitKey(1) == ord("q"):
        break
cap.release()
cv2.destroyAllWindows()`, ""]]],
      ["So khớp đặc trưng", "Matching features",
        "ORB tìm các điểm nổi bật và mô tả chúng, nên nhận ra cùng một vật dù bị xoay hay đổi cỡ. Dùng để ghép ảnh toàn cảnh, định vị vật.",
        "ORB finds distinctive points and describes them, so the same object is recognised even when rotated or scaled. It is used for panoramas and locating objects.",
        [[`import cv2
import numpy as np

rng = np.random.default_rng(1)
img = cv2.resize(rng.integers(0, 255, (30, 30), np.uint8), (300, 300), interpolation=cv2.INTER_NEAREST)
turned = cv2.rotate(img, cv2.ROTATE_90_CLOCKWISE)
orb = cv2.ORB_create(500)
k1, d1 = orb.detectAndCompute(img, None)
k2, d2 = orb.detectAndCompute(turned, None)
matches = cv2.BFMatcher(cv2.NORM_HAMMING, crossCheck=True).match(d1, d2)
print(len(matches) > 100)`, `True`]]],
      ["Chạy model deep learning", "Running deep learning models",
        "Module `dnn` chạy model ONNX mà không cần cài PyTorch. Ảnh phải được đổi kích thước, chia tỉ lệ và đổi sang RGB đúng như lúc huấn luyện. Nhận diện vật thể hiện nay thường dùng họ YOLO.",
        "The `dnn` module runs ONNX models without PyTorch. Images must be resized, scaled and converted to RGB exactly as in training. Object detection today usually relies on the YOLO family.",
        [[`import cv2

net = cv2.dnn.readNetFromONNX("classifier.onnx")
img = cv2.imread("cat.jpg")
blob = cv2.dnn.blobFromImage(img, scalefactor=1 / 255, size=(224, 224), swapRB=True)
net.setInput(blob)
scores = net.forward()[0]
print(scores.argmax())`, ""]]]
    ]]
  ],
  cuda: [
    ["Khái niệm", "Concepts", [
      ["GPU khác CPU ở đâu", "How a GPU differs from a CPU",
        "CPU có ít nhân mạnh, GPU có hàng nghìn nhân yếu chạy cùng một lệnh trên nhiều dữ liệu. GPU thắng khi việc lặp lại đều đặn trên lượng dữ liệu lớn, thua khi rẽ nhánh nhiều hoặc dữ liệu nhỏ, vì chép qua lại giữa RAM và VRAM tốn thời gian.",
        "A CPU has a few strong cores; a GPU has thousands of weak ones running the same instruction on many data items. GPUs win on regular work over large data and lose on heavy branching or small data, since copying between RAM and VRAM takes time.",
        [[`nvidia-smi                    # driver, VRAM in use, running processes
nvidia-smi dmon               # live utilisation
nvcc --version                # CUDA Toolkit version, if installed`, "", "sh"]]],
      ["Driver, Toolkit, phiên bản", "Driver, Toolkit, versions",
        "Số \"CUDA Version\" trong `nvidia-smi` là bản cao nhất driver hỗ trợ, không phải bản đã cài. Driver mới chạy được chương trình build bằng CUDA cũ hơn. Dùng PyTorch thì chỉ cần driver, vì gói pip đã kèm thư viện CUDA.",
        "The \"CUDA Version\" in `nvidia-smi` is the highest the driver supports, not what is installed. Newer drivers run programs built with older CUDA. For PyTorch you need only the driver, since the pip package includes the CUDA libraries.",
        [[`import torch

print(torch.cuda.is_available(), torch.version.cuda)
print(torch.cuda.get_device_name(0))
print(torch.cuda.get_device_properties(0).total_memory / 1e9, "GB")`, ""]]],
      ["Thread, block, grid", "Threads, blocks, grids",
        "Kernel là hàm chạy trên GPU. Mỗi thread xử lý một phần dữ liệu, gom thành block, các block hợp thành grid. Thread trong cùng block chia sẻ bộ nhớ nhanh và chờ nhau được; giữa các block thì không.",
        "A kernel is a function that runs on the GPU. Each thread handles a piece of data; threads form blocks and blocks form a grid. Threads in one block share fast memory and can wait for each other; different blocks can't.",
        [[`// index of this thread across the whole grid
int i = blockIdx.x * blockDim.x + threadIdx.x;`, ""]]]
    ]],
    ["Viết kernel", "Writing kernels", [
      ["Kernel đầu tiên", "A first kernel",
        "Bốn bước: cấp phát VRAM, chép dữ liệu xuống, gọi kernel bằng `<<<số block, thread mỗi block>>>`, chép kết quả về. Phải chặn chỉ số vượt quá mảng, vì số thread thường được làm tròn lên.",
        "Four steps: allocate VRAM, copy data down, launch the kernel with `<<<blocks, threads per block>>>`, copy results back. Guard against indexes past the array, because thread counts are usually rounded up.",
        [[`#include <cstdio>
#include <vector>

__global__ void add(const float* a, const float* b, float* out, int n) {
    int i = blockIdx.x * blockDim.x + threadIdx.x;
    if (i < n) out[i] = a[i] + b[i];
}

int main() {
    const int n = 1000, threads = 256;
    std::vector<float> a(n, 1.0f), b(n, 2.0f), out(n);
    float *da, *db, *dout;
    cudaMalloc(&da, n * sizeof(float));
    cudaMalloc(&db, n * sizeof(float));
    cudaMalloc(&dout, n * sizeof(float));
    cudaMemcpy(da, a.data(), n * sizeof(float), cudaMemcpyHostToDevice);
    cudaMemcpy(db, b.data(), n * sizeof(float), cudaMemcpyHostToDevice);

    add<<<(n + threads - 1) / threads, threads>>>(da, db, dout, n);

    cudaMemcpy(out.data(), dout, n * sizeof(float), cudaMemcpyDeviceToHost);
    std::printf("%f\\n", out[999]);
    cudaFree(da); cudaFree(db); cudaFree(dout);
}`, ""],
        [`nvcc -O3 add.cu -o add && ./add`, "", "sh"]]],
      ["Kiểm tra lỗi", "Checking errors",
        "Hàm CUDA trả về mã lỗi chứ không ném exception. Kernel chạy bất đồng bộ nên lỗi bên trong chỉ hiện ở lời gọi sau. `CUDA_LAUNCH_BLOCKING=1` giúp tìm đúng chỗ khi debug, kể cả với PyTorch.",
        "CUDA functions return error codes rather than throwing. Kernels run asynchronously, so their errors surface at a later call. `CUDA_LAUNCH_BLOCKING=1` helps locate them while debugging, in PyTorch too.",
        [[`#include <cstdio>
#include <cstdlib>

#define CHECK(call) do { cudaError_t e = (call); if (e != cudaSuccess) { \\
    std::fprintf(stderr, "%s:%d %s\\n", __FILE__, __LINE__, cudaGetErrorString(e)); \\
    std::exit(1); } } while (0)

int main() {
    float* p;
    CHECK(cudaMalloc(&p, 1024));
    CHECK(cudaDeviceSynchronize());
    CHECK(cudaFree(p));
}`, ""]]],
      ["Bộ nhớ dùng chung và atomic", "Shared memory and atomics",
        "`__shared__` là vùng nhớ nhanh của một block. `__syncthreads` bắt cả block chờ nhau. Nhiều thread cùng ghi một ô phải dùng phép atomic.",
        "`__shared__` is a block's fast memory. `__syncthreads` makes the whole block wait. When many threads write one location, use atomic operations.",
        [[`#define BINS 256

__global__ void histogram(const unsigned char* data, int n, int* bins) {
    __shared__ int local[BINS];
    if (threadIdx.x < BINS) local[threadIdx.x] = 0;     // launch with 256 threads per block
    __syncthreads();

    for (int i = blockIdx.x * blockDim.x + threadIdx.x; i < n; i += gridDim.x * blockDim.x)
        atomicAdd(&local[data[i]], 1);
    __syncthreads();

    if (threadIdx.x < BINS) atomicAdd(&bins[threadIdx.x], local[threadIdx.x]);
}`, ""]]],
      ["Dùng thư viện trước", "Use libraries first",
        "Nhân ma trận, sắp xếp, FFT đã có thư viện tối ưu sẵn: cuBLAS, Thrust, cuFFT, cuDNN. Tự viết kernel chỉ khi không có hàm phù hợp.",
        "Matrix multiplication, sorting and FFTs already have tuned libraries: cuBLAS, Thrust, cuFFT and cuDNN. Write your own kernel only when nothing fits.",
        [[`#include <cstdio>
#include <thrust/device_vector.h>
#include <thrust/reduce.h>
#include <thrust/sort.h>

int main() {
    thrust::device_vector<int> v(3);
    v[0] = 30; v[1] = 4; v[2] = 12;
    thrust::sort(v.begin(), v.end());
    int sum = thrust::reduce(v.begin(), v.end());
    std::printf("%d %d\\n", static_cast<int>(v[0]), sum);
}`, ""]]]
    ]],
    ["CUDA từ Python", "CUDA from Python", [
      ["CuPy và Numba", "CuPy and Numba",
        "CuPy có API như NumPy nhưng chạy trên GPU. Numba biên dịch hàm Python thành kernel. Cả hai không cần viết C++.",
        "CuPy mirrors the NumPy API on the GPU. Numba compiles Python functions into kernels. Neither needs C++.",
        [[`import cupy as cp

x = cp.random.rand(10_000, 1_000)
y = cp.linalg.norm(x, axis=1)
print(cp.asnumpy(y[:3]))          # copy back to the CPU`, ""]]],
      ["Đo tốc độ đúng cách", "Timing correctly",
        "Lệnh GPU trả về trước khi tính xong, nên phải `synchronize` trước khi bấm giờ. Bỏ qua lần chạy đầu vì còn khởi tạo. Nsight Systems cho biết GPU đang bận hay đang chờ dữ liệu.",
        "GPU calls return before the work is done, so `synchronize` before reading the clock. Skip the first run because of start-up cost. Nsight Systems shows whether the GPU is busy or waiting for data.",
        [[`import time
import torch

x = torch.randn(4096, 4096, device="cuda")
x @ x                              # warm up
torch.cuda.synchronize()
start = time.perf_counter()
for _ in range(10):
    x @ x
torch.cuda.synchronize()
print((time.perf_counter() - start) / 10)`, ""]]],
      ["Lỗi hay gặp", "Common errors",
        "`out of memory`: giảm batch, dùng số 16 bit, xem có process khác đang giữ VRAM. `no kernel image is available`: bản PyTorch không hỗ trợ đời GPU này. `device-side assert triggered`: thường do nhãn vượt quá số lớp, chạy lại trên CPU để thấy thông báo rõ.",
        "`out of memory`: use smaller batches or 16-bit numbers, and check for other processes holding VRAM. `no kernel image is available`: this PyTorch build doesn't support the GPU generation. `device-side assert triggered`: usually a label beyond the number of classes; rerun on the CPU for a clear message.",
        [[`CUDA_LAUNCH_BLOCKING=1 python train.py
CUDA_VISIBLE_DEVICES=1 python train.py      # use only the second GPU`, "", "sh"]]]
    ]]
  ],
  cudnn: [
    ["Dùng cuDNN", "Using cuDNN", [
      ["cuDNN nằm ở đâu", "Where cuDNN fits",
        "PyTorch gọi cuDNN cho convolution và một số phép khác, còn nhân ma trận thì dùng cuBLAS. Bạn gần như không gọi trực tiếp. Gói pip của PyTorch đã kèm sẵn, không cần cài riêng.",
        "PyTorch calls cuDNN for convolutions and some other operations, and cuBLAS for matrix multiplication. You almost never call it directly. PyTorch's pip package includes it, so nothing extra to install.",
        [[`import torch

print(torch.backends.cudnn.is_available())
print(torch.backends.cudnn.version())`, ""]]],
      ["benchmark", "benchmark",
        "Với `benchmark = True`, lần đầu gặp một kích thước đầu vào, cuDNN thử nhiều thuật toán rồi nhớ cái nhanh nhất. Có lợi khi kích thước ảnh cố định; kích thước đổi liên tục thì lại chậm đi.",
        "With `benchmark = True`, the first time cuDNN sees an input size it tries several algorithms and remembers the fastest. It helps with fixed image sizes and hurts when sizes keep changing.",
        [[`torch.backends.cudnn.benchmark = True      # fixed input size

model = model.to(memory_format=torch.channels_last)
x = x.to(memory_format=torch.channels_last)   # often faster for convolutions`, ""]]],
      ["Kết quả lặp lại được", "Reproducible results",
        "Hai lần chạy có thể lệch nhau chút ít vì thứ tự cộng số thực khác nhau. Bật chế độ xác định khi cần so sánh thí nghiệm, đổi lại chậm hơn. Khác đời GPU hoặc phiên bản thì vẫn có thể lệch.",
        "Two runs may differ slightly because floats are added in different orders. Turn on deterministic mode to compare experiments, at some cost in speed. Results may still differ between GPU generations or versions.",
        [[`import os
os.environ["CUBLAS_WORKSPACE_CONFIG"] = ":4096:8"

import torch
torch.manual_seed(42)
torch.backends.cudnn.benchmark = False
torch.use_deterministic_algorithms(True)`, ""]]],
      ["Lỗi cuDNN", "cuDNN errors",
        "`CUDNN_STATUS_NOT_INITIALIZED` hay `Unable to find a valid cuDNN algorithm` thường do hết VRAM hoặc lẫn phiên bản cuDNN trong hệ thống. Thử tắt cuDNN để biết lỗi có phải ở nó không, rồi kiểm tra `LD_LIBRARY_PATH`.",
        "`CUDNN_STATUS_NOT_INITIALIZED` or `Unable to find a valid cuDNN algorithm` usually means no VRAM left or mixed cuDNN versions on the system. Disable cuDNN to see whether it is the cause, then check `LD_LIBRARY_PATH`.",
        [[`with torch.backends.cudnn.flags(enabled=False):
    out = model(x)`, ""]]]
    ]]
  ],
  tensorrt: [
    ["Từ model tới engine", "From model to engine", [
      ["Quy trình", "The workflow",
        "Huấn luyện bằng PyTorch, xuất ONNX, build thành engine cho đúng loại GPU, rồi chạy engine. TensorRT chỉ dùng để suy luận. Với LLM thì dùng TensorRT-LLM, là dự án riêng.",
        "Train in PyTorch, export to ONNX, build an engine for that GPU type, then run it. TensorRT is for inference only. For LLMs use TensorRT-LLM, a separate project.",
        [[`trtexec --onnx=model.onnx --saveEngine=model.engine --fp16
trtexec --loadEngine=model.engine        # measure latency and throughput`, "", "sh"]]],
      ["Độ chính xác số", "Numeric precision",
        "FP16 gần như không mất độ chính xác và là lựa chọn đầu tiên. INT8 nhanh hơn nữa nhưng cần dữ liệu hiệu chuẩn, và phải đo lại kết quả trên tập kiểm tra.",
        "FP16 loses almost no accuracy and is the first choice. INT8 is faster still but needs calibration data, and results must be measured again on a test set.",
        [[`import modelopt.torch.quantization as mtq

def calibrate(m):
    for x, _ in calibration_loader:
        m(x.cuda())

model = mtq.quantize(model, mtq.INT8_DEFAULT_CFG, calibrate)
torch.onnx.export(model, (example,), "model_int8.onnx")`, ""]]],
      ["Batch và kích thước động", "Dynamic batches and shapes",
        "Mặc định engine cố định kích thước đầu vào. Muốn thay đổi thì khai khoảng nhỏ nhất, hay dùng nhất, lớn nhất. Khoảng càng rộng càng khó tối ưu.",
        "By default an engine has a fixed input size. To vary it, declare minimum, typical and maximum shapes. The wider the range, the harder it is to optimise.",
        [[`trtexec --onnx=model.onnx --saveEngine=model.engine --fp16 --minShapes=input:1x3x224x224 --optShapes=input:8x3x224x224 --maxShapes=input:32x3x224x224`, "", "sh"]]],
      ["Cách dễ hơn", "Easier routes",
        "Torch-TensorRT dùng ngay trong PyTorch và để lại phần không hỗ trợ cho PyTorch chạy. ONNX Runtime có sẵn TensorRT làm một lựa chọn tăng tốc. Hãy thử hai cách này trước khi dùng API gốc.",
        "Torch-TensorRT works inside PyTorch and leaves unsupported parts to PyTorch. ONNX Runtime offers TensorRT as an execution provider. Try these before the native API.",
        [[`import torch
import torch_tensorrt

fast = torch.compile(model.eval().cuda(), backend="tensorrt")

import onnxruntime as ort
session = ort.InferenceSession("model.onnx", providers=[
    "TensorrtExecutionProvider", "CUDAExecutionProvider", "CPUExecutionProvider",
])`, ""]]],
      ["Lỗi hay gặp", "Common problems",
        "Engine gắn với đời GPU và phiên bản TensorRT, đổi một trong hai thì phải build lại. Operator không được hỗ trợ thì đổi opset, viết lại đoạn đó bằng phép có sẵn, hoặc để PyTorch chạy phần ấy. Dùng Polygraphy để so kết quả với bản gốc.",
        "An engine is tied to the GPU generation and TensorRT version; change either and rebuild. For unsupported operators try another opset, rewrite the part with supported operations, or let PyTorch run it. Polygraphy compares results with the original.",
        [[`polygraphy run model.onnx --trt --onnxrt`, "", "sh"]]]
    ]]
  ],
  anaconda: [
    ["Môi trường", "Environments", [
      ["conda, Miniconda, Miniforge", "conda, Miniconda, Miniforge",
        "Anaconda cài sẵn hàng trăm gói, Miniconda chỉ có conda, Miniforge giống Miniconda nhưng lấy gói từ conda-forge. Kho mặc định của Anaconda thu phí với tổ chức trên 200 người, còn conda-forge thì miễn phí.",
        "Anaconda ships hundreds of packages, Miniconda only conda, and Miniforge is like Miniconda but uses conda-forge. Anaconda's default repository charges organisations of more than 200 people; conda-forge is free.",
        [[`conda --version
conda config --add channels conda-forge
conda config --set channel_priority strict`, "", "sh"]]],
      ["Tạo và dùng môi trường", "Creating and using environments",
        "Mỗi dự án một môi trường riêng để phiên bản không đụng nhau. Đừng cài gì vào `base`. Khác với venv, conda cài được cả phiên bản Python và thư viện C như CUDA, GDAL.",
        "Give each project its own environment so versions don't clash. Don't install into `base`. Unlike venv, conda also installs Python versions and C libraries such as CUDA and GDAL.",
        [[`conda create -n vision python=3.12 numpy pandas
conda activate vision
conda install scikit-learn
conda env list
conda env remove -n vision`, "", "sh"]]],
      ["environment.yml", "environment.yml",
        "Ghi lại môi trường để người khác dựng lại. `--from-history` chỉ ghi gói bạn chủ động cài, nên dùng được trên hệ điều hành khác.",
        "Records an environment so others can recreate it. `--from-history` lists only packages you asked for, so it works on other operating systems.",
        [[`conda env export --from-history > environment.yml
conda env create -f environment.yml
conda env update -f environment.yml --prune`, "", "sh"]]],
      ["Dùng chung với pip", "Using pip alongside",
        "Cài bằng conda trước, pip sau cùng, vì conda không biết pip đã thay đổi gì. PyTorch từ bản 2.6 không còn phát hành qua kênh conda chính thức, nên cài bằng pip trong môi trường conda.",
        "Install with conda first and pip last, because conda doesn't know what pip changed. Since version 2.6 PyTorch no longer publishes to its official conda channel, so install it with pip inside the conda environment.",
        [[`conda activate vision
python -m pip install torch torchvision
conda list | grep pypi`, "", "sh"]]],
      ["Có cần conda không", "Do you need conda",
        "Chỉ dùng gói Python thì `uv` hoặc venv nhẹ và nhanh hơn. Chọn conda khi cần thư viện ngoài Python, nhất là trong khoa học và địa lý. Pixi là lựa chọn mới dùng cùng kho conda-forge và có lock file.",
        "For Python packages only, `uv` or venv is lighter and faster. Choose conda when you need non-Python libraries, especially in science and geography. Pixi is a newer option using conda-forge with a lock file.",
        [[`uv venv && uv pip install numpy pandas
pixi init && pixi add python numpy gdal`, "", "sh"]]]
    ]]
  ]
};
