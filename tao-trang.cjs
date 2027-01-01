// Tạo bản chữ của web cho công cụ không chạy JavaScript (chatbot AI, máy tìm kiếm):
// vi/<mã ga>.html, bản tiếng Anh en/<mã ga>.html, danh sách ga trong index.html, en/index.html và sitemap.xml. Sửa nội dung xong thì chạy lại: node tao-trang.cjs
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
this.use = (l) => { lang = l; ui = UI[l]; lines = build(l); return { lines, ui }; };
this.out = { say, PLAIN, LESSONS, readerView, closedView, chapterView };`, ctx);
const { say, PLAIN, LESSONS, readerView, closedView, chapterView } = ctx.out;
let lang, lines, ui, dir;
const use = (l) => { lang = l; dir = l === "en" ? "en" : "vi"; ({ lines, ui } = ctx.use(l)); };
// Link về web chính: bản tiếng Anh mở web bằng tiếng Anh.
const main = () => lang === "en" ? "../?lang=en" : "../";

const attr = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
// Link dạng #... của web thành link giữa các trang chữ; nút bấm cần JavaScript thì bỏ.
const fix = (html) => html
  .replace(/<button\b[^>]*>.*?<\/button>/gs, "")
  .replace(/href="#doc-[^"~]+~(\d+)"/g, 'href="#chuong-$1"')
  .replace(/href="#"/g, `href="${lang === "en" ? "./" : "../"}"`)
  .replace(/href="#(khau-[^"]+)"/g, `href="${main()}#$1"`)
  .replace(/href="#(?!chuong-)(?:doc-)?([^"]+)"/g, 'href="$1.html"')
  .replace(/src="icons\//g, 'src="../icons/')
  .replace(/^\s+$/gm, "").replace(/\n{2,}/g, "\n");

// Tham số thứ ba là địa chỉ của trang đó: [bản tiếng Việt, bản tiếng Anh].
const page = (title, intro, [vi, en], color, body) => `<!DOCTYPE html>
<html lang="${lang}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${attr(title)}</title>
  <meta name="description" content="${attr(intro)}">
  <link rel="canonical" href="${SITE}${say(vi, en)}">
  <link rel="alternate" hreflang="vi" href="${SITE}${vi}">
  <link rel="alternate" hreflang="en" href="${SITE}${en}">
  <meta property="og:type" content="article">
  <meta property="og:site_name" content="${ui.title}">
  <meta property="og:title" content="${attr(title)}">
  <meta property="og:description" content="${attr(intro)}">
  <meta property="og:url" content="${SITE}${say(vi, en)}">
  <meta property="og:image" content="${SITE}social-preview.png?v=11">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="theme-color" content="#0a0a0b">
  <link rel="icon" href="../favicon.svg?v=2" type="image/svg+xml">
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=M+PLUS+1p:wght@400;500;700;800&family=JetBrains+Mono:wght@400;500;700&display=swap">
  <link rel="stylesheet" href="../style.css">
