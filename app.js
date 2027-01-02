// Đường dẫn: #khau-<mã khâu> mở một tuyến, #<mã công nghệ> mở một ga, #doc-<mã công nghệ> mở trang đọc kỹ, #doc-<mã công nghệ>~<số> mở một chương bài học.
const UI = {
  vi: {
    title: "Bản đồ công nghệ", network: "Xem bản đồ toàn mạng",
    intro: "Mỗi khâu làm ra sản phẩm là một tuyến, mỗi công nghệ là một ga. Bấm vào ga để xem ga đó nổi tiếng vì gì. Gặp chữ gạch chân chấm thì bấm vào để xem nghĩa.",
    search: "Tìm ga muốn đến", empty: "Không có ga nào khớp. Thử từ khác ngắn hơn.", back: "Trang đầu", path: "Đường dẫn", up: "Lên đầu trang",
    famous: "Ga này nổi tiếng nhờ", pros: "Ưu điểm", cons: "Nhược điểm", use: "Nên dùng khi", avoid: "Không nên dùng khi", confuse: "Lưu ý",
    official: "Trang chính thức", line: "Tuyến", stations: "ga", like: "Hình dung như", need: "Khi nào cần đi", pick: "Chưa biết xuống đâu",
    shut: "Ga đã đóng", shutOn: "Đóng cửa", why: "Vì sao đóng", legacy: "Để lại gì", instead: "Nên xuống ga nào thay", source: "Nguồn",
    license: "License", terms: "Từ khóa kỹ thuật", read: "Đọc kỹ về", history: "Lịch sử", lessons: "Bài học", chapter: "Chương", overview: "Tổng quan", output: "Kết quả", failed: "Compiler báo lỗi", noLessons: "Chưa tải được bài học, có thể do mất mạng.", retry: "Thử lại", how: "Cách hoạt động", practice: "Lưu ý khi dùng thật", sample: "Ví dụ", copy: "Chép", copied: "Đã chép", copyFail: "Không chép được", family: "Chọn IDE theo ngôn ngữ", facts: "Thông số", kind: "Phân loại", when: "Khi nào dùng", together: "Ga liên quan", links: { makes: ["Dựng app bằng", "AI dựng app có dùng"], lang: ["Ngôn ngữ", "Dùng trong"], format: ["Định dạng file", "Dùng trong"], base: ["Dựa trên", (name) => `Các ga dựa trên ${name}`], cloud: ["Dịch vụ của", "Dịch vụ có ga riêng"], tool: ["Dành cho", "Công cụ, dịch vụ"], run: ["Chạy trên", "Ga chạy được ở đây"], inside: ["Nằm trong", "Có sẵn bên trong"], bundle: ["Đi kèm sẵn", "Có sẵn trong"], made: ["Viết bằng", (name) => `Các ga viết bằng ${name}`] }, maker: (name) => `Cùng hãng ${name}`, useFor: (name) => `Dùng ${name} để`, useOther: "Dùng ga kia để", sameFamily: "Cùng hệ, dùng song song được", newer: "Đời trước, đời sau", useWhen: (name) => `Dùng ${name} khi`, useOtherWhen: "Dùng ga kia khi", compare: "Phân vân với ga khác", pickWhen: (name) => `Chọn ${name} khi`, pickOther: "Chọn ga kia khi", bare: (name) => `${name} thuần`,
    other: "EN", switchTo: "Switch to English",
    best: "Mạnh nhất", cost: "Đổi lại", color: "Màu mượn từ tuyến", prev: "Ga trước", next: "Ga sau",
    plan: "Chưa biết bắt đầu từ đâu? Chọn thứ muốn làm hoặc nghề muốn học", routes: "Lộ trình từng ga", routesNote: "Chọn thứ muốn làm hoặc nghề muốn học, bản đồ chỉ ra cần xuống ga nào, theo thứ tự nào.", byGoal: "Theo thứ muốn làm", byJob: "Theo nghề", byLine: "Hoặc xem theo tuyến",
    where: "Bạn muốn đi đâu?", whereNote: "Không cần vội. Cứ đi từng ga một, tới ga nào chắc ga đó.",
    trips: ["Làm web", "Làm app điện thoại", "Làm app máy tính", "Làm game", "Làm sản phẩm có AI", "Đưa lên server và vận hành", "Bộ đồ nghề hằng ngày", "Giữ sản phẩm an toàn", "Làm thiết bị IoT", "Viết tài liệu, ghi chú"]
  },
  en: {
    title: "Tech map", network: "See the network map",
    intro: "Each step in making a product is a line, and each technology is a station. Pick a station to see what it's famous for. Words with a dotted underline explain themselves when you click them.",
    search: "Find your station", empty: "No station matches. Try a shorter word.", back: "Home", path: "Breadcrumb", up: "Back to top",
    famous: "This station is famous for", pros: "Strengths", cons: "Weaknesses", use: "Use it when", avoid: "Avoid it when", confuse: "Note",
    official: "Official site", line: "Line", stations: "stations", like: "Think of it as", need: "When to ride", pick: "Not sure where to get off",
    shut: "Closed stations", shutOn: "Closed", why: "Why it closed", legacy: "What it left behind", instead: "Get off here instead", source: "Source",
    license: "License", terms: "Technical keywords", read: "Read more about", history: "History", lessons: "Lessons", chapter: "Chapter", overview: "Overview", output: "Output", failed: "Compiler error", noLessons: "Couldn't load the lessons. You may be offline.", retry: "Try again", how: "How it works", practice: "In practice", sample: "Example", copy: "Copy", copied: "Copied", copyFail: "Couldn't copy", family: "Pick an IDE by language", facts: "Facts", kind: "Category", when: "When to use it", together: "Related stations", links: { makes: ["Builds apps with", "AI app builders that use it"], lang: ["Language", "Used in"], format: ["File format", "Used in"], base: ["Based on", (name) => `Stations based on ${name}`], cloud: ["A service of", "Services with their own station"], tool: ["Made for", "Tools and services"], run: ["Runs on", "Stations that run here"], inside: ["Part of", "Built into it"], bundle: ["Comes with", "Included in"], made: ["Written in", (name) => `Stations written in ${name}`] }, maker: (name) => `Also from ${name}`, useFor: (name) => `Use ${name} to`, useOther: "Use the other to", sameFamily: "Same family, works side by side", newer: "Older and newer", useWhen: (name) => `Use ${name} when`, useOtherWhen: "Use the other when", compare: "Or another station?", pickWhen: (name) => `Pick ${name} when`, pickOther: "Pick the other when", bare: (name) => `Plain ${name}`,
    other: "VN", switchTo: "Chuyển sang tiếng Việt",
    best: "Best at", cost: "In exchange", color: "Colour borrowed from", prev: "Previous station", next: "Next station",
    plan: "Not sure where to start? Pick what to make or a job to learn", routes: "Station by station", routesNote: "Pick what you want to make or the job you want to learn, and the map shows which stations to stop at, in order.", byGoal: "By what to make", byJob: "By job", byLine: "Or browse by line",
    where: "Where are you going?", whereNote: "No need to rush. Take it one station at a time, and get to know each stop before the next.",
    trips: ["Build a website", "Build a mobile app", "Build a desktop app", "Build a game", "Build an AI product", "Deploy and operate", "Everyday toolkit", "Keep a product secure", "Build an IoT device", "Write docs and notes"]
  }
};
const TRIPS = [
  ["thiet-ke", "giao-dien-web", "backend", "database", "ha-tang"],
  ["thiet-ke", "app", "backend", "database", "phat-hanh"],
  ["thiet-ke", "app", "kiem-thu", "phat-hanh"],
  ["thiet-ke", "ngon-ngu", "game", "phat-hanh"],
  ["ngon-ngu", "ai", "backend", "database", "ha-tang"],
  ["dong-goi", "ha-tang", "he-dieu-hanh", "cong-vao", "theo-doi"],
  ["terminal", "editor", "ai-code", "kiem-thu", "dong-goi"],
  ["backend", "kiem-thu", "bao-mat", "ha-tang", "theo-doi"],
  ["ngon-ngu", "nhung", "backend", "database", "theo-doi"],
  ["tai-lieu", "ngon-ngu", "ha-tang"]
];

