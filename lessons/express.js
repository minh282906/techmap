LESSONS["express"] = [
    ["Dùng Express", "Using Express", [
      ["Route và middleware", "Routes and middleware",
        "Request đi qua middleware theo đúng thứ tự khai báo. Middleware hoặc trả lời, hoặc gọi `next()`. Nhóm route bằng `Router`.",
        "Requests pass through middleware in declaration order. Each one either responds or calls `next()`. Group routes with a `Router`.",
        [[`import express from "express";
const app = express();
app.use(express.json({ limit: "100kb" }));

const users = express.Router();
users.get("/:id", async (req, res) => {
  const user = await db.findUser(req.params.id);
  if (!user) return res.status(404).json({ error: "Not found" });
  res.json(user);
});
app.use("/users", users);
app.listen(3000);`, ""]]],
      ["Xử lý lỗi", "Error handling",
        "Express 5 tự chuyển lỗi của handler async vào middleware lỗi. Middleware này có đủ bốn tham số và đặt sau cùng. Không trả stack trace cho client.",
        "Express 5 forwards errors from async handlers to the error middleware. That middleware takes four arguments and goes last. Never send stack traces to clients.",
        [[`app.use((err, req, res, next) => {
  console.error(err);
  res.status(err.status ?? 500).json({ error: err.expose ? err.message : "Internal error" });
});`, ""]]],
      ["Kiểm tra dữ liệu", "Validating input",
        "Express không kiểm tra body. Dùng Zod hoặc thư viện tương đương trước khi đụng tới database.",
        "Express doesn't validate bodies. Use Zod or similar before touching the database.",
        [[`const NewUser = z.object({ email: z.email(), age: z.number().int().min(13) });

app.post("/users", async (req, res) => {
  const parsed = NewUser.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ errors: parsed.error.issues });
  res.status(201).json(await db.createUser(parsed.data));
});`, ""]]]
    ]]
];
