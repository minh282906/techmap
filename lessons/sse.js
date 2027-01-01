LESSONS["sse"] = [
    ["Dùng Server-Sent Events", "Using Server-Sent Events", [
      ["Server bằng Node.js", "A server in Node.js",
        "Không cần thư viện. Để ý dòng trống ở cuối mỗi tin, thiếu nó thì trình duyệt không nhận.",
        "No library needed. Mind the blank line after each message; without it the browser receives nothing.",
        [[`import { createServer } from 'node:http';

createServer((req, res) => {
  res.writeHead(200, {
    'Content-Type': 'text/event-stream',
    'Cache-Control': 'no-cache',
  });
  let id = 0;
  const timer = setInterval(() => {
    id++;
    res.write(\`id: \${id}\\ndata: \${JSON.stringify({ tick: id })}\\n\\n\`);
  }, 1000);
  req.on('close', () => clearInterval(timer));
}).listen(3000);`, "", "js"]]],
      ["Nhận ở trình duyệt", "Receiving in the browser",
        "`EventSource` có sẵn trong mọi trình duyệt và tự nối lại khi rớt mạng.",
        "`EventSource` is built into every browser and reconnects by itself.",
        [[`const events = new EventSource('/events');
events.onmessage = (e) => {
  const { tick } = JSON.parse(e.data);
  document.title = \`Tick \${tick}\`;
};
// stop listening
// events.close();`, "", "js"]]],
      ["Tin gửi đi trông thế nào", "What travels over the wire",
        "Chỉ là chữ, nên xem thẳng bằng curl được. Dòng bắt đầu bằng dấu hai chấm là chú thích.",
        "It is only text, so curl can show it. A line starting with a colon is a comment.",
        [[`curl -N http://localhost:3000`, "", "sh"],
        [`id: 1
data: {"tick":1}

: keep-alive

event: done
data: bye
`, "", "text"]]],
      ["Sau Nginx", "Behind Nginx",
        "Nginx mặc định gom dữ liệu trả về rồi mới gửi. Tắt đi cho đường dẫn này.",
        "Nginx collects the response before sending it. Turn that off for this path.",
        [[`location /events {
  proxy_pass http://localhost:3000;
  proxy_http_version 1.1;
  proxy_buffering off;
  proxy_read_timeout 1h;
}`, "", "text"]]]
    ]]
];
