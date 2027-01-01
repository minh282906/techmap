LESSONS["render"] = [
    ["Dùng Render", "Using Render", [
      ["App sẵn sàng để đưa lên", "Making an app ready",
        "Hai điều hay sai nhất: cổng và địa chỉ nghe.",
        "The two most common mistakes: port and address.",
        [[`import express from "express";

const app = express();
app.get("/healthz", (req, res) => res.send("ok"));
app.get("/", (req, res) => res.send("Hello"));

app.listen(process.env.PORT || 3000, "0.0.0.0");`, "", "js"]]],
      ["Khai báo bằng file", "Describing it in a file",
        "`render.yaml` để ở gốc repo, tạo cả app lẫn database một lần.",
        "`render.yaml` in the repo root creates the app and database together.",
        [[`services:
  - type: web
    name: shop
    runtime: node
    plan: free
    buildCommand: npm ci && npm run build
    startCommand: npm start
    healthCheckPath: /healthz
    envVars:
      - key: DATABASE_URL
        fromDatabase:
          name: shop-db
          property: connectionString

databases:
  - name: shop-db
    plan: free`, "", "yaml"]]],
      ["Khi app không lên", "When it won't start",
        "Kiểm tra theo thứ tự này.",
        "Check in this order.",
        [[`1. Build log: did npm ci fail? Is the lock file committed?
2. Start command: does it work on your machine?
3. Port: does the app read PORT and use 0.0.0.0?
4. Environment: are all variables set?
5. Free plan: the first visit after sleeping is slow`, "", "text"]]]
    ]]
];
