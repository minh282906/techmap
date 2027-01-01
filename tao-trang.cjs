// Tạo bản chữ của web cho công cụ không chạy JavaScript (chatbot AI, máy tìm kiếm):
// ga/<mã ga>.html, danh sách ga trong index.html và sitemap.xml. Sửa nội dung xong thì chạy lại: node tao-trang.cjs
const fs = require("fs"), vm = require("vm"), path = require("path");
process.chdir(__dirname);
const SITE = "https://minh282906.github.io/techmap/";
const read = (f) => fs.readFileSync(f, "utf8");

// Dùng lại đúng các hàm vẽ trang của app.js. Chỉ lấy phần trước khi nó chạm vào trang thật.
const app = read("app.js"), end = app.indexOf("\nconst small = matchMedia");
if (end < 0) throw new Error("app.js đã đổi, không tìm thấy chỗ cắt");
const ctx = { addEventListener() {}, document: { addEventListener() {} } };
ctx.window = ctx;
vm.createContext(ctx);
const files = [...read("index.html").matchAll(/<script src="([^"]+)"/g)].map((m) => m[1]).filter((f) => f !== "app.js");
vm.runInContext(files.map(read).join("\n") + "\n" + app.slice(0, end) + `
lines = build("vi");
this.out = { lines, ui, PLAIN, LESSONS, readerView, closedView, chapterView };`, ctx);
const { lines, ui, PLAIN, LESSONS, readerView, closedView, chapterView } = ctx.out;

const attr = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
// Link dạng #... của web thành link giữa các trang chữ; nút bấm cần JavaScript thì bỏ.
const fix = (html) => html
  .replace(/<button\b[^>]*>.*?<\/button>/gs, "")
  .replace(/href="#doc-[^"~]+~(\d+)"/g, 'href="#chuong-$1"')
  .replace(/href="#"/g, 'href="../"')
  .replace(/href="#(khau-[^"]+)"/g, 'href="../#$1"')
  .replace(/href="#(?!chuong-)(?:doc-)?([^"]+)"/g, 'href="$1.html"')
  .replace(/src="icons\//g, 'src="../icons/')
  .replace(/^\s+$/gm, "").replace(/\n{2,}/g, "\n");

const page = (s, t, intro, body) => `<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${attr(t.name)} | ${ui.title}</title>
  <meta name="description" content="${attr(intro)}">
  <link rel="canonical" href="${SITE}ga/${t.id}.html">
  <meta property="og:type" content="article">
  <meta property="og:site_name" content="${ui.title}">
  <meta property="og:title" content="${attr(t.name)}">
  <meta property="og:description" content="${attr(intro)}">
  <meta property="og:url" content="${SITE}ga/${t.id}.html">
  <meta property="og:image" content="${SITE}social-preview.png?v=11">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="theme-color" content="#0a0a0b">
  <link rel="icon" href="../favicon.svg?v=2" type="image/svg+xml">
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=M+PLUS+1p:wght@400;500;700;800&family=JetBrains+Mono:wght@400;500;700&display=swap">
  <link rel="stylesheet" href="../style.css">
</head>
<body class="reading">
<article id="reader" class="plain-page" style="--c:${s.color}">
${body}
</article>
</body>
</html>
`;
const open = (t) => `<p class="open-app"><a href="../#${t.shut ? "" : "doc-"}${t.id}">Mở ga này trên bản đồ công nghệ</a></p>`;

const made = new Map();
for (const s of lines) {
  s.techs.forEach((t, i) => {
    vm.runInContext(read(`lessons/${t.id}.js`), ctx);
    const view = readerView(s, t, 0).replace(/<nav class="rail".*?<\/nav>/s, ""), cut = view.lastIndexOf("</div>");
    const chapters = LESSONS[t.id].map((c, n) => `<h2 class="name" id="chuong-${n + 1}">${ui.chapter} ${n + 1}: ${c[0]}</h2>
${chapterView(t, n + 1).replace(/^.*?(?=<section class="lesson")/s, "").replace(/<nav class="turn">.*$/s, "")}`).join("");
    const turn = [[s.techs[i - 1], ui.prev], [s.techs[i + 1], ui.next]].map(([o, label]) => o ? `<a href="${o.id}.html">${label}<b>${o.name}</b></a>` : "").join("");
    made.set(t.id, page(s, t, PLAIN[t.id][0], fix(view.slice(0, cut).replace(/(<p class="lead">.*?<\/p>)/s, `$1\n${open(t)}`) + chapters + `<nav class="turn">${turn}</nav></div>`)));
  });
  for (const t of s.closed) {
    const rest = closedView(s, t).replace(/^.*?(?=<p class="plain">)/s, "");
    made.set(t.id, page(s, t, `${t.kind}. ${t.what}`, fix(`<div class="crumbs"><nav><a href="#">${ui.back}</a><a href="#khau-${s.id}">${s.short}</a><span>${t.name}</span></nav></div>
<div class="text"><div class="name"><h1>${t.name}</h1></div><p class="lead">${t.kind}. ${ui.shut}, ${t.from} đến ${t.to}.</p>
${open(t)}${rest}</div>`)));
  }
}
fs.mkdirSync("ga", { recursive: true });
for (const f of fs.readdirSync("ga")) if (!made.has(path.parse(f).name)) fs.unlinkSync("ga/" + f);
for (const [id, html] of made) fs.writeFileSync(`ga/${id}.html`, html);

// Danh sách ga trong trang chủ: app.js vẽ đè lên ngay khi chạy, style.css giấu nó khi trình duyệt có JavaScript.
const count = lines.reduce((n, s) => n + s.techs.length, 0);
const list = `<div class="no-js"><p>Tra cứu ${count} công nghệ làm phần mềm trên ${lines.length} tuyến. Mỗi tên dưới đây dẫn tới trang chữ của ga đó, có ưu nhược điểm, so sánh và bài học.</p>
${lines.map((s) => `<h2>${s.name}</h2><p>${s.what}</p>
${s.groups.map(([title, techs]) => `<h3>${title}</h3><ul>
${techs.map((t) => `<li><a href="ga/${t.id}.html">${t.name}</a>: ${PLAIN[t.id][0]}</li>`).join("\n")}
</ul>`).join("\n")}${s.closed.length ? `<h3>${ui.shut}</h3><ul>
${s.closed.map((t) => `<li><a href="ga/${t.id}.html">${t.name}</a>: ${t.kind}, ${t.from} đến ${t.to}</li>`).join("\n")}
</ul>` : ""}`).join("\n")}
</div>`;
const home = read("index.html"), filled = home.replace(/<div id="lines">.*?<\/div>(?=\s*<\/main>)/s, () => `<div id="lines">${list}</div>`);
if (!filled.includes(list)) throw new Error("index.html đã đổi, không tìm thấy #lines");
fs.writeFileSync("index.html", filled);

fs.writeFileSync("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${["", "ban-do.html", ...[...made.keys()].map((id) => `ga/${id}.html`)].map((u) => `<url><loc>${SITE}${u}</loc></url>`).join("\n")}
</urlset>
`);
console.log(`${made.size} trang, ${count} ga`);