const $ = (id) => document.getElementById(id);
const plain = (s) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d");
// Bỏ dấu chấm, khoảng trắng để gõ "nodejs", "node js" hay "node.js" đều ra một ga.
const tight = (s) => plain(s).replace(/[\s._-]/g, "");
const items = (list) => `<ul>${list.map((x) => `<li>${x}</li>`).join("")}</ul>`;

// Ghép nội dung theo ngôn ngữ; thiếu bản dịch thì dùng tiếng Việt.
function build(lang) {
  return STAGES.map((s) => {
    const e = lang === "en" && EN_STAGES[s.id];
    const [name, ask, analogy, what, need, pick, titles] = e || [s.name, s.ask, s.analogy, s.what, s.need, s.pick, s.groups.map((g) => g[0])];
    const [letter, color, jp, rail] = LINES[s.id];
    let n = 0;
    const groups = s.groups.map(([title, techs], i) => [titles[i] || title, techs.map((t) => {
      const x = lang === "en" && EN_TECHS[t.id];
      const own = x ? { what: x[0], pros: x[1], cons: x[2], use: x[3], avoid: x[4], confuse: x[5] } : {};
      const [kind = t.kind, license = "", words = ""] = TERMS[t.id] || [];
      return { ...t, ...own, name: t.name,
        kana: KANA[t.id] || "", kind: lang === "en" ? kind : t.kind, license: lang === "en" && LICENSE_EN[license] || license,
        // Từ khóa tiếng Việt vẫn tìm được ở bản tiếng Anh, chỉ không hiện ra.
        words: lang === "en" ? words.replace(/(hợp ngữ|trợ lý cá nhân), /g, "") : words, no: String(++n).padStart(2, "0"), find: plain([t.name, t.kind, kind, words, ...(FAMILY[t.id] || []).flat()].join(" ")) };
    })]);
    const closed = Object.entries(CLOSED).filter(([, c]) => c[0] === s.id).map(([id, [, name, kana, from, to, vi, en, next, url]]) => {
      const [kind, what, why, legacy] = lang === "en" ? en : vi;
      return { id, name, kana, from, to, kind, what, why, legacy, next, url, shut: true, find: plain([name, vi[0], en[0]].join(" ")) };
    });
    groups.forEach((g) => { g[2] = closed.filter((c) => g[1].some((t) => t.id === CLOSED_IN[c.id])); });
    return { closed, id: s.id, name, ask, analogy, what, need, pick, letter, color, jp, rail, groups,
      short: name.replace(/ \(.*/, ""), find: plain(s.name + " " + name), techs: groups.flatMap((g) => g[1]) };
  });
}

let lang = "vi", ui = UI.vi, lines = [], board = [];

const code = (s, t) => `<span class="code" aria-hidden="true">${s.letter}<b>${t.no}</b></span>`;
const shutCode = `<span class="code" lang="ja" aria-hidden="true">廃</span>`;
const logo = (t) => logoUrl(t.id) ? `<img class="logo" src="${logoUrl(t.id)}" alt="" height="64" decoding="sync" referrerpolicy="no-referrer">` : "";
const badge = (s) => `<span class="code big" aria-hidden="true">${s.letter}</span>`;

function drawMap() {
  document.querySelectorAll("[data-t]").forEach((e) => { e.textContent = ui[e.dataset.t]; });
  $("network").title = ui.network;
  $("network").setAttribute("aria-label", ui.network);
  $("search").placeholder = ui.search;
  $("search").setAttribute("aria-label", ui.search);
  $("lines").innerHTML = lines.map((s) => `
    <section class="line" style="--c:${s.color}">
      <svg class="track" aria-hidden="true"><path class="bed"/><path class="old"/><path class="on"/></svg>
      ${badge(s)}
      <div class="head"><h2><a href="#khau-${s.id}">${s.name}</a></h2><p>${s.ask}</p></div>
      ${s.groups.map(([title, techs, closed]) => `
        <div class="group">
          ${s.groups.length > 1 ? `<h3>${title}</h3>` : ""}
          <div class="stops" style="--n:${Math.max(5, ...s.groups.map((g) => g[1].length + g[2].length))}">${techs.map((t) => `<a class="stop" href="#${t.id}">${code(s, t)}<span data-name="${t.name}">${t.name}</span></a>`).join("")}${closed.map((t) => `<a class="stop shut" href="#${t.id}" title="${ui.shut}">${shutCode}<span data-name="${t.name}">${t.name}<small>${t.from}–${t.to.slice(-4)}</small></span></a>`).join("")}</div>
        </div>`).join("")}
    </section>`).join("");
  board = [...document.querySelectorAll("#lines .line")].map((el, i) => ({ el, s: lines[i], stops: [...el.querySelectorAll(".stop")], groups: [...el.querySelectorAll(".group")] }));
  board.forEach(({ el, s }) => explain(el, s.id));
  filter();
}

// Thuật ngữ: gạch chân chấm lần xuất hiện đầu tiên trong mỗi khối, bấm vào thì hiện nghĩa. Từ viết hoa hết (API, DI) phải khớp đúng chữ hoa.
// Một từ có thể có nhiều nghĩa, mỗi nghĩa cho một nhóm tuyến.
const MEANING = new Map();
for (const [keys, value] of Object.entries(GLOSSARY)) for (const k of keys.split("|")) { const word = k === k.toUpperCase() ? k : k.toLowerCase(); MEANING.set(word, [...(MEANING.get(word) || []), value]); }
const TERM = new RegExp(`(?<![\\p{L}\\p{N}_./@#$-])(${[...MEANING.keys()].sort((a, b) => b.length - a.length).map((k) => k.replace(/[+.]/g, "\\$&")).join("|")})(?![\\p{L}\\p{N}_/+#-]|\\.\\p{L})`, "giu");
const fits = ([, , only], id) => !only || (only[0] === "-" ? !only.slice(1).split(" ").includes(id) : only.split(" ").includes(id));
const meaning = (word, id) => (MEANING.get(word) || MEANING.get(word.toLowerCase()) || []).find((m) => fits(m, id) && say(m[0], m[1]));
// Từ nằm trong một tên riêng (Build trong Grok Build) thì bỏ qua. Chữ viết tắt đứng cuối tên như API trong Claude API vẫn đúng nghĩa nên vẫn chú thích.
const NAMED = new RegExp(`(?<![\\p{L}\\p{N}])(${[...NAMES, ...STAGES.flatMap((s) => s.groups.flatMap((g) => g[1].map((t) => t.name)))].filter((n) => /[ -]/.test(n)).sort((a, b) => b.length - a.length).map((n) => n.replace(/[+.()|*?]/g, "\\$&")).join("|")})(?![\\p{L}\\p{N}])`, "gu");
const inName = (names, m) => names.some((n) => {
  const end = n.index + n[0].length, stop = m.index + m[0].length;
  return n.index <= m.index && end >= stop && n[0].length > m[0].length && !(end === stop && /\p{Lu}\S*\p{Lu}/u.test(m[0]));
});
function explain(root, id) {
  const seen = new Set(), walk = document.createTreeWalker(root, NodeFilter.SHOW_TEXT), nodes = [];
  while (walk.nextNode()) if (!walk.currentNode.parentElement.closest("a, button, .term, code, pre, h1, h2, nav, .kana, .stops")) nodes.push(walk.currentNode);
  for (const node of nodes) {
    const parts = [], names = [...node.data.matchAll(NAMED)];
    let at = 0;
    for (const m of node.data.matchAll(TERM)) {
      const found = meaning(m[0], id);
      // Tên dịch vụ cloud: chỉ chú thích cả tên, không lấy riêng chữ "Engine" trong Compute Engine.
      if (!found || seen.has(found) || inName(names, m)) continue;
      if (node.parentElement.closest(".service") && m[0] !== node.data) continue;
      seen.add(found);
      // Dùng dfn chứ không dùng button: trình duyệt cho xuống dòng ngay sau button, làm dấu chấm, dấu phẩy rơi xuống dòng riêng.
      const b = document.createElement("dfn");
      b.role = "button"; b.tabIndex = 0; b.className = "term"; b.textContent = m[0]; b.meaning = found;
      parts.push(node.data.slice(at, m.index), b);
      at = m.index + m[0].length;
    }
    if (at) node.replaceWith(...parts, node.data.slice(at));
  }
}
let asked = null;
document.addEventListener("keydown", (e) => { if ((e.key === "Enter" || e.key === " ") && e.target.matches?.(".term")) { e.preventDefault(); e.target.click(); } });
const hideTip = () => { if ($("tip").matches(":popover-open")) $("tip").hidePopover(); };
document.addEventListener("click", (e) => {
  const b = e.target.closest?.(".term"), tip = $("tip");
  // Bấm lại đúng từ đang mở: popover đã tự đóng lúc nhấn chuột, nên chỉ cần không mở lại.
  if (!b || b === asked) { asked = null; return hideTip(); }
  const [vi, en] = b.meaning, r = b.getBoundingClientRect();
  tip.innerHTML = `<b>${escape(b.textContent)}</b>${escape(say(vi, en))}`;
  tip.showPopover();
  const w = tip.offsetWidth, h = tip.offsetHeight, wide = document.documentElement.clientWidth;
  tip.style.left = Math.max(12, Math.min(r.left, wide - w - 12)) + "px";
  tip.style.top = (r.bottom + 8 + h > innerHeight && r.top - h - 8 > 0 ? r.top - h - 8 : r.bottom + 8) + "px";
  asked = b;
});
document.addEventListener("pointerdown", (e) => { if (!$("tip").matches(":popover-open") || !e.target.closest?.(".term")) asked = null; }, true);
addEventListener("scroll", () => { hideTip(); asked = null; }, { passive: true, capture: true });

// Mỗi tuyến là một nét vẽ duy nhất đi qua tâm các vòng tròn, nên không có mối nối nào để lệch.
function drawTracks() {
  document.querySelectorAll(".line:not([hidden])").forEach((el) => {
    const box = el.getBoundingClientRect();
    const mid = (e) => { const r = e.getBoundingClientRect(); return [r.left - box.left + r.width / 2, r.top - box.top + r.height / 2]; };
    const [x, y] = mid(el.querySelector(".code.big")), curve = 26;
    // Ga đang chạy là nét liền màu tuyến, ga đã đóng nối tiếp ở cuối hàng bằng nét đứt màu xám.
    const rows = new Map();
    el.querySelectorAll(".stop:not([hidden])").forEach((a) => {
      const [cx, cy] = mid(a.querySelector(".code")), row = rows.get(Math.round(cy)) || { cy };
      row[a.classList.contains("shut") ? "old" : "on"] = cx;
      rows.set(Math.round(cy), row);
    });
    const turn = (start, cx, cy) => small.matches ? `M${x} ${start}V${cy}` : `M${x} ${start}V${cy - curve}Q${x} ${cy} ${x + curve} ${cy}H${cx}`;
    const on = [], old = [];
    let last = y;
    for (const r of rows.values()) {
      if (r.on !== undefined) { on.push(turn(y, r.on, r.cy)); last = small.matches ? r.cy : r.cy - curve; }
      if (r.old !== undefined) old.push(r.on !== undefined ? `M${r.on} ${r.cy}H${r.old}` : turn(last, r.old, r.cy));
    }
    for (const [path, d] of [[".on", on], [".old, .bed", old]]) el.querySelectorAll(path.replace(/\./g, ".track .")).forEach((p) => p.setAttribute("d", d.join("")));
  });
}

// Ẩn ga không khớp, đưa ga khớp tên lên đầu, đánh dấu tuyến cuối còn hiện để đường chấm dừng đúng chỗ, rồi vẽ lại đường tàu.
// Hạng 0 là trùng tên, 1 là tên bắt đầu bằng từ đang gõ, 2 là tên có chứa, 3 là chỉ khớp từ khóa. Cùng hạng thì giữ thứ tự tuyến.
function filter() {
  const q = plain($("search").value.trim()), t = tight(q);
  const FORMER = { cursor: "Cursor" }; // renamed apps, still found first by the old name
  const rank = (name) => { const n = tight(name); return !t || n === t ? 0 : n.startsWith(t) ? 1 : n.includes(t) ? 2 : 3; };
  const best = (els) => Math.min(4, ...els.filter((e) => !e.hidden).map((e) => e.rank));
  for (const { el, s, stops, groups } of board) {
    const whole = s.find.includes(q);
    s.groups.flatMap((g) => [...g[1], ...g[2]]).forEach((o, j) => { stops[j].rank = Math.min(rank(o.name), FORMER[o.id] ? rank(FORMER[o.id]) : 4); stops[j].hidden = !(whole || o.find.includes(q) || (t && stops[j].rank < 3)); });
    for (const g of groups) {
      const own = stops.filter((a) => g.contains(a));
      g.rank = best(own);
      g.hidden = g.rank > 3;
      // Ga đã đóng luôn ở cuối hàng vì đường ray xám nối tiếp ga cuối đang chạy.
      g.querySelector(".stops").append(...own.toSorted((a, b) => a.classList.contains("shut") - b.classList.contains("shut") || (a.rank > 0) - (b.rank > 0)));
    }
    el.hidden = groups.every((g) => g.hidden);
    el.rank = Math.min(rank(s.short), best(groups));
    el.append(...groups.toSorted((a, b) => a.rank - b.rank));
  }
  const sections = board.map((b) => b.el).sort((a, b) => a.rank - b.rank);
  $("lines").append(...sections);
  const last = sections.findLast((e) => !e.hidden);
  sections.forEach((e) => e.classList.toggle("last", e === last));
  $("empty").hidden = !!last;
  drawTracks();
}

const sign = (top, sides = "") => `<div class="sign"><div class="plate">${top}</div><div class="band"></div>${sides}</div>`;
// Thanh trên cùng: đường về trang đầu, về tuyến, về ga, kèm nút đổi ngôn ngữ.
const crumbs = (steps) => `<div class="crumbs"><nav aria-label="${ui.path}">${steps.map(([to, name]) => to ? `<a href="${to}">${name}</a>` : `<span aria-current="page">${name}</span>`).join("")}</nav>${langButton()}</div>`;
const langButton = () => `<button type="button" class="lang" title="${ui.switchTo}" aria-label="${ui.switchTo}">${ui.other}</button>`;
const row = (label, text) => `<div><dt>${label}</dt><dd>${text}</dd></div>`;

function stationView(s, t) {
  const i = s.techs.indexOf(t), pairs = linkRows(t, "") + versusTable(s, t, "", "together");
  const arrow = (d) => `<svg viewBox="0 0 10 16" aria-hidden="true"><path d="${d}"/></svg>`;
  const side = (o, label, before, after) => o ? `<a href="#${o.id}" aria-label="${label}: ${o.name}">${before}<span>${o.name}<small>${s.letter}-${o.no}</small></span>${after}</a>` : "<span></span>";
  return sign(`${code(s, t)}${logo(t)}<h2>${t.name}</h2><p class="kana" lang="ja">${t.kana}</p><p>${t.kind}</p>`,
    `<nav class="sides">${side(s.techs[i - 1], ui.prev, arrow("M8 2 2 8l6 6"), "")}${side(s.techs[i + 1], ui.next, "", arrow("m2 2 6 6-6 6"))}</nav>`) + `
    <p class="plain">${say(...PLAIN[t.id])}</p>
    <p class="famous"><span>${ui.famous}</span>${t.pros[0]}</p>
    <p>${t.what}</p>
    <p><a class="read-more" href="#doc-${t.id}">${ui.read} ${t.name}</a></p>
    ${BRIEF[t.id] ? `<section class="family"><h3>${say(BRIEF[t.id][0], BRIEF[t.id][1])}</h3><dl>${BRIEF[t.id][2].map(([vi, en, v, e]) => row(say(vi, en), say(v, e))).join("")}</dl></section>` : ""}
    ${FAMILY[t.id] ? `<section class="family"><h3>${ui.family}</h3>${family(t)}</section>` : ""}
    <div class="two"><section><h3>${ui.pros}</h3>${items(t.pros)}</section><section class="cons"><h3>${ui.cons}</h3>${items(t.cons)}</section></div>
    <dl>${row(ui.use, t.use)}${row(ui.avoid, t.avoid)}${t.confuse ? row(ui.confuse, t.confuse) : ""}</dl>
    ${pairs ? `<section class="against"><h3>${ui.together}</h3>${pairs}</section>` : ""}
    ${pairTables(s, t, "", (title, table) => `<section class="against"><h3>${title}</h3>${table}</section>`)}
    <p class="links"><a href="#khau-${s.id}">${ui.line} ${s.letter}: ${s.short}</a><a href="${t.url}" target="_blank" rel="noopener">${ui.official} <span aria-hidden="true">↗</span></a></p>`;
}

// Biển của ga đã đóng: xám, không có ga trước ga sau, thay bằng năm mở và ngày đóng.
function closedView(s, t) {
  const next = t.next.map((id) => { const l = lines.find((x) => x.techs.some((o) => o.id === id)), o = l.techs.find((x) => x.id === id); return `<li style="--c:${l.color}"><a href="#${id}">${code(l, o)}<span>${o.name}</span></a></li>`; }).join("");
  return `<div class="closed">${sign(`${shutCode}${logo(t)}<h2>${t.name}</h2><p class="kana" lang="ja">${t.kana}</p><p>${t.kind}</p>`,
    `<div class="sides"><span>${t.from}</span><span class="stamp" lang="ja">廃駅</span><span>${t.to}<small>${ui.shutOn}</small></span></div>`)}</div>
    <p class="plain">${t.what}</p>
    <dl>${row(ui.why, t.why)}${row(ui.legacy, t.legacy)}</dl>
    <section class="trip"><h3>${ui.instead}</h3><ol>${next}</ol></section>
    <p class="links"><a href="#khau-${s.id}">${ui.line} ${s.letter}: ${s.short}</a><a href="${t.url}" target="_blank" rel="noopener">${ui.source} <span aria-hidden="true">↗</span></a></p>`;
}

// Bảng của cả tuyến: điểm mạnh và cái giá của từng ga.
const compareTable = (s) => `
    <table>
      <thead><tr><td></td><th scope="col">${ui.best}</th><th scope="col">${ui.cost}</th></tr></thead>
      <tbody>${s.techs.map((t) => `<tr><th scope="row"><a href="#${t.id}">${code(s, t)}<span>${t.name}</span></a></th>
        <td data-l="${ui.best}">${t.pros[0]}</td><td data-l="${ui.cost}">${t.cons[0]}</td></tr>`).join("")}</tbody>
    </table>`;
// Bảng của một ga: so ga đang mở với từng ga thay thế được cho nó, ga cùng nhóm đứng trước.
// Mỗi cặp thuộc một loại, mỗi loại một bảng: "together" mỗi bên lo một việc, "same" cùng hệ, "newer" đời trước đời sau, còn lại là phân vân.
const pairKind = (key) => TOGETHER.has(key) ? "together" : SAME.has(key) ? "same" : NEWER.has(key) ? "newer" : "versus";
const pairTables = (s, t, to, wrap) => [["same", ui.sameFamily], ["newer", ui.newer], ["versus", ui.compare]].map(([kind, title]) => { const table = versusTable(s, t, to, kind); return table ? wrap(title, table) : ""; }).join("");
function versusTable(s, t, to, kind) {
  const at = lang === "en" ? 2 : 0, peers = PEERS.find((p) => p.includes(t.id)), group = peers ? peers.map((id) => s.techs.find((x) => x.id === id)) : s.groups.find((g) => g[1].includes(t))[1], rows = [];
  for (const line of lines) for (const o of line.techs) {
    const straight = VERSUS[`${t.id}/${o.id}`], pair = straight || VERSUS[`${o.id}/${t.id}`];
    if (pair && kind === pairKind(`${straight ? t.id : o.id}/${straight ? o.id : t.id}`)) rows.push([line, o, pair[at + (straight ? 0 : 1)], pair[at + (straight ? 1 : 0)]]);
  }
  rows.sort((a, b) => group.includes(b[1]) - group.includes(a[1]));
  const [mineIs, otherIs, theirsIs] = kind === "together" ? [ui.useFor(t.name), ui.useOther, ui.useFor] : kind !== "versus" ? [ui.useWhen(t.name), ui.useOtherWhen, ui.useWhen] : [ui.pickWhen(t.name), ui.pickOther, ui.pickWhen];
  // So framework với chính ngôn ngữ của nó là so với việc viết ngôn ngữ đó mà không dùng framework.
  const label = (o) => kind === "versus" && (LINKS.lang[t.id] || "").split(" ").includes(o.id) ? ui.bare(o.name) : o.name;
  return rows.length ? `
    <table class="versus">
      <thead><tr><td></td><th scope="col">${mineIs}</th><th scope="col">${otherIs}</th></tr></thead>
      <tbody>${rows.map(([line, o, mine, theirs]) => `<tr><th scope="row"><a href="#${to}${o.id}">${line === s ? code(line, o) : code(line, o).replace("<span ", `<span style="--c:${line.color}" `)}<span>${label(o)}</span></a></th>
        <td data-l="${mineIs}">${escape(mine)}</td><td data-l="${theirsIs(label(o))}">${escape(theirs)}</td></tr>`).join("")}</tbody>
    </table>` : "";
}
// Cùng một việc thì mỗi công cụ gõ lệnh gì. Cột của ga đang mở được tô đậm.
function sameJob(names, rows, mine) {
  const tools = names.map((n) => Array.isArray(n) ? say(...n) : n);
  // Mỗi từ trong lệnh nằm trọn một dòng, để cờ như --allow-net không bị ngắt giữa chừng.
  const cell = (x) => md(Array.isArray(x) ? say(...x) : x).replace(/<code>(.*?)<\/code>/g, (_, c) => `<code>${c.split(" ").map((w) => `<span>${w}</span>`).join(" ")}</code>`);
  // Bảng ba cloud: mỗi dịch vụ một dòng, có icon đứng trước tên.
  const services = (x, icons) => x.split(/, | \+ /).map((n) => `<span class="service">${icons[n] ? `<img src="${icons[n]}" alt="" width="24" height="24" loading="lazy" decoding="async">` : ""}<span>${n}</span></span>`).join("");
  return `<table class="jobs">
      <thead><tr><td></td>${tools.map((n) => `<th scope="col"${n === mine ? ' class="mine"' : ""}>${n}</th>`).join("")}</tr></thead>
      <tbody>${rows.map(([job, ...cells]) => `<tr><th scope="row">${say(...job)}</th>${cells.map((x, i) => `<td data-l="${tools[i]}"${tools[i] === mine ? ' class="mine"' : ""}>${CLOUD_ICONS[tools[i]] ? services(x, CLOUD_ICONS[tools[i]]) : cell(x)}</td>`).join("")}</tr>`).join("")}</tbody>
    </table>`;
}
// Các ga có quan hệ một chiều với ga đang mở: ngôn ngữ và framework, nền và thứ xây trên nó, công cụ và nơi dùng.
function linkRows(t, to) {
  const chips = (list) => list.map((o) => `<a href="#${to}${o.id}">${code(o.line, o).replace("<span ", `<span style="--c:${o.line.color}" `)}<span>${o.name}</span></a>`).join("");
  const all = lines.flatMap((l) => l.techs.map((o) => ({ ...o, line: l }))), rows = Object.entries(LINKS).flatMap(([kind, map]) => {
    const has = (a, b) => (map[a.id] || "").split(" ").includes(b.id);
    return [all.filter((o) => has(t, o)), all.filter((o) => has(o, t))].map((list, i) => list.length ? row(i && ui.links[kind][1].call ? ui.links[kind][1](t.name) : ui.links[kind][i], chips(list)) : "");
  }).join("");
  // Cùng hãng thì có khi rất nhiều ga, nên chỉ để ở trang "Đọc kỹ".
  const maker = to && Object.entries(MAKERS).find(([, ids]) => ids.split(" ").includes(t.id));
  const same = maker ? row(ui.maker(maker[0]), chips(maker[1].split(" ").filter((id) => id !== t.id).map((id) => all.find((o) => o.id === id)))) : "";
  return rows + same && `<dl class="near">${rows}${same}</dl>`;
}
const family = (t) => `<dl>${FAMILY[t.id].map(([name, vi, en]) => row(`<img src="${familyLogo(name)}" alt="" width="28" height="28" decoding="sync" referrerpolicy="no-referrer">${name}`, lang === "en" ? en : vi)).join("")}</dl>`;
const escape = (text) => text.replace(/&/g, "&amp;").replace(/</g, "&lt;");

const md = (text) => escape(text).replace(/`([^`]+)`/g, "<code>$1</code>");
// Tô màu cú pháp: chú thích, chuỗi, số, từ khóa, tên hàm, tên class. Không phân tích đầy đủ, chỉ đủ để dễ đọc.
const WORDS = "and as assert async await break case catch class const continue def default del do elif else enum except export extends finally fn for foreach from func function if impl implements import in instanceof interface is keyof lambda let match mut namespace new not of or package pass private protected pub public raise readonly return satisfies static struct super switch throw try type typeof use using var void while with yield True False None true false null undefined nil this self SELECT FROM WHERE INSERT INTO VALUES UPDATE SET DELETE CREATE TABLE JOIN ON GROUP ORDER BY LIMIT AND OR NOT PRIMARY KEY RUN COPY CMD WORKDIR EXPOSE ENV ENTRYPOINT".split(" ").join("|");
// Từ khóa riêng của từng ngôn ngữ, thêm vào danh sách chung ở trên.
const MORE = {
  java: "abstract boolean byte char double extends final int long permits record sealed short synchronized throws when",
  csharp: "abstract base bool decimal double foreach init int is long object out override params record ref required sealed string virtual when",
  go: "any bool chan defer fallthrough float64 go goto int map range rune select string type",
  c: "bool char double extern float goto int long short signed sizeof typedef union unsigned void",
  cpp: "auto bool char concept constexpr double explicit friend inline int long mutable noexcept operator override requires sizeof template typename unsigned virtual",
  rust: "bool crate dyn loop move self ref str trait unsafe where char i32 i64 u8 u16 u32 u64 f64 usize",
  pascal: "program begin end var do to downto then of procedure function record array integer real string boolean char div mod repeat until uses unit type virtual override constructor destructor property public private read write nil",
  assembly: "mov add sub imul inc xor cmp jle jge jmp call ret push pop lea syscall ldr cbz b section global db dd equ int float char void",
  blood: "assert catch fail fails is layer loop match move mut namespace needs provide pub race service str test u64 i64 u8 bool",
  rattle: "ensures ghost loop match move mut pub ref requires trait unsafe u8 u32 u64 usize bool",
  zig: "comptime errdefer orelse test union bool u8 u16 u32 i32 f32 f64 usize type",
  php: "echo abstract final match require trait use unset isset empty string int float bool array callable",
  ruby: "begin end elsif ensure include module next redo rescue retry then unless until undef",
  lua: "do end elseif goto local repeat then until",
  kotlin: "fun by companion data init inline internal is lateinit object open operator override sealed suspend val when where",
  swift: "actor any associatedtype didSet extension fileprivate guard init inout internal lazy mutating nonisolated override protocol repeat some subscript throws where",
  dart: "abstract base bool double external extension factory final get hide int late mixin num on operator part required rethrow sealed set show sync when dynamic",
  scala: "abstract derives do end extension final given implicit lazy object override sealed then trait using val with",
  elixir: "alias cond defimpl defmodule defp defprotocol defstruct do end fn import quote raise receive rescue require unless unquote use when",
  lean: "abbrev axiom by constructor def deriving do end example exact fun have inductive instance namespace omega open rfl show simp sorry structure theorem then unfold where",
  haskell: "data deriving do infixl infixr instance module newtype of qualified then where",
  r: "repeat next TRUE FALSE NULL NA Inf library",
  julia: "abstract begin baremodule do end elseif global isa local macro module mutable nothing primitive quote using where",
  solidity: "address anonymous bool bytes32 calldata constant constructor contract emit error event external immutable int256 internal is mapping memory modifier payable pragma pure returns revert solidity storage uint uint96 uint256 unchecked view virtual override"
};
const HASH = "(?<=^|\\s)#.*", DASH = "(?<=^|\\s)--.*";
const NOTES = { pascal: "(?<![:\\w])\\/\\/.*|\\{[^}]*\\}", python: "#.*", assembly: ";(?= ).*|(?<![:\\w])\\/\\/.*", ruby: HASH, r: HASH, rstudio: HASH, julia: HASH, elixir: HASH, lua: DASH, haskell: DASH, lean: DASH };
for (const id of ["numpy", "pandas", "pytorch", "tensorflow", "keras", "jax", "huggingface", "sklearn", "opencv", "cudnn", "tensorrt", "matplotlib", "scipy", "llamaindex", "spyder", "thonny", "grpc", "colab", "seaborn"]) NOTES[id] = NOTES.python;
MORE.rstudio = MORE.r;
MORE.tomcat = MORE.java;
MORE.cuda = MORE.rocm = MORE.cpp + " " + MORE.c;
const paint = (text, id) => {
  const python = !id && /^\s*(def |import \w+( as|$)|from \w[\w.]* import)|print\(/m.test(text) && !/[{;]$/m.test(text);
  const notes = NOTES[id] || (python ? "#.*" : "(?<![:\\w])\\/\\/.*|\\/\\*[^]*?\\*\\/|(?<=^|\\s)(?:#|--)(?= ).*|<!--[^]*?-->");
  const words = MORE[id] ? WORDS + "|" + MORE[id].replaceAll(" ", "|") : WORDS;
  const rule = new RegExp(`(${notes})|("""[^]*?"""|"(?:\\\\.|[^"\\\\\\n])*"|(?<![\\w&<])'(?:\\\\.|[^'\\\\\\n])*'|\`(?:\\\\.|[^\`\\\\])*\`)|\\b(\\d[\\d_.]*(?:e[+-]?\\d+)?n?)\\b|(?<![.\\w-])(${words})(?![\\w(=-]|(?<!\\b(?:else|try|finally|except|default|None|True|False)):)|(?<![\\w])([A-Za-z_]\\w*)(?=\\()|\\b([A-Z][a-z]\\w*)\\b`, "gm");
  let at = 0, html = "";
  for (const m of text.matchAll(rule)) {
    html += escape(text.slice(at, m.index)) + `<i class="${"csnkft"[m.slice(1).findIndex((x) => x !== undefined)]}">${escape(m[0])}</i>`;
    at = m.index + m[0].length;
  }
  return html + escape(text.slice(at));
};
const say = (vi, en) => lang === "en" ? en : vi;
// Khối code viết bằng ngôn ngữ khác với ga đang xem: [nhãn, ga để tô màu theo].
const KINDS = { sh: ["Shell", ""], bash: ["Bash", ""], powershell: ["PowerShell", "pwsh"], js: ["JavaScript", "javascript"], jsx: ["JSX", "javascript"], ts: ["TypeScript", "typescript"], python: ["Python", "python"], sql: ["SQL", "sql"], html: ["HTML", "html"], json: ["JSON", "json"], yaml: ["YAML", "yaml"], toml: ["TOML", "toml"], xml: ["XML", "xml"], md: ["Markdown", "markdown"], graphql: ["GraphQL", "graphql"], swift: ["Swift", "swift"], csharp: ["C#", "csharp"], cpp: ["C++", "cpp"], c: ["C", "c"] };
const figure = (title, text, out, kind, id) => `<figure><figcaption>${KINDS[kind] ? KINDS[kind][0] : title}<button type="button" class="copy">${ui.copy}</button></figcaption><pre tabindex="0"><code>${kind === "text" ? escape(text) : paint(text, KINDS[kind] ? KINDS[kind][1] : id)}</code></pre>${out ? `<p class="out${kind ? " bad" : ""}">${kind ? ui.failed : ui.output}</p><pre class="result" tabindex="0"><samp>${escape(out)}</samp></pre>` : ""}</figure>`;

