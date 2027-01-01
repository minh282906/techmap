LESSONS["auth0"] = [
    ["Dùng Auth0", "Using Auth0", [
      ["Khai báo app", "Registering the app",
        "Tạo Application trong trang quản lý rồi điền đúng các địa chỉ này. Khóa bí mật để ở biến môi trường.",
        "Create an Application in the dashboard and enter these exact addresses. Keep the secret in environment variables.",
        [[`Allowed Callback URLs   http://localhost:3000/callback
Allowed Logout URLs     http://localhost:3000

# .env (never commit)
AUTH0_DOMAIN=your-tenant.eu.auth0.com
AUTH0_CLIENT_ID=...
AUTH0_CLIENT_SECRET=...`, "", "text"]]],
      ["Đăng nhập trong Express", "Login in Express",
        "Thư viện tự tạo `/login`, `/logout`, `/callback`.",
        "The library adds `/login`, `/logout` and `/callback` itself.",
        [[`import express from "express";
import { auth, requiresAuth } from "express-openid-connect";

const app = express();
app.use(auth({
  authRequired: false,
  auth0Logout: true,
  baseURL: "http://localhost:3000",
  issuerBaseURL: \`https://\${process.env.AUTH0_DOMAIN}\`,
  clientID: process.env.AUTH0_CLIENT_ID,
  secret: process.env.SESSION_SECRET,
}));

app.get("/me", requiresAuth(), (req, res) => res.json(req.oidc.user));
app.listen(3000);`, "", "js"]]],
      ["Bảo vệ API", "Protecting an API",
        "Kiểm tra token và quyền `read:orders` trước khi chạy code.",
        "Checks the token and the `read:orders` permission before your code runs.",
        [[`import { auth, requiredScopes } from "express-oauth2-jwt-bearer";

const checkJwt = auth({
  audience: "https://api.shop.example",
  issuerBaseURL: \`https://\${process.env.AUTH0_DOMAIN}/\`,
});

app.get("/orders", checkJwt, requiredScopes("read:orders"), (req, res) => {
  res.json({ user: req.auth.payload.sub, orders: [] });
});`, "", "js"]]]
    ]]
];
