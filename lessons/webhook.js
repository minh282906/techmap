LESSONS["webhook"] = [
    ["Dùng webhook", "Using webhooks", [
      ["Nhận và kiểm tra chữ ký", "Receiving and checking the signature",
        "Ví dụ với webhook của GitHub. So sánh bằng `timingSafeEqual`, không dùng dấu bằng thường.",
        "An example with GitHub webhooks. Compare with `timingSafeEqual`, never a plain equals sign.",
        [[`import { createServer } from 'node:http';
import { createHmac, timingSafeEqual } from 'node:crypto';

const secret = process.env.WEBHOOK_SECRET;

function valid(body, header = '') {
  const mine = 'sha256=' + createHmac('sha256', secret).update(body).digest('hex');
  const a = Buffer.from(mine), b = Buffer.from(header);
  return a.length === b.length && timingSafeEqual(a, b);
}

createServer(async (req, res) => {
  const chunks = [];
  for await (const c of req) chunks.push(c);
  const body = Buffer.concat(chunks);
  if (!valid(body, req.headers['x-hub-signature-256'])) {
    res.writeHead(401).end();
    return;
  }
  res.writeHead(202).end();            // answer first
  console.log(JSON.parse(body).action); // then do the work
}).listen(3000);`, "", "js"]]],
      ["Gửi thử trên máy", "Sending a test locally",
        "Tự ký một nội dung rồi gửi tới server ở trên. Sai khóa thì nhận mã 401.",
        "Sign some content yourself and send it to the server above. With the wrong secret you get 401.",
        [[`BODY='{"action":"opened"}'
SIG=$(printf %s "$BODY" | openssl dgst -sha256 -hmac "$WEBHOOK_SECRET" | sed 's/.* //')
curl -i http://localhost:3000 -H "X-Hub-Signature-256: sha256=$SIG" -d "$BODY"`, "", "bash"]]],
      ["Chỉ xử lý một lần", "Handling each event once",
        "Đặt khóa chính là mã sự kiện. Tin lặp lại thì lệnh chèn không thêm dòng nào, bỏ qua luôn.",
        "Make the event id the primary key. A repeated message inserts no row, so you skip it.",
        [[`CREATE TABLE webhook_events (
  id text PRIMARY KEY,
  received_at timestamptz DEFAULT now()
);

INSERT INTO webhook_events (id) VALUES ($1)
ON CONFLICT DO NOTHING;  -- 0 rows: already handled`, "", "sql"]]],
      ["Máy ở nhà chưa có địa chỉ công khai", "No public address at home yet",
        "Mở một đường hầm tạm khi đang viết code. Chạy thật thì dùng server của bạn.",
        "Open a temporary tunnel while developing. In production, use your own server.",
        [[`cloudflared tunnel --url http://localhost:3000`, "", "sh"]]]
    ]]
];