// Bài học của mỗi ga nằm ở lessons/<mã ga>.js, chỉ tải khi cần. LESSONS[mã ga] là null nếu tải hỏng.
// Mỗi file: [[tên chương Việt, Anh, [[tên bài Việt, Anh, nội dung Việt, Anh, [[code, kết quả, loại?]…]]…]]…].
// Trong nội dung, chữ nằm giữa hai dấu ` hiện thành code. Kết quả để trống nếu ví dụ chưa được chạy thử.
// Loại: "sh" là lệnh terminal, "err" là ví dụ mà compiler báo lỗi.
window.LESSONS ??= {};
const loading = {};
const loadLessons = (id) => loading[id] ??= new Promise((done) => {
  const file = document.createElement("script");
  file.src = `lessons/${id}.js`;
  file.onload = done;
  file.onerror = () => { LESSONS[id] = null; delete loading[id]; file.remove(); done(); };
  document.head.append(file);
});
const readable = (id) => lines.some((l) => l.techs.some((t) => t.id === id));
// Trỏ chuột vào link là tải trước, bấm xong thấy ngay.
document.addEventListener("pointerover", (e) => {
  const id = e.target.closest?.('a[href^="#doc-"]')?.hash.slice(5).split("~")[0];
  if (id && !LESSONS[id] && readable(id)) loadLessons(id);
});

