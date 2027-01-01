LESSONS["fastify"] = [
    ["Dùng Fastify", "Using Fastify", [
      ["API đầu tiên", "A first API",
        "Trả về object là tự thành JSON. `logger: true` ghi log từng request.",
        "Return an object and it becomes JSON. `logger: true` logs each request.",
        [[`import Fastify from "fastify";

const app = Fastify({ logger: true });

app.get("/hello/:name", async (request) => {
  return { message: \`Hello \${request.params.name}\` };
});

await app.listen({ port: 3000, host: "0.0.0.0" });`, "", "js"]]],
      ["Kiểm tra dữ liệu bằng schema", "Checking data with a schema",
        "Dữ liệu sai bị trả lỗi 400 trước khi tới code của bạn.",
        "Bad data gets a 400 error before it reaches your code.",
        [[`app.post("/products", {
  schema: {
    body: {
      type: "object",
      required: ["name", "price"],
      properties: {
        name: { type: "string", minLength: 1 },
        price: { type: "number", minimum: 0 },
      },
      additionalProperties: false,
    },
  },
}, async (request, reply) => {
  reply.code(201);
  return request.body;
});`, "", "js"]]],
      ["Test không cần mở cổng", "Testing with no open port",
        "`inject` giả một request gửi vào app.",
        "`inject` sends a pretend request into the app.",
        [[`import assert from "node:assert/strict";
import test from "node:test";

test("rejects a product with no price", async () => {
  const res = await app.inject({ method: "POST", url: "/products", payload: { name: "Pen" } });
  assert.equal(res.statusCode, 400);
});`, "", "js"]]]
    ]]
];
