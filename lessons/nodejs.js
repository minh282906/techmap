LESSONS["nodejs"] = [
    ["Dùng Node.js", "Using Node.js", [
      ["HTTP server và event loop", "HTTP servers and the event loop",
        "Một thread chạy JavaScript, còn I/O do libuv và hệ điều hành lo. Việc nặng CPU trong handler chặn mọi request khác, nên chuyển sang worker thread.",
        "One thread runs JavaScript while libuv and the OS handle I/O. Heavy CPU work in a handler blocks every other request, so move it to a worker thread.",
        [[`import { createServer } from "node:http";

createServer(async (req, res) => {
  if (req.method === "GET" && req.url === "/health") return res.end("ok");
  res.writeHead(404, { "Content-Type": "application/json" });
  res.end(JSON.stringify({ error: "Not found" }));
}).listen(3000);`, ""]]],
      ["File và stream", "Files and streams",
        "Stream xử lý file lớn từng phần nên không tốn RAM. `pipeline` lo cả backpressure và dọn dẹp khi lỗi.",
        "Streams process large files in pieces without filling memory. `pipeline` handles backpressure and cleanup on errors.",
        [[`import { createReadStream, createWriteStream } from "node:fs";
import { pipeline } from "node:stream/promises";
import { createGzip } from "node:zlib";

await pipeline(createReadStream("app.log"), createGzip(), createWriteStream("app.log.gz"));`, ""]]],
      ["Test, watch, env có sẵn", "Built-in test, watch and env",
        "Node có sẵn test runner, chế độ watch và nạp file `.env`, dự án nhỏ không cần thêm thư viện. Tắt server êm khi nhận SIGTERM để request đang chạy kịp xong.",
        "Node ships a test runner, watch mode and `.env` loading, so small projects need no extra packages. Shut down gracefully on SIGTERM so running requests can finish.",
        [[`import test from "node:test";
import assert from "node:assert/strict";

test("adds", () => assert.equal(1 + 2, 3));

process.on("SIGTERM", () => server.close(() => process.exit(0)));`, ""],
        [`node --test
node --watch --env-file=.env server.js`, "", "sh"]]]
    ]],
    ["Đọc code AI viết", "Reading AI-written code", [
      ["Đường dẫn do người dùng gửi", "Paths from users",
        "`join` giữ nguyên ý nghĩa của `..`, nên người dùng đi ra khỏi thư mục được. Tính đường dẫn tuyệt đối rồi kiểm tra nó còn nằm trong thư mục cho phép.",
        "`join` honours `..`, so a user can climb out of the folder. Resolve the absolute path and check it's still inside the allowed folder.",
        [[`import { posix as path } from "node:path";
const root = "/srv/files";
console.log(path.join(root, "../../etc/passwd"));

const safe = (name) => {
  const full = path.resolve(root, name);
  return full.startsWith(root + "/") ? full : null;
};
console.log(safe("a.txt"), safe("../../etc/passwd"));`, `/etc/passwd
/srv/files/a.txt null`]]],
      ["Hàm Sync chặn cả server", "Sync functions block the server",
        "Các hàm có đuôi `Sync` dừng mọi request khác. Ở ví dụ, timer hẹn 0 ms vẫn phải chờ vòng tính nặng chạy xong. Dùng `Sync` khi khởi động thì được, trong handler thì không.",
        "Functions ending in `Sync` stop every other request. Here a 0 ms timer still waits for the heavy work to finish. `Sync` is fine at startup, not inside a handler.",
        [[`import { pbkdf2Sync } from "node:crypto";
const start = Date.now();
setTimeout(() => console.log("timer was late:", Date.now() - start > 50), 0);

pbkdf2Sync("password", "salt", 600_000, 64, "sha512");
console.log("heavy work finished first");`, `heavy work finished first
timer was late: true`]]],
      ["Gói không tồn tại", "Packages that don't exist",
        "AI đôi khi bịa tên gói, và kẻ xấu đăng ký sẵn những tên đó. Trước khi cài, xem gói có thật không, ai giữ, bao nhiêu lượt tải, có script cài đặt không. Cũng hỏi: Node có sẵn tính năng này chưa?",
        "AI sometimes invents package names, and attackers register them. Before installing, check that the package is real, who maintains it, how many downloads it has and whether it runs install scripts. Also ask whether Node already has the feature.",
        [[`npm view left-pad name version time.modified maintainers scripts
npm install left-pad --ignore-scripts
npm ls --all | wc -l`, "", "sh"]]]
    ]]
];
