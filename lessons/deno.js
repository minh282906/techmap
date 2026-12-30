LESSONS["deno"] = [
    ["Dùng Deno", "Using Deno", [
      ["Quyền", "Permissions",
        "Mặc định script không đọc được file, mạng hay biến môi trường. Cấp quyền hẹp bằng cờ, thiếu quyền thì Deno hỏi hoặc báo lỗi.",
        "By default a script can't touch files, the network or environment variables. Grant narrow permissions with flags; otherwise Deno prompts or fails.",
        [[`Deno.serve({ port: 8000 }, async (req) => {
  const url = new URL(req.url);
  if (url.pathname === "/note") return new Response(await Deno.readTextFile("note.txt"));
  return new Response("Not found", { status: 404 });
});`, ""],
        [`deno run --allow-net=:8000 --allow-read=note.txt server.ts`, "", "sh"]]],
      ["Dependency và task", "Dependencies and tasks",
        "Import từ JSR hoặc npm, khai trong `deno.json`. `deno add` ghi giúp phiên bản.",
        "Import from JSR or npm and declare them in `deno.json`. `deno add` records the version for you.",
        [[`{
  "tasks": { "dev": "deno run --watch --allow-net server.ts" },
  "imports": { "@std/assert": "jsr:@std/assert@1", "zod": "npm:zod@4" }
}`, ""]]],
      ["Công cụ có sẵn", "Built-in tools",
        "Format, lint, kiểm tra kiểu, test và đóng gói binary đều nằm trong một lệnh `deno`.",
        "Formatting, linting, type checking, testing and binary compilation all live in the `deno` command.",
        [[`deno fmt && deno lint && deno check server.ts
deno test --allow-read
deno compile --allow-net --output app server.ts`, "", "sh"]]]
    ]]
];