function chapterView(t, n) {
  const book = LESSONS[t.id], [vi, en, list] = book[n - 1];
  const go = (i, label) => `<a href="#doc-${t.id}${i ? "~" + i : ""}">${label}<b>${i ? say(book[i - 1][0], book[i - 1][1]) : ui.overview}</b></a>`;
  return `
      <p class="kicker"><a href="#doc-${t.id}">${t.name}</a>, ${ui.chapter.toLowerCase()} ${n}/${book.length}</p>
      <div class="name"><h1>${say(vi, en)}</h1>${logo(t)}</div>
      ${list.map(([hv, he, tv, te, blocks]) => `<section class="lesson"><h2>${say(hv, he)}</h2><p>${md(say(tv, te))}</p>${blocks.map(([c, out, kind]) => figure(t.name, c, out, kind, t.id)).join("")}</section>`).join("")}
      <nav class="turn">${go(n - 1, n > 1 ? `${ui.chapter} ${n - 1}` : t.name)}${n < book.length ? go(n + 1, `${ui.chapter} ${n + 1}`) : ""}</nav>`;
}

function readerView(s, t, n) {
  const deep = DEEP[t.id], part = (title, body) => `<section><h2>${title}</h2>${body}</section>`;
  const [how, practice] = deep ? deep[lang] : [], book = LESSONS[t.id], past = HISTORY[t.id], pairs = n ? "" : linkRows(t, "doc-") + versusTable(s, t, "doc-", "together");
  const chapters = (cls) => book.map(([vi, en], i) => `<a class="${cls}" href="#doc-${t.id}~${i + 1}"${i + 1 === n ? ' aria-current="page"' : ""}>${say(vi, en)}</a>`);
  return `
    ${crumbs([["#", ui.back], [`#khau-${s.id}`, s.short], [n && `#doc-${t.id}`, t.name]])}
    <nav class="rail" aria-label="${ui.line} ${s.letter}">
      <ol>${s.techs.map((o) => `<li><a href="#doc-${o.id}"${o === t ? ` aria-current="${n ? "true" : "page"}"` : ""}>${code(s, o)}<span>${o.name}</span></a>${o === t && book ? chapters("sub").join("") : ""}</li>`).join("")}</ol>
    </nav>
    <div class="text">${n ? chapterView(t, n) : `
      <div class="name"><h1>${t.name}</h1>${logo(t)}</div>
      <p class="kana" lang="ja">${t.kana}</p>
      <p class="lead">${say(...PLAIN[t.id])}</p>
      <p class="what">${t.what}</p>
      ${past ? part(ui.history, `<p>${escape(past[lang === "en" ? 1 : 0])}</p>`) : ""}
      ${book ? part(ui.lessons, `<ol class="chapters">${chapters("").map((a, i) => `<li>${a}<p>${book[i][2].map((l) => escape(say(l[0], l[1]))).join("; ")}</p></li>`).join("")}</ol>`) : part(ui.lessons, `<p>${ui.noLessons} <button type="button" class="retry">${ui.retry}</button></p>`)}
      ${SAME_JOB.filter(([ids]) => ids.includes(t.id)).map(([, grid]) => part(say(grid[0], grid[1]), sameJob(grid[2], grid[3], t.name))).join("")}
      ${(TABLES[t.id] || []).map(([vi, en, rows]) => part(say(vi, en), `<dl>${rows.map(([name, v, e, item]) => row(say(name, TABLE_EN[name] || name), (item ? `<span class="service"><img src="${item[1]}" alt="" width="24" height="24" loading="lazy" decoding="async"><span>${item[0]}</span></span>` : "") + escape(say(v, e)))).join("")}</dl>`)).join("")}
      ${FAMILY[t.id] ? part(ui.family, family(t)) : ""}
      ${how ? part(ui.how, `<p>${md(how)}</p>`) : ""}
      ${practice ? part(ui.practice, `<p>${md(practice)}</p>`) : ""}
      ${deep && deep.code ? part(ui.sample, figure(deep.code[0], deep.code[1])) : ""}
      ${part(ui.when, `<dl>${row(ui.use, t.use)}${row(ui.avoid, t.avoid)}${t.confuse ? row(ui.confuse, t.confuse) : ""}</dl>
        <div class="two"><section><h3>${ui.pros}</h3>${items(t.pros)}</section><section class="cons"><h3>${ui.cons}</h3>${items(t.cons)}</section></div>`)}
      ${part(ui.facts, `<dl>${row(ui.kind, t.kind)}${t.license ? row(ui.license, t.license) : ""}${t.words ? row(ui.terms, t.words) : ""}
        ${row(ui.official, `<a href="${t.url}" target="_blank" rel="noopener">${t.url.replace("https://", "")}</a>`)}</dl>`)}
      ${pairs ? part(ui.together, pairs) : ""}
      ${n ? "" : pairTables(s, t, "doc-", part)}`}
    </div>`;
}

function lineView(s) {
  return sign(`<h2>${s.short}</h2><p>${ui.line} ${s.letter}, ${s.techs.length} ${ui.stations}</p>`) + `
    <p class="famous"><span>${ui.like}</span>${s.analogy}</p>
    <p>${s.what}</p>
    <dl>${row(ui.need, s.need)}${row(ui.pick, s.pick)}</dl>
    ${compareTable(s)}
    <p class="note">${ui.color} <span lang="ja">${s.jp}</span> (${s.rail})</p>`;
}

function homeView() {
  return sign(`<h2>${ui.where}</h2><p>${ui.whereNote}</p>`) + `
    <section class="routes"><h3>${ui.routes}</h3><p>${ui.routesNote}</p>
      ${[ui.byGoal, ui.byJob].map((name, job) => `<h4>${name}</h4><ul>${Object.entries(JOURNEYS).filter(([, j]) => !!j[5] === !!job).map(([k, j]) => `<li><a href="ban-do.html#lo-trinh-${k}">${say(j[0], j[1])}</a></li>`).join("")}</ul>`).join("")}</section>
    <h3 class="by-line">${ui.byLine}</h3>` + TRIPS.map((ids, i) => `
    <section class="trip"><h3>${ui.trips[i]}</h3><ol>${ids.map((id) => {
      const s = lines.find((l) => l.id === id);
      return `<li style="--c:${s.color}"><a href="#khau-${s.id}">${badge(s)}<span>${s.short}</span></a></li>`;
    }).join("")}</ol></section>`).join("");
}

// Điện thoại: bản đồ bị ẩn khi xem chi tiết, nên nhớ vị trí cuộn để quay lại đúng chỗ.
const small = matchMedia("(max-width: 1200px)");
let mapScroll = 0;
// Vẽ lại đường tàu khi bản đồ đổi kích thước, hiện lại, hoặc chữ đổi chiều cao do font vừa tải xong.
new ResizeObserver(drawTracks).observe($("lines"));
small.addEventListener("change", drawTracks);
$("lines").addEventListener("click", () => { mapScroll = scrollY; });

function show(moved, tried) {
  // Link cũ từ hồi HTML và CSS còn chung một ga.
  if (/^#(doc-)?html-css-js\b/.test(location.hash)) history.replaceState(null, "", location.hash.replace(/html-css-js.*/, "html"));
  const hash = location.hash.slice(1), [key, chapter] = hash.replace(/^doc-/, "").split("~"), detail = $("detail"), reader = $("reader");
  const s = lines.find((l) => key === `khau-${l.id}` || [...l.techs, ...l.closed].some((t) => t.id === key));
  const t = s && [...s.techs, ...s.closed].find((x) => x.id === key);
  const reading = !!t && !t.shut && hash.startsWith("doc-");
  if (reading && !LESSONS[key] && !tried) {
    // Mở thẳng trang đọc: đừng để bản đồ hiện ra rồi biến mất.
    if (!moved && !reader.innerHTML) document.body.classList.add("reading");
    return loadLessons(key).then(() => { if (location.hash.slice(1) === hash) show(moved, true); });
  }
  const n = reading && LESSONS[key]?.[chapter - 1] ? +chapter : 0, was = document.body.classList.contains("reading");
  if (reading && !was && !small.matches) mapScroll = scrollY;
  document.body.classList.toggle("reading", reading);
  reader.innerHTML = reading ? readerView(s, t, n) : "";
  reader.style.setProperty("--c", s ? s.color : "");
  document.body.style.setProperty("--line", s ? s.color : "");
  detail.style.setProperty("--c", s ? s.color : "#ff9500");
  detail.innerHTML = (s ? crumbs(t ? [["#", ui.back], [`#khau-${s.id}`, s.short]] : [["#", ui.back]]) : "") + (t ? (t.shut ? closedView : stationView)(s, t) : s ? lineView(s) : homeView());
  if (s) { explain(detail, s.id); if (reading) explain(reader.querySelector(".text"), s.id); }
  hideTip();
  document.body.classList.toggle("open", !!s);
  drawTracks();
  document.title = (n ? say(...LESSONS[key][n - 1]) + " | " : "") + (t ? t.name + " | " : s ? s.short + " | " : "") + ui.title;
  document.querySelectorAll("#lines a").forEach((a) =>
    a.getAttribute("href") === `#${key}` ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current"));
  // Cuộn thanh tuyến tới ga và chương đang đọc (điện thoại: thanh nằm ngang).
  if (reading) { const rail = reader.querySelector(".rail"), now = rail.querySelector("[aria-current=page]"), li = rail.querySelector("[aria-current]").parentNode, ol = li.parentNode; rail.scrollTop += now.getBoundingClientRect().top - rail.getBoundingClientRect().top - rail.clientHeight / 2; ol.scrollLeft = li.offsetLeft - ol.offsetLeft - ol.clientWidth / 2 + li.offsetWidth / 2; }
  if (!moved) return;
  detail.scrollTop = 0;
  if (reading) {
    reader.focus({ preventScroll: true });
    return scrollTo(0, 0);
  }
  if (was && !small.matches) scrollTo(0, s ? mapScroll : 0);
  if (s) detail.focus({ preventScroll: true });
  if (small.matches) scrollTo(0, s ? 0 : mapScroll);
}

function setLang(next) {
  lang = next in UI ? next : "vi";
  ui = UI[lang];
  lines = build(lang);
  document.documentElement.lang = lang;
  $("lang").innerHTML = langButton();
  $("up").title = ui.up;
  $("up").setAttribute("aria-label", ui.up);
  try { localStorage.setItem("lang", lang); } catch { /* trình duyệt chặn lưu trữ: vẫn dùng được, chỉ không nhớ lựa chọn */ }
  drawMap();
  show(false);
}

// Đổi ngôn ngữ ở đâu cũng được, mục đang đọc vẫn đứng nguyên chỗ trên màn hình.
document.addEventListener("click", (e) => {
  const button = e.target.closest?.(".lang");
  if (!button) return;
  const box = ["reader", "detail", "lang"].find((id) => $(id).contains(button)), inner = $("detail").scrollTop;
  const parts = () => [...$("reader").querySelectorAll(".text section")], top = (el) => el.getBoundingClientRect().top;
  const i = parts().findLastIndex((el) => top(el) < innerHeight / 3), before = i < 0 ? 0 : top(parts()[i]);
  setLang(lang === "vi" ? "en" : "vi");
  if (i >= 0) scrollBy(0, top(parts()[i]) - before);
  $("detail").scrollTop = inner;
  $(box).querySelector(".lang").focus({ preventScroll: true });
});
$("reader").addEventListener("click", async (e) => {
  if (!e.target.matches(".copy")) return;
  let done = ui.copied;
  try { await navigator.clipboard.writeText(e.target.closest("figure").querySelector("code").textContent); } catch { done = ui.copyFail; }
  e.target.textContent = done;
  setTimeout(() => { e.target.textContent = ui.copy; }, 1600);
});
// Logo tải lỗi (mất mạng, icon đổi tên) thì bỏ đi thay vì hiện khung ảnh hỏng.
document.addEventListener("error", (e) => { if (e.target.matches?.(".logo")) e.target.remove(); }, true);
// Tên ga sắp chạm logo thì xuống dòng dưới logo.
function fitSign() {
  const plate = document.querySelector("#detail .plate"), mark = plate?.querySelector(".logo");
  if (!mark) return;
  plate.classList.remove("stack");
  const text = document.createRange();
  text.selectNodeContents(plate.querySelector("h2"));
  plate.classList.toggle("stack", text.getBoundingClientRect().right + 10 > mark.getBoundingClientRect().left);
}
document.addEventListener("load", (e) => { if (e.target.matches?.(".plate .logo")) fitSign(); }, true);
addEventListener("resize", fitSign);
document.fonts?.ready.then(fitSign);
addEventListener("keydown", (e) => {
  if (e.key === "Escape") asked = null;
  // Phím / nhảy tới ô tìm kiếm. Đang ở trang che mất bản đồ thì quay về bản đồ trước.
  if (e.key === "/" && !e.ctrlKey && !e.metaKey && !e.altKey && !e.target.closest?.("input, textarea, select, [contenteditable]")) {
    e.preventDefault();
    const find = () => { $("search").focus({ preventScroll: true }); $("search").select(); };
    if ($("search").offsetParent) return find();
    addEventListener("hashchange", find, { once: true });
    location.hash = small.matches ? "" : location.hash.replace("#doc-", "#").replace(/~.*/, "");
    return;
  }
  if (e.key === "Escape" && !$("tip").matches(":popover-open") && document.body.classList.contains("reading")) location.hash = location.hash.replace("#doc-", "#").replace(/~.*/, "");
});
// Nút lên đầu trang chỉ hiện khi đã cuộn quá một màn hình rưỡi.
const findTop = () => $("find").previousElementSibling.getBoundingClientRect().bottom + 8;
addEventListener("scroll", () => {
  $("up").classList.toggle("on", scrollY > innerHeight * 1.5);
  $("find").classList.toggle("stuck", findTop() < 0);
}, { passive: true });
$("up").addEventListener("click", () => scrollTo({ top: 0, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" }));
// Đang cuộn giữa chừng mà gõ: đưa về đầu danh sách để thấy kết quả.
$("search").addEventListener("input", () => {
  const top = findTop();
  filter();
  if (top < 0) scrollBy(0, top);
});
// Bấm tên trang: về trang đầu, bỏ luôn từ khóa đang lọc.
$("home").addEventListener("click", () => { $("search").value = ""; filter(); });
addEventListener("hashchange", () => show(true));
$("reader").addEventListener("click", (e) => { if (e.target.closest(".retry")) show(true); });
// Quay lại từ bản đồ toàn mạng bằng nút Back: theo ngôn ngữ vừa chọn ở trang kia.
addEventListener("pageshow", (e) => {
  if (!e.persisted) return;
  try { const now = localStorage.getItem("lang"); if (now && now !== lang) setLang(now); } catch { /* giữ nguyên ngôn ngữ */ }
});

let saved = "vi";
try { saved = localStorage.getItem("lang") || "vi"; } catch { /* như trên */ }
// Link từ bản chữ tiếng Anh có ?lang=en: dùng một lần rồi bỏ khỏi địa chỉ, để sau đó vẫn đổi ngôn ngữ được.
const asks = new URLSearchParams(location.search).get("lang");
if (asks) history.replaceState(null, "", location.pathname + location.hash);
setLang(asks || saved);

// Tải trước logo để mở ga nào cũng thấy ngay, cả bộ chưa tới 1 MB. Giữ ảnh trong LOGOS để trình duyệt không bỏ khỏi bộ nhớ.
const LOGOS = new Map();
const loadLogo = (id, priority) => LOGOS.get(id) || LOGOS.set(id, new Promise((done) => {
  const url = logoUrl(id), img = new Image();
  if (!url) return done();
  img.onload = img.onerror = () => done(img);
  img.referrerPolicy = "no-referrer";
  img.fetchPriority = priority;
  img.src = url;
})).get(id);
// Ga đang trỏ chuột hay chạm vào thì tải ngay, không đợi tới lượt.
for (const type of ["pointerover", "pointerdown", "focusin"]) document.addEventListener(type, (e) => {
  const id = e.target.closest?.('a[href^="#"]')?.hash.slice(1).replace(/^doc-/, "").split("~")[0];
  if (id && lines.some((l) => [...l.techs, ...l.closed].some((t) => t.id === id))) loadLogo(id, "high");
});
// Phần còn lại tải dần khi trang đã xong, mỗi lúc sáu ảnh. Máy bật tiết kiệm dữ liệu hoặc mạng quá chậm thì thôi.
const loadLogos = async () => {
  const net = navigator.connection;
  if (net && (net.saveData || /2g/.test(net.effectiveType))) return;
  const ids = [...lines.flatMap((l) => [...l.techs, ...l.closed].map((t) => t.id)), ...Object.values(FAMILY).flat().map(([name]) => familyLogo(name))];
  await Promise.all(Array.from({ length: 6 }, async () => { while (ids.length) await loadLogo(ids.shift(), "low"); }));
};
if (document.readyState === "complete") loadLogos(); else addEventListener("load", loadLogos);
