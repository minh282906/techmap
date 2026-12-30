LESSONS["vercel"] = [
    ["Dùng Vercel", "Using Vercel", [
      ["Deploy", "Deploying",
        "Nối repo là mỗi nhánh có một bản xem trước, `main` lên production. Quay lại bản cũ là đổi con trỏ nên gần như tức thì.",
        "Connect a repo and every branch gets a preview while `main` goes to production. Rolling back only moves a pointer, so it's nearly instant.",
        [[`npm install -g vercel
vercel link
vercel env pull .env.local
vercel --prod
vercel rollback`, "", "sh"]]],
      ["Function và cấu hình", "Functions and configuration",
        "File trong `api/` là endpoint. Function không giữ state giữa các lần gọi, nên database cần connection pooling. Đặt region gần database.",
        "Files in `api/` are endpoints. Functions keep no state between calls, so databases need connection pooling. Place the region near the database.",
        [[`// api/hello.js
export function GET(request) {
  const name = new URL(request.url).searchParams.get("name") ?? "world";
  return Response.json({ hello: name });
}`, ""],
        [`{
  "regions": ["sin1"],
  "redirects": [{ "source": "/blog", "destination": "/posts", "permanent": true }],
  "crons": [{ "path": "/api/cleanup", "schedule": "0 3 * * *" }]
}`, ""]]],
      ["Chi phí", "Cost",
        "Gói Hobby chỉ cho dùng cá nhân, không thương mại. Đặt giới hạn chi tiêu trong Spend Management, nhất là khi dùng nhiều băng thông và tối ưu ảnh.",
        "The Hobby plan is for personal, non-commercial use. Set a limit in Spend Management, especially with heavy bandwidth or image optimisation.",
        []]
    ]]
];
