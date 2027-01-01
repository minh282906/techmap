LESSONS["hono"] = [
    ["Dùng Hono", "Using Hono", [
      ["API đầu tiên", "A first API",
        "`c` chứa request và cách trả lời. `export default app` đủ cho Workers, Bun, Deno.",
        "`c` holds the request and the ways to respond. `export default app` is enough for Workers, Bun and Deno.",
        [[`npm create hono@latest my-api`, "", "sh"],
        [`import { Hono } from "hono";

const app = new Hono();

app.get("/", (c) => c.text("Hello"));
app.get("/users/:id", (c) => c.json({ id: c.req.param("id") }));

export default app;`, "", "ts"]]],
      ["Middleware", "Middleware",
        "Đăng ký trước route. Chỉ áp dụng cho đường dẫn khớp.",
        "Register it before routes. It applies only to matching paths.",
        [[`import { Hono } from "hono";
import { bearerAuth } from "hono/bearer-auth";
import { cors } from "hono/cors";
import { logger } from "hono/logger";

type Bindings = { API_TOKEN: string };
const app = new Hono<{ Bindings: Bindings }>();

app.use(logger());
app.use("/api/*", cors({ origin: "https://example.com" }));
app.use("/api/admin/*", (c, next) => bearerAuth({ token: c.env.API_TOKEN })(c, next));`, "", "ts"]]],
      ["Gọi API có sẵn kiểu", "Calling the API with types",
        "Phía giao diện biết trước dữ liệu trả về, gõ sai đường dẫn là báo lỗi ngay.",
        "The front end knows what comes back, and a wrong path is an error at once.",
        [[`// server.ts
const routes = app.get("/products", (c) => c.json([{ id: 1, name: "Pen" }]));
export type AppType = typeof routes;

// client.ts
import { hc } from "hono/client";
import type { AppType } from "./server";

const api = hc<AppType>("https://api.example.com");
const products = await (await api.products.$get()).json();
console.log(products[0].name);`, "", "ts"]]]
    ]]
];
