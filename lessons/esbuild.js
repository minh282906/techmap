LESSONS["esbuild"] = [
    ["Dùng esbuild", "Using esbuild", [
      ["Gộp file đầu tiên", "Your first bundle",
        "`--bundle` kéo mọi thứ được import vào một file. Thêm `--minify` khi đưa lên production.",
        "`--bundle` pulls everything you import into one file. Add `--minify` for production.",
        [[`npm install --save-exact --save-dev esbuild

npx esbuild src/app.tsx --bundle --outfile=dist/app.js
npx esbuild src/app.tsx --bundle --minify --sourcemap --outfile=dist/app.js`, "", "sh"]]],
      ["Đóng gói code Node.js", "Packaging Node.js code",
        "`--platform=node` để nguyên các module có sẵn của Node.js. `--packages=external` không gộp thư viện trong node_modules.",
        "`--platform=node` leaves built-in Node.js modules alone. `--packages=external` keeps libraries from node_modules out of the bundle.",
        [[`npx esbuild src/server.ts --bundle --platform=node --packages=external --outfile=dist/server.js
node dist/server.js`, "", "sh"]]],
      ["Tự build lại khi sửa file", "Rebuilding as you edit",
        "Gọi từ JavaScript khi lệnh bắt đầu dài. `serve` chỉ để dùng lúc dev.",
        "Call it from JavaScript once the command gets long. `serve` is for development only.",
        [[`import * as esbuild from "esbuild";

const ctx = await esbuild.context({
  entryPoints: ["src/app.tsx"],
  bundle: true,
  outdir: "www/js"
});

await ctx.watch();
const { port } = await ctx.serve({ servedir: "www" });
console.log(\`http://localhost:\${port}\`);`, "", "js"]]]
    ]]
];
