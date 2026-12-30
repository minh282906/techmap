LESSONS["typescript"] = [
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
bad id`]]],
      ["Hàm nhiều chữ ký","Overloaded functions","Khi kiểu trả về phụ thuộc vào kiểu đưa vào, hãy viết nhiều chữ ký phía trên một phần thân. Người gọi chỉ thấy các chữ ký, không thấy phần thân. Nếu generic hay union diễn tả được thì nên dùng chúng, vì ngắn hơn.","When the return type depends on the input type, write several signatures above one body. Callers see only the signatures, not the body. If a generic or a union can express it, prefer those, since they are shorter.",[["function parse(value: string): number;\nfunction parse(value: string[]): number[];\nfunction parse(value: string | string[]): number | number[] {\n  return Array.isArray(value) ? value.map(Number) : Number(value);\n}\n\nconst one = parse(\"42\");              // number\nconst many = parse([\"1\", \"2\"]);       // number[]\nconsole.log(one.toFixed(1), many.length);","42.0 2"]]]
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

console.log(palette.sky.toUpperCase(), palette.lime[0]);`, `#54AED2 176`]]],
      ["Kiểu ghép từ chuỗi","Template literal types","Ghép chuỗi ngay trong kiểu: tên sự kiện, đường dẫn, mã màu sai chính tả là editor báo đỏ. Kết hợp với mapped type thì sinh được cả bộ tên hàm từ tên trường.","Build strings inside types, so a misspelled event name, path or colour code is flagged in the editor. Combined with mapped types, it creates a whole set of function names from field names.",[["type Side = \"top\" | \"bottom\";\ntype Margin = `margin-${Side}`;\nconst m: Margin = \"margin-top\";       // \"margin-left\" would not compile\n\ntype Listeners<T> = {\n  [K in keyof T & string as `on${Capitalize<K>}Change`]: (value: T[K]) => void;\n};\ntype User = { name: string; age: number };\n\nconst listeners: Listeners<User> = {\n  onNameChange: (value) => console.log(value.toUpperCase()),\n  onAgeChange: (value) => console.log(value + 1),\n};\nlisteners.onNameChange(\"an\");\nlisteners.onAgeChange(20);\nconsole.log(m);","AN\n21\nmargin-top"]]],
      ["infer: lấy kiểu ra từ kiểu khác","infer: pulling a type out of another","`infer` đặt tên cho một phần của kiểu đang khớp rồi dùng lại phần đó. `ReturnType` và `Awaited` có sẵn được viết theo cách này. Lấy kiểu từ code có sẵn thì khi code đổi, kiểu tự đổi theo.","`infer` names a part of the type being matched so you can use it. The built-in `ReturnType` and `Awaited` are written this way. Types taken from existing code follow when that code changes.",[["type ItemOf<T> = T extends (infer Item)[] ? Item : never;\n\nconst trips = [{ city: \"Kyoto\", days: 3 }];\ntype Trip = ItemOf<typeof trips>;     // { city: string; days: number }\n\nasync function loadUser() {\n  return { id: 1, name: \"An\" };\n}\ntype User = Awaited<ReturnType<typeof loadUser>>;\n\nconst t: Trip = { city: \"Nara\", days: 1 };\nconst u: User = { id: 2, name: \"Binh\" };\nconsole.log(t.city, u.name);","Nara Binh"]]],
      ["Kiểu gắn nhãn","Branded types","Mã người dùng và mã đơn hàng đều là `string` nên truyền nhầm vẫn chạy. Gắn thêm một nhãn chỉ tồn tại trong kiểu thì compiler phân biệt được, còn lúc chạy vẫn là chuỗi thường, không tốn gì.","A user id and an order id are both `string`, so mixing them up still runs. Add a label that exists only in the type and the compiler tells them apart, while at run time they stay plain strings at no cost.",[["type Brand<T, Name extends string> = T & { readonly __brand: Name };\ntype UserId = Brand<string, \"UserId\">;\ntype OrderId = Brand<string, \"OrderId\">;\n\nconst userId = (text: string): UserId => {\n  if (!text.startsWith(\"u_\")) throw new Error(`not a user id: ${text}`);\n  return text as UserId;\n};\n\nfunction greet(id: UserId) {\n  return `hello ${id}`;\n}\n\nconsole.log(greet(userId(\"u_42\")));\nconst order = \"o_7\" as OrderId;\n// @ts-expect-error an OrderId is not a UserId\ngreet(order);","hello u_42"]]]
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
    ]],
    ["Đọc code AI viết", "Reading AI-written code", [
      ["as any che lỗi","as any hides mistakes","Gặp lỗi kiểu, cách lười nhất là thêm `as any`: hết báo đỏ nhưng lỗi chuyển sang lúc chạy. Dữ liệu từ ngoài vào nên để `unknown` rồi kiểm tra, khi đó compiler bắt bạn xử lý trường hợp sai.","Faced with a type error, the lazy fix is `as any`: the red line goes away but the failure moves to run time. Treat outside data as `unknown` and check it, so the compiler makes you handle bad cases.",[["const text = '{\"nmae\": \"An\"}';        // a typo in the data\n\nconst bad = JSON.parse(text) as any;\ntry {\n  console.log(bad.name.toUpperCase());\n} catch (e) {\n  console.log(\"crash:\", (e as Error).name);\n}\n\nfunction hasName(x: unknown): x is { name: string } {\n  return typeof x === \"object\" && x !== null && \"name\" in x && typeof x.name === \"string\";\n}\nconst data: unknown = JSON.parse(text);\nconsole.log(hasName(data) ? data.name.toUpperCase() : \"bad data\");","crash: TypeError\nbad data"]]],
      ["Phần tử có thể không tồn tại","Items that may not exist","Mặc định TypeScript tin rằng `a[5]` luôn có giá trị, dù mảng chỉ có hai phần tử. Bật `noUncheckedIndexedAccess` trong `tsconfig.json` thì kiểu thành `T | undefined`. Dấu `!` chỉ làm compiler im lặng, không kiểm tra gì.","By default TypeScript believes `a[5]` always has a value, even in a two-item array. Turn on `noUncheckedIndexedAccess` in `tsconfig.json` and the type becomes `T | undefined`. The `!` mark only silences the compiler; it checks nothing.",[["const names: string[] = [\"An\", \"Binh\"];\n\nconst third = names[2];               // the type says string\nconsole.log(third);\n\nconst safe: string | undefined = names.at(2);\nconsole.log(safe?.toUpperCase() ?? \"nobody\");","undefined\nnobody"]]]
    ]]
];
