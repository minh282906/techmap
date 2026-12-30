LESSONS["javascript"] = [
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
{ name: 'An', points: 0, role: 'guest' }`]]],
      ["Symbol và BigInt","Symbol and BigInt","`BigInt` là số nguyên không giới hạn, viết bằng đuôi `n`; số thường chỉ chính xác tới khoảng 9 triệu tỷ. Hai loại không trộn lẫn được. `Symbol` tạo ra tên không bao giờ trùng, dùng để gắn thêm thứ vào object mà không đụng khóa có sẵn.","`BigInt` is an integer with no limit, written with an `n`; ordinary numbers are exact only up to about 9 quadrillion. The two can't be mixed. A `Symbol` is a name that never clashes, used to attach something to an object without touching existing keys.",[["console.log(Number.MAX_SAFE_INTEGER, 9007199254740993);\nconsole.log(9007199254740993n, 2n ** 70n, 7n / 2n);\ntry {\n  console.log(1n + 1);\n} catch (e) {\n  console.log(e.name);\n}\n\nconst hidden = Symbol(\"hidden\");\nconst user = { name: \"An\", [hidden]: 42 };\nconsole.log(Object.keys(user), user[hidden]);","9007199254740991 9007199254740992\n9007199254740993n 1180591620717411303424n 3n\nTypeError\n[ 'name' ] 42"]]]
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
{ n: 1, tags: [ 'x' ] }`]]],
      ["Phương thức mới của mảng","Newer array methods","`toSorted`, `toReversed`, `with` trả về mảng mới, không làm đổi mảng cũ như `sort` và `reverse`. `at(-1)` lấy phần tử cuối. `Object.groupBy` gom nhóm chỉ trong một dòng, trước đây phải dùng `reduce`.","`toSorted`, `toReversed` and `with` return a new array instead of changing the old one like `sort` and `reverse`. `at(-1)` gets the last item. `Object.groupBy` groups in one line, which used to need `reduce`.",[["const nums = [3, 1, 2];\nconsole.log(nums.toSorted(), nums.with(0, 9), nums, nums.at(-1));\n\nconst trips = [\n  { city: \"Kyoto\", days: 3 },\n  { city: \"Nara\", days: 1 },\n  { city: \"Osaka\", days: 3 },\n];\nconst byDays = Object.groupBy(trips, (t) => t.days);\nconsole.log(byDays[3].map((t) => t.city));\nconsole.log(trips.findLast((t) => t.days === 3).city, [1, [2, [3]]].flat(Infinity));","[ 1, 2, 3 ] [ 9, 1, 2 ] [ 3, 1, 2 ] 2\n[ 'Kyoto', 'Osaka' ]\nOsaka [ 1, 2, 3 ]"]]],
      ["Phép toán trên Set","Set operations","Giao, hợp, hiệu của hai tập giờ có sẵn, không phải tự lọc. `new Set(mảng)` là cách bỏ trùng ngắn nhất. Lưu ý: hai object giống nhau vẫn tính là khác, vì `Set` so theo object chứ không so nội dung.","Intersection, union and difference are now built in. `new Set(array)` is the shortest way to remove duplicates. Note that two identical objects still count as different, because `Set` compares the object, not its contents.",[["const backend = new Set([\"An\", \"Binh\", \"Chi\"]);\nconst frontend = new Set([\"Chi\", \"Dung\"]);\n\nconsole.log([...backend.intersection(frontend)]);\nconsole.log([...backend.union(frontend)]);\nconsole.log([...backend.difference(frontend)]);\nconsole.log([...new Set([1, 1, 2, 3, 3])], new Set([{}, {}]).size);","[ 'Chi' ]\n[ 'An', 'Binh', 'Chi', 'Dung' ]\n[ 'An', 'Binh' ]\n[ 1, 2, 3 ] 2"]]],
      ["getter, setter, Object.freeze","getter, setter, Object.freeze","Getter là giá trị được tính lại mỗi lần đọc, nên không bao giờ cũ. `Object.freeze` khóa object nhưng chỉ lớp ngoài cùng, object bên trong vẫn sửa được. Sửa object đã khóa thì module báo lỗi, script thường thì lặng lẽ bỏ qua.","A getter is recomputed on every read, so it is never out of date. `Object.freeze` locks an object, but only its outer layer; objects inside can still change. Changing a frozen object throws in a module and is silently ignored in a plain script.",[["const cart = {\n  items: [120, 80],\n  get total() {\n    return this.items.reduce((a, b) => a + b, 0);\n  },\n};\ncart.items.push(50);\nconsole.log(cart.total);\n\nconst config = Object.freeze({ port: 80, tags: [\"a\"] });\nconfig.tags.push(\"b\");\ntry {\n  config.port = 81;\n} catch (e) {\n  console.log(e.name, config);\n}","250\nTypeError { port: 80, tags: [ 'a', 'b' ] }"]]]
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
[ 'T-1', 'T-2', 'T-3' ]`]]],
      ["debounce và throttle","debounce and throttle","Ô tìm kiếm gọi API theo từng phím là quá nhiều. `debounce` chờ người dùng ngừng gõ rồi mới chạy một lần. `throttle` thì chạy đều, cách nhau một khoảng, hợp với cuộn trang. Cả hai chỉ là closure cộng với đồng hồ.","A search box that calls the API on every key is too much. `debounce` waits until typing stops, then runs once. `throttle` runs at a steady pace, good for scrolling. Both are just a closure plus a timer.",[["function debounce(fn, ms) {\n  let timer;\n  return (...args) => {\n    clearTimeout(timer);\n    timer = setTimeout(() => fn(...args), ms);\n  };\n}\n\nfunction throttle(fn, ms) {\n  let last = -Infinity;\n  return (...args) => {\n    const now = performance.now();\n    if (now - last < ms) return;\n    last = now;\n    fn(...args);\n  };\n}\n\nconst search = debounce((text) => console.log(\"search:\", text), 30);\nfor (const text of [\"t\", \"to\", \"tok\", \"tokyo\"]) search(text);\n\nconst scroll = throttle((y) => console.log(\"scroll:\", y), 1000);\nfor (const y of [0, 10, 20]) scroll(y);","scroll: 0\nsearch: tokyo"]]],
      ["Nhớ kết quả và currying","Memoising and currying","Nhớ kết quả là giữ lại đáp án của lần gọi trước, chỉ đúng khi cùng đầu vào luôn ra cùng đầu ra. Currying là hàm trả về hàm, giúp chuẩn bị trước một phần tham số rồi dùng lại nhiều nơi.","Memoising keeps the answers of earlier calls; it is right only when the same input always gives the same output. Currying is a function that returns a function, so you can fix some arguments first and reuse the rest.",[["const memo = (fn) => {\n  const seen = new Map();\n  return (x) => {\n    if (!seen.has(x)) seen.set(x, fn(x));\n    return seen.get(x);\n  };\n};\nlet runs = 0;\nconst square = memo((x) => (runs++, x * x));\nconsole.log(square(9), square(9), \"runs:\", runs);\n\nconst withTax = (rate) => (price) => Math.round(price * (1 + rate));\nconsole.log([100, 250].map(withTax(0.1)));","81 81 runs: 1\n[ 110, 275 ]"]]]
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
1 Apr 2026, 11:30`]]],
      ["Trường private và static","Private fields and static","Tên bắt đầu bằng `#` là private thật: bên ngoài viết `obj.#x` là sai cú pháp. `static` thuộc về class, hay dùng cho hàm tạo object theo cách khác. Dấu `_` ở đầu tên chỉ là quy ước, không chặn được ai.","Names starting with `#` are truly private: `obj.#x` outside the class is a syntax error. `static` belongs to the class, often used for other ways to create objects. A leading `_` is only a convention and stops nobody.",[["class Account {\n  #balance = 0;\n  static from(amount) {\n    const a = new Account();\n    a.deposit(amount);\n    return a;\n  }\n  deposit(amount) {\n    if (amount <= 0) throw new RangeError(\"amount must be positive\");\n    this.#balance += amount;\n  }\n  get balance() {\n    return this.#balance;\n  }\n}\n\nconst a = Account.from(500);\ntry {\n  a.balance = 1_000_000;           // no setter\n} catch (e) {\n  console.log(e.name);\n}\nconsole.log(a.balance, Object.keys(a));","TypeError\n500 []"]]],
      ["Tự làm object duyệt được","Making your own iterable","Có hàm `[Symbol.iterator]` là dùng được với `for...of`, spread và `Array.from`. Viết nó bằng generator là ngắn nhất. Iterator mới còn có sẵn `map`, `filter`, `take`, tính tới đâu lấy tới đó.","Any object with `[Symbol.iterator]` works with `for...of`, spread and `Array.from`. A generator is the shortest way to write it. Modern iterators also have `map`, `filter` and `take`, computed one item at a time.",[["class Line {\n  constructor(...stations) {\n    this.stations = stations;\n  }\n  *[Symbol.iterator]() {\n    for (const [i, name] of this.stations.entries()) yield `${i + 1}. ${name}`;\n  }\n}\nconsole.log([...new Line(\"Ueno\", \"Akihabara\", \"Tokyo\")]);\n\nfunction* naturals() {\n  for (let n = 1; ; n++) yield n;\n}\nconsole.log(naturals().filter((n) => n % 7 === 0).take(3).toArray());","[ '1. Ueno', '2. Akihabara', '3. Tokyo' ]\n[ 7, 14, 21 ]"]]],
      ["Proxy","Proxy","Đứng giữa để chặn mọi lần đọc, ghi vào object. Vue 3 dùng cách này để biết dữ liệu đổi mà vẽ lại màn hình. Mạnh nhưng khó lần theo, nên trong code thường ngày ít khi cần.","Sits in the middle and catches every read and write of an object. Vue 3 uses this to notice changed data and redraw the screen. Powerful but hard to trace, so everyday code rarely needs it.",[["function reactive(target, onChange) {\n  return new Proxy(target, {\n    set(obj, key, value) {\n      const old = obj[key];\n      const ok = Reflect.set(obj, key, value);\n      if (old !== value) onChange(key, old, value);\n      return ok;\n    },\n  });\n}\n\nconst state = reactive({ count: 0 }, (key, from, to) => console.log(`${key}: ${from} -> ${to}`));\nstate.count++;\nstate.count = 1;\nstate.name = \"An\";","count: 0 -> 1\nname: undefined -> An"]]],
      ["Định dạng số, tiền, ngày với Intl","Formatting numbers, money and dates with Intl","Mỗi nước viết số và ngày một kiểu. `Intl` có sẵn trong mọi trình duyệt nên không cần thư viện. `localeCompare` sắp xếp đúng thứ tự chữ có dấu, còn `sort` mặc định đẩy chữ có dấu xuống cuối.","Each country writes numbers and dates its own way. `Intl` is in every browser, so no library is needed. `localeCompare` sorts accented letters correctly, while plain `sort` pushes them to the end.",[["const n = 1234567.891;\nconsole.log(new Intl.NumberFormat(\"en-US\").format(n), new Intl.NumberFormat(\"de-DE\").format(n));\nconsole.log(new Intl.NumberFormat(\"ja-JP\", { style: \"currency\", currency: \"JPY\" }).format(1500));\n\nconst date = new Date(Date.UTC(2026, 11, 31));\nconsole.log(new Intl.DateTimeFormat(\"vi-VN\", { timeZone: \"UTC\" }).format(date));\nconsole.log(new Intl.RelativeTimeFormat(\"en\", { numeric: \"auto\" }).format(-1, \"day\"));\n\nconst names = [\"Vinh\", \"Đà Nẵng\", \"An Giang\"];\nconsole.log(names.toSorted().at(-1), names.toSorted((a, b) => a.localeCompare(b, \"vi\")));","1,234,567.891 1.234.567,891\n￥1,500\n31/12/2026\nyesterday\nĐà Nẵng [ 'An Giang', 'Đà Nẵng', 'Vinh' ]"]]]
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
}`, ""]]],
      ["Hủy việc đang chạy","Cancelling work","`AbortController` là công tắc hủy dùng chung cho `fetch`, bộ hẹn giờ của Node, và cả sự kiện. `AbortSignal.timeout(ms)` tự hủy khi quá giờ. `fetch` trong trình duyệt không có giới hạn thời gian để bạn chỉnh, nên hãy tự đặt.","`AbortController` is one cancel switch shared by `fetch`, Node's timers and even event listeners. `AbortSignal.timeout(ms)` cancels by itself when time is up. Browser `fetch` has no timeout setting, so set your own.",[["import { setTimeout as sleep } from \"node:timers/promises\";\n\nasync function load(signal) {\n  await sleep(500, null, { signal });  // stands in for fetch(url, { signal })\n  return \"data\";\n}\n\nconst controller = new AbortController();\nsetTimeout(() => controller.abort(), 20);\ntry {\n  await load(controller.signal);\n} catch (e) {\n  console.log(e.name);\n}\n\nawait load(AbortSignal.timeout(20)).catch((e) => console.log(\"too slow:\", e.name));","AbortError\ntoo slow: AbortError"]]],
      ["Giới hạn số việc chạy cùng lúc","Limiting how much runs at once","`Promise.all` với 1000 đường dẫn là gửi cả 1000 yêu cầu một lúc, dễ bị máy chủ chặn. Cho vài \"công nhân\" cùng rút việc từ một danh sách thì lúc nào cũng chỉ có chừng đó việc đang chạy.","`Promise.all` on 1000 links sends all 1000 requests together and may get you blocked. Let a few \"workers\" take jobs from one shared list, and only that many run at any time.",[["async function pool(items, limit, job) {\n  const results = [];\n  const queue = items.entries();\n  const worker = async () => {\n    for (const [i, item] of queue) results[i] = await job(item);\n  };\n  await Promise.all(Array.from({ length: limit }, worker));\n  return results;\n}\n\nlet running = 0, most = 0;\nconst out = await pool([1, 2, 3, 4, 5, 6], 2, async (n) => {\n  most = Math.max(most, ++running);\n  await new Promise((r) => setTimeout(r, 5));\n  running--;\n  return n * 10;\n});\nconsole.log(out, \"at most\", most);","[ 10, 20, 30, 40, 50, 60 ] at most 2"]]],
      ["Luồng dữ liệu với for await","Streams with for await","Dữ liệu tới từng phần như file lớn hay câu trả lời của AI thì đọc bằng `for await`, không phải chờ đủ mới xử lý. Hàm `async function*` tạo ra một luồng như vậy.","Data that arrives in pieces, such as a big file or an AI reply, is read with `for await`, so you don't wait for all of it. An `async function*` creates such a stream.",[["async function* reply() {\n  for (const word of [\"The\", \"train\", \"is\", \"here\"]) {\n    await new Promise((r) => setTimeout(r, 3));\n    yield word;\n  }\n}\n\nlet text = \"\";\nfor await (const word of reply()) {\n  text += (text && \" \") + word;\n  console.log(text);\n}","The\nThe train\nThe train is\nThe train is here"]]]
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
const cart = JSON.parse(localStorage.getItem("cart") ?? "[]");`, ""]]],
      ["Một listener cho cả danh sách","One listener for a whole list","Sự kiện nổi lên từ phần tử được bấm tới các phần tử bao ngoài. Vì vậy chỉ cần gắn một listener ở danh sách, mục thêm sau này cũng tự bấm được. `closest` tìm phần tử cần xử lý, kể cả khi người dùng bấm trúng icon bên trong.","Events bubble up from the clicked element to its parents. So one listener on the list is enough, and items added later work too. `closest` finds the right element even when the user hits an icon inside it.",[["const list = document.querySelector(\"#todos\");\n\nlist.addEventListener(\"click\", (event) => {\n  const button = event.target.closest(\"button[data-action]\");\n  if (!button) return;\n  const item = button.closest(\"li\");\n  if (button.dataset.action === \"remove\") item.remove();\n  if (button.dataset.action === \"done\") item.classList.toggle(\"done\");\n});",""]]],
      ["Biết khi phần tử hiện ra","Knowing when an element appears","`IntersectionObserver` báo khi phần tử vào khung nhìn, dùng để tải ảnh trễ hoặc cuộn vô hạn mà không phải nghe sự kiện cuộn. Riêng ảnh thì `loading=\"lazy\"` trong HTML là đủ.","`IntersectionObserver` tells you when an element enters the view, for loading things late or endless scrolling, without listening to scroll events. For images alone, `loading=\"lazy\"` in the HTML is enough.",[["const observer = new IntersectionObserver((entries) => {\n  for (const entry of entries) {\n    if (!entry.isIntersecting) continue;\n    entry.target.classList.add(\"visible\");\n    observer.unobserve(entry.target);   // once is enough\n  }\n}, { rootMargin: \"200px\" });            // start a little early\n\ndocument.querySelectorAll(\".card\").forEach((card) => observer.observe(card));",""]]],
      ["Tự tạo thẻ HTML","Making your own HTML tag","Web component là thẻ riêng do trình duyệt hỗ trợ sẵn, dùng được trong mọi framework. Tên bắt buộc có dấu gạch ngang. Shadow DOM giữ CSS bên trong không lẫn ra ngoài trang.","A web component is your own tag, supported by the browser itself and usable in any framework. The name must contain a hyphen. Shadow DOM keeps its CSS from leaking into the page.",[["class StationSign extends HTMLElement {\n  connectedCallback() {\n    const root = this.shadowRoot ?? this.attachShadow({ mode: \"open\" });\n    root.innerHTML = `\n      <style>b { border-bottom: 4px solid green; }</style>\n      <b></b>`;\n    root.querySelector(\"b\").textContent = this.getAttribute(\"name\");\n  }\n}\ncustomElements.define(\"station-sign\", StationSign);\n\n// <station-sign name=\"Shinjuku\"></station-sign>",""]]],
      ["Việc nặng đưa sang Web Worker","Moving heavy work to a Web Worker","JavaScript của trang chạy trên một luồng, nên tính toán lâu làm trang đứng hình. Worker chạy ở luồng khác và trao đổi bằng tin nhắn. Worker không chạm được vào DOM.","A page's JavaScript runs on one thread, so long calculations freeze it. A worker runs on another thread and talks through messages. It can't touch the DOM.",[["// worker.js\nonmessage = (event) => {\n  const n = event.data;\n  let sum = 0;\n  for (let i = 0; i < n; i++) sum += Math.sqrt(i);\n  postMessage(sum);\n};\n\n// main.js\nconst worker = new Worker(\"worker.js\");\nworker.onmessage = (event) => console.log(\"done\", event.data);\nworker.onerror = (event) => console.error(event.message);\nworker.postMessage(500_000_000);       // the page stays responsive",""]]]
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
    ]],
    ["Đọc code AI viết", "Reading AI-written code", [
      ["forEach không chờ async", "forEach doesn't wait",
        "`forEach` bỏ qua Promise mà callback trả về, nên \"done\" in ra trước khi việc xong. Cần chờ thì dùng `for...of` để chạy lần lượt, hoặc `Promise.all` để chạy cùng lúc.",
        "`forEach` ignores the Promise its callback returns, so \"done\" prints before the work finishes. Use `for...of` to run in order or `Promise.all` to run together.",
        [[`const save = async (n) => { await null; console.log("saved", n); };

[1, 2].forEach(async (n) => { await save(n); });
console.log("done?");

await new Promise((r) => setTimeout(r, 10));
for (const n of [3, 4]) await save(n);
console.log("done");`, `done?
saved 1
saved 2
saved 3
saved 4
done`]]],
      ["Thiếu await trong try", "A missing await inside try",
        "`return load()` trả Promise ra ngoài trước khi nó lỗi, nên `catch` ở đây không bao giờ chạy. Thêm `await` thì lỗi mới rơi vào đúng chỗ. Rất dễ bỏ sót vì code trông vẫn đúng.",
        "`return load()` hands the Promise out before it fails, so this `catch` never runs. With `await` the error lands where you expect. It's easy to miss because the code looks right.",
        [[`const load = async () => { throw new Error("offline"); };

const wrong = async () => { try { return load(); } catch { return "cached"; } };
const right = async () => { try { return await load(); } catch { return "cached"; } };

console.log(await wrong().catch((e) => "leaked: " + e.message));
console.log(await right());`, `leaked: offline
cached`]]],
      ["|| nuốt mất số 0", "|| swallows zero",
        "`||` coi 0 và chuỗi rỗng là không có giá trị. `??` chỉ thay khi là `null` hoặc `undefined`. Cũng để ý `sort()` không có hàm so sánh, vì nó sắp số theo thứ tự chữ.",
        "`||` treats 0 and the empty string as missing. `??` replaces only `null` and `undefined`. Watch for `sort()` with no comparator too, since it orders numbers as text.",
        [[`const settings = { volume: 0 };
console.log(settings.volume || 50, settings.volume ?? 50);

console.log([10, 9, 1].sort());
console.log([10, 9, 1].sort((a, b) => a - b));`, `50 0
[ 1, 10, 9 ]
[ 1, 9, 10 ]`]]],
      ["innerHTML với dữ liệu", "innerHTML with data",
        "Tìm mọi `innerHTML` và hỏi dữ liệu trong đó từ đâu ra. Tên người dùng chứa thẻ `img` như dưới đây là đủ để chạy mã. Chỉ có chữ thì dùng `textContent`.",
        "Find every `innerHTML` and ask where its data comes from. A user name containing an `img` tag like this one is enough to run code. For plain text use `textContent`.",
        [[`const name = \`<img src=x onerror="alert(document.cookie)">\`;
card.innerHTML = \`<b>\${name}</b>\`;      // runs the attacker's code

const b = document.createElement("b");
b.textContent = name;                   // shows the text as it is
card.replaceChildren(b);`, ""]]],
      ["Bấm hai lần", "Double clicks",
        "Form gửi mà không khóa nút thì bấm nhanh hai lần tạo hai đơn. Để ý cả nhánh lỗi: nút có bật lại không, người dùng có thấy thông báo không?",
        "A form that doesn't lock its button creates two orders on a fast double click. Check the failure path too: does the button come back, and does the user see a message?",
        [[`form.addEventListener("submit", async (e) => {
  e.preventDefault();
  button.disabled = true;
  try {
    const res = await fetch("/orders", { method: "POST", body: new FormData(form) });
    if (!res.ok) throw new Error(\`HTTP \${res.status}\`);
    location.href = "/thanks";
  } catch {
    message.textContent = "Could not send. Please try again.";
    button.disabled = false;
  }
});`, ""]]],
      ["map với parseInt","map with parseInt","`map` truyền vào ba thứ: phần tử, vị trí, cả mảng. `parseInt` nhận tham số thứ hai là hệ cơ số, nên vị trí bị hiểu thành cơ số. Dùng `Number`, hoặc viết rõ tham số.","`map` passes three things: the item, its index and the whole array. `parseInt` takes a second argument, the number base, so the index is read as a base. Use `Number`, or write the argument out.",[["console.log([\"10\", \"10\", \"10\"].map(parseInt));\nconsole.log([\"10\", \"10\", \"10\"].map(Number));\nconsole.log([\"10px\", \"7px\"].map((s) => parseInt(s, 10)));","[ 10, NaN, 2 ]\n[ 10, 10, 10 ]\n[ 10, 7 ]"]]],
      ["Kết quả cũ đè kết quả mới","Old results replacing new ones","Gõ \"to\" rồi \"tokyo\": nếu yêu cầu đầu về sau, màn hình sẽ hiện kết quả của \"to\". Lỗi này hiếm khi thấy trên máy mình vì mạng nhanh. Hãy nhớ yêu cầu mới nhất và bỏ những cái cũ, hoặc hủy chúng bằng `AbortController`.","Type \"to\", then \"tokyo\": if the first request returns last, the screen shows results for \"to\". You rarely see it on your own fast network. Remember the newest request and ignore older ones, or cancel them with `AbortController`.",[["const api = (text, ms) => new Promise((r) => setTimeout(r, ms, `results for ${text}`));\n\nlet shown = \"\";\nlet latest = 0;\nasync function search(text, ms) {\n  const mine = ++latest;\n  const result = await api(text, ms);\n  if (mine !== latest) return console.log(\"ignored:\", result);\n  shown = result;\n}\n\nawait Promise.all([search(\"to\", 30), search(\"tokyo\", 5)]);\nconsole.log(\"shown:\", shown);","ignored: results for to\nshown: results for tokyo"]]]
    ]]
];