</head>
<body class="reading">
<article id="reader" class="plain-page" style="--c:${color}">
${body}
</article>
</body>
</html>
`;
const station = (s, t, intro, body) => page(`${t.name} | ${ui.title}`, intro, [`vi/${t.id}.html`, `en/${t.id}.html`], s.color, body);
const open = (t) => `<p class="open-app"><a href="${main()}#${t.shut ? "" : "doc-"}${t.id}">${say("Mở ga này trên bản đồ công nghệ", "Open this station on the tech map")}</a> <a href="../${say("en", "vi")}/${t.id}.html" lang="${say("en", "vi")}" hreflang="${say("en", "vi")}">${say("English", "Tiếng Việt")}</a></p>`;

function stations() {
  const made = new Map();
  for (const s of lines) {
    s.techs.forEach((t, i) => {
      vm.runInContext(read(`lessons/${t.id}.js`), ctx);
      const view = readerView(s, t, 0).replace(/<nav class="rail".*?<\/nav>/s, ""), cut = view.lastIndexOf("</div>");
      const chapters = LESSONS[t.id].map((c, n) => `<h2 class="name" id="chuong-${n + 1}">${ui.chapter} ${n + 1}: ${say(c[0], c[1])}</h2>
  ${chapterView(t, n + 1).replace(/^.*?(?=<section class="lesson")/s, "").replace(/<nav class="turn">.*$/s, "")}`).join("");
      const turn = [[s.techs[i - 1], ui.prev], [s.techs[i + 1], ui.next]].map(([o, label]) => o ? `<a href="${o.id}.html">${label}<b>${o.name}</b></a>` : "").join("");
      made.set(t.id, station(s, t, say(...PLAIN[t.id]), fix(view.slice(0, cut).replace(/(<p class="lead">.*?<\/p>)/s, `$1\n${open(t)}`) + chapters + `<nav class="turn">${turn}</nav></div>`)));
    });
    for (const t of s.closed) {
      const rest = closedView(s, t).replace(/^.*?(?=<p class="plain">)/s, "");
      made.set(t.id, station(s, t, `${t.kind}. ${t.what}`, fix(`<div class="crumbs"><nav><a href="#">${ui.back}</a><a href="#khau-${s.id}">${s.short}</a><span>${t.name}</span></nav></div>
  <div class="text"><div class="name"><h1>${t.name}</h1></div><p class="lead">${t.kind}. ${ui.shut}, ${t.from} ${say("đến", "to")} ${t.to}.</p>
  ${open(t)}${rest}</div>`)));
    }
  }
  fs.mkdirSync(dir, { recursive: true });
  for (const f of fs.readdirSync(dir)) if (!made.has(path.parse(f).name)) fs.unlinkSync(`${dir}/${f}`);
  for (const [id, html] of made) fs.writeFileSync(`${dir}/${id}.html`, html);
  return [...made.keys()];
}

// Danh sách mọi ga, mỗi ga một câu. to: đường dẫn tới thư mục của các ga.
const count = () => lines.reduce((n, s) => n + s.techs.length, 0);
const intro = () => say(`Tra cứu ${count()} công nghệ làm phần mềm trên ${lines.length} tuyến. Mỗi tên dưới đây dẫn tới trang chữ của ga đó, có ưu nhược điểm, so sánh và bài học.`,
  `Look up ${count()} software technologies on ${lines.length} lines. Each name below leads to a text page for that station, with strengths, weaknesses, comparisons and lessons.`);
const list = (to) => lines.map((s) => `<h2>${s.name}</h2><p>${s.what}</p>
${s.groups.map(([title, techs]) => `<h3>${title}</h3><ul>
${techs.map((t) => `<li><a href="${to}${t.id}.html">${t.name}</a>: ${say(...PLAIN[t.id])}</li>`).join("\n")}
</ul>`).join("\n")}${s.closed.length ? `<h3>${ui.shut}</h3><ul>
${s.closed.map((t) => `<li><a href="${to}${t.id}.html">${t.name}</a>: ${t.kind}, ${t.from} ${say("đến", "to")} ${t.to}</li>`).join("\n")}
</ul>` : ""}`).join("\n");

use("vi");
const ids = stations();
// Trang chủ: app.js vẽ đè lên danh sách này ngay khi chạy, style.css giấu nó khi trình duyệt có JavaScript.
const block = `<div class="no-js"><p>${intro()} <a href="en/" hreflang="en" lang="en">English</a></p>
${list("vi/")}
</div>`;
const home = read("index.html"), filled = home.replace(/<div id="lines">.*?<\/div>(?=\s*<\/main>)/s, () => `<div id="lines">${block}</div>`);
if (!filled.includes(block)) throw new Error("index.html đã đổi, không tìm thấy #lines");
fs.writeFileSync("index.html", filled);

use("en");
stations();
fs.writeFileSync("en/index.html", page(ui.title, intro(), ["", "en/"], "#ff9500", `<div class="text"><div class="name"><h1>${ui.title}</h1></div>
<p class="lead">${intro()}</p>
<p class="open-app"><a href="${main()}">Open the interactive map</a> <a href="../" lang="vi" hreflang="vi">Tiếng Việt</a></p>
<div class="list">${list("")}</div></div>`));

fs.writeFileSync("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${["", "en/", "ban-do.html", ...["vi", "en"].flatMap((d) => ids.map((id) => `${d}/${id}.html`))].map((u) => `<url><loc>${SITE}${u}</loc></url>`).join("\n")}
</urlset>
`);
console.log(`${ids.length} trang mỗi thứ tiếng, ${count()} ga`);
