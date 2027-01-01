LESSONS["railway"] = [
    ["Dùng Railway", "Using Railway", [
      ["Đưa lên bằng CLI", "Deploying from the CLI",
        "`railway up` gửi thư mục hiện tại lên.",
        "`railway up` sends the current folder.",
        [[`npm install -g @railway/cli
railway login
railway init
railway up
railway domain
railway logs`, "", "sh"]]],
      ["Nối với database", "Connecting a database",
        "Viết biến tham chiếu trong phần Variables của app.",
        "Write a reference variable in the app's Variables.",
        [[`DATABASE_URL=\${{Postgres.DATABASE_URL}}
REDIS_URL=\${{Redis.REDIS_URL}}`, "", "text"],
        [`# run locally with the same variables
railway run npm run dev`, "", "sh"]]],
      ["Cấu hình trong repo", "Configuration in the repo",
        "File `railway.json`, lưu cùng code.",
        "`railway.json` lives with your code.",
        [[`{
  "$schema": "https://railway.com/railway.schema.json",
  "deploy": {
    "startCommand": "npm start",
    "preDeployCommand": ["npm run migrate"],
    "healthcheckPath": "/healthz",
    "restartPolicyType": "ON_FAILURE"
  }
}`, "", "json"]]]
    ]]
];
