LESSONS["netlify"] = [
    ["Dùng Netlify", "Using Netlify", [
      ["Cấu hình và redirect", "Configuration and redirects",
        "Khai trong `netlify.toml`. App một trang cần rule cuối cùng trả về `index.html` với mã 200.",
        "Configure in `netlify.toml`. Single-page apps need a final rule returning `index.html` with status 200.",
        [[`[build]
  command = "npm run build"
  publish = "dist"

[[redirects]]
  from = "/api/*"
  to = "https://api.example.com/:splat"
  status = 200

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200`, ""]]],
      ["Function và form", "Functions and forms",
        "Form HTML thêm `data-netlify` là có chỗ nhận, không cần backend. Function đặt trong `netlify/functions`.",
        "Add `data-netlify` to an HTML form and submissions are collected with no backend. Functions go in `netlify/functions`.",
        [[`<form name="contact" method="POST" data-netlify="true">
  <input name="email" type="email" required>
  <button>Send</button>
</form>`, ""],
        [`// netlify/functions/hello.mjs
export default async (req) => Response.json({ method: req.method });
export const config = { path: "/api/hello" };`, ""]]],
      ["Deploy thử", "Draft deploys",
        "`netlify dev` chạy cả redirect và function trên máy. Deploy không có `--prod` chỉ tạo link xem trước.",
        "`netlify dev` runs redirects and functions locally. A deploy without `--prod` only creates a preview link.",
        [[`npx netlify dev
npx netlify deploy
npx netlify deploy --prod`, "", "sh"]]]
    ]]
];
