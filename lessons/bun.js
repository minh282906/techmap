LESSONS["bun"] = [
    ["Dùng Bun", "Using Bun", [
      ["Server và file", "Servers and files",
        "`Bun.serve` có sẵn router, `Bun.file` đọc file theo kiểu lười. Phần lớn API của Node.js cũng dùng được.",
        "`Bun.serve` includes routing and `Bun.file` reads files lazily. Most Node.js APIs work too.",
        [[`Bun.serve({
  port: 3000,
  routes: {
    "/": () => new Response(Bun.file("index.html")),
    "/api/users/:id": (req) => Response.json({ id: req.params.id })
  },
  fetch: () => new Response("Not found", { status: 404 })
});`, ""]]],
      ["SQLite và shell", "SQLite and shell",
        "Bun có sẵn SQLite và cú pháp chạy lệnh shell, giá trị chèn vào được escape tự động.",
        "Bun includes SQLite and a shell syntax that escapes interpolated values.",
        [[`import { Database } from "bun:sqlite";
import { $ } from "bun";

const db = new Database("app.db");
db.run("CREATE TABLE IF NOT EXISTS notes (id INTEGER PRIMARY KEY, body TEXT)");
db.query("INSERT INTO notes (body) VALUES (?)").run("hello");
console.log(db.query("SELECT * FROM notes").all());
const branch = await $\`git branch --show-current\`.text();`, ""]]],
      ["Cài gói, test, build", "Install, test, build",
        "Có thể chỉ dùng từng phần, ví dụ `bun install` cho dự án vẫn chạy bằng Node.js.",
        "You can adopt parts of it, such as `bun install` in a project that still runs on Node.js.",
        [[`bun install
bun test --watch
bun build ./src/index.ts --outdir dist --minify
bun build ./cli.ts --compile --outfile mycli`, "", "sh"]]]
    ]]
];
