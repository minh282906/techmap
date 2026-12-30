// Ghi chú khi đọc, chỉ dành cho người viết web. Mở trang với ?ghi-chu để bật, trình duyệt sẽ nhớ cho tới khi tắt.
// Bôi đen chữ rồi bấm "Ghi chú". Ghi chú nằm trong trình duyệt này, không gửi đi đâu.
(async () => {
  if (new URLSearchParams(location.search).has("ghi-chu")) {
    localStorage.setItem("notes-on", "1");
    history.replaceState(null, "", location.pathname + location.hash);
  }
  if (!localStorage.getItem("notes-on")) return;

  // Trang bản đồ không nạp sẵn từ điển thuật ngữ.
  if (typeof GLOSSARY === "undefined") await new Promise((done) => {
    const s = document.createElement("script");
    s.src = "glossary.js"; s.onload = s.onerror = done;
    document.head.append(s);
  });

  const load = () => JSON.parse(localStorage.getItem("notes") || "[]");
  const save = (list) => { localStorage.setItem("notes", JSON.stringify(list)); draw(); };
  const make = (tag, text = "", props = {}) => Object.assign(document.createElement(tag), { textContent: text }, props);
  const squash = (s) => s.replace(/\s+/g, " ").trim();
  const words = (s) => ` ${s.toLowerCase().replace(/[^\p{L}\p{N}+#]+/gu, " ").trim()} `;
  const holds = (a, b) => words(b).trim() && words(a).includes(words(b));

  // Từ này đã được giải thích ở đâu trong web chưa?
  function lookup(text) {
    const found = [], keys = Object.entries(typeof GLOSSARY === "undefined" ? {} : GLOSSARY).flatMap(([k, v]) => k.split("|").map((x) => [x, v]));
    const exact = keys.find(([k]) => words(k) === words(text)), part = exact ? [] : keys.filter(([k]) => holds(text, k)).sort((a, b) => b[0].length - a[0].length).slice(0, 2);
    for (const [k, v] of exact ? [exact] : part) found.push(`${exact ? "Đã có giải thích" : `Mới giải thích riêng chữ "${k}"`}: ${v[0]}`);
    for (const stage of STAGES) for (const [, techs] of stage.groups) for (const t of techs) {
      if (words(t.name) === words(text)) found.push(`Là một ga: ${t.name}, tuyến ${stage.name}`);
      if (typeof LESSONS === "undefined") continue;
      (LESSONS[t.id] || []).forEach(([chapter, , list]) => list.forEach(([title]) => {
        if (found.length < 5 && holds(title, text)) found.push(`Có bài "${title}" ở ga ${t.name}, chương ${chapter}`);
      }));
    }
    return found.length ? found : ["Chưa thấy giải thích ở đâu"];
  }

  document.head.append(make("style", `
    #notes, #note-add { position: fixed; z-index: 30; font-size: 0.875rem; line-height: 1.5; }
    #notes { left: 16px; bottom: 16px; width: max-content; max-width: min(400px, calc(100vw - 32px)); border: 2px solid #f1f1ec; background: #1d1f23; color: #e6e6e1; }
    #notes summary { padding: 8px 14px; font-weight: 700; cursor: pointer; }
    #notes ol { max-height: 50vh; margin: 0; padding: 0; overflow: auto; list-style: none; }
    #notes li { padding: 10px 14px; border-top: 1px solid #4b5058; }
    #notes li b { overflow-wrap: anywhere; }
    #notes li p { margin: 2px 0 0; color: #adb1b7; }
    #notes input { width: 100%; margin-top: 6px; padding: 6px 8px; border: 1px solid #4b5058; background: #0a0a0b; color: inherit; font: inherit; }
    #notes button, #note-add { min-width: 0; height: auto; padding: 5px 10px; border: 1px solid #4b5058; background: #0a0a0b; color: inherit; font: inherit; font-weight: 700; cursor: pointer; }
    #notes li button { float: right; margin-left: 8px; padding: 1px 8px; }
    #notes .bar { display: flex; flex-wrap: wrap; gap: 6px; padding: 10px 14px; border-top: 1px solid #4b5058; }
    #note-add { border: 2px solid #111; background: #f1f1ec; color: #111; }`));

  const box = make("details", "", { id: "notes" }), add = make("button", "Ghi chú", { id: "note-add", type: "button", hidden: true });
  document.body.append(box, add);

  function draw(open = box.open) {
    const list = load(), ol = make("ol"), bar = make("div", "", { className: "bar" });
    list.forEach((n, i) => {
      const li = make("li"), say = make("input", "", { value: n.say, placeholder: "Bạn muốn nói gì về chỗ này? (không bắt buộc)" });
      say.setAttribute("aria-label", "Ý kiến");
      say.onchange = () => { const now = load(); now[i].say = say.value; localStorage.setItem("notes", JSON.stringify(now)); };
      li.append(make("button", "Xóa", { type: "button", onclick: () => save(load().filter((_, k) => k !== i)) }), make("b", n.text), ...lookup(n.text).map((x) => make("p", x)), say);
      ol.append(li);
    });
    const copy = make("button", "Chép tất cả", { type: "button", onclick: async () => {
      const text = load().map((n, i) => `${i + 1}. "${n.text}"\n   Ở: ${n.page} (${n.where})\n   Câu: ${n.line}${n.say ? `\n   Ý kiến: ${n.say}` : ""}\n   Web tự tra: ${lookup(n.text).join("; ")}`).join("\n\n");
      await navigator.clipboard.writeText(text);
      copy.textContent = "Đã chép";
    } });
    if (list.length) bar.append(copy, make("button", "Xóa hết", { type: "button", onclick: () => { if (confirm(`Xóa cả ${list.length} ghi chú?`)) save([]); } }));
    else bar.append(make("span", "Bôi đen chữ trên trang rồi bấm Ghi chú."));
    bar.append(make("button", "Tắt ghi chú", { type: "button", onclick: () => { localStorage.removeItem("notes-on"); box.remove(); add.remove(); document.removeEventListener("selectionchange", watch); } }));
    box.replaceChildren(make("summary", `Ghi chú (${list.length})`), ol, bar);
    box.open = open;
  }

  let timer, picked = null;
  function watch() {
    clearTimeout(timer);
    timer = setTimeout(() => {
      const s = getSelection(), text = squash(String(s)), at = s.rangeCount && s.getRangeAt(0), from = at && (at.startContainer.parentElement || at.startContainer);
      add.hidden = !text || text.length > 200 || !from || !!from.closest("#notes, #note-add, input");
      if (add.hidden) return;
      const line = squash((from.closest("p, li, dd, dt, td, th, pre, h1, h2, h3") || from).textContent), i = line.indexOf(text);
      picked = { text, line: line.slice(Math.max(0, i - 90), Math.max(0, i) + text.length + 90), where: location.pathname.split("/").pop() + location.hash || "trang đầu", page: document.title, say: "" };
      const r = at.getBoundingClientRect();
      add.style.left = Math.max(8, Math.min(r.left, innerWidth - add.offsetWidth - 8)) + "px";
      add.style.top = Math.max(8, Math.min(r.bottom + 8, innerHeight - add.offsetHeight - 8)) + "px";
    }, 200);
  }
  document.addEventListener("selectionchange", watch);
  add.addEventListener("pointerdown", (e) => e.preventDefault());
  add.onclick = () => {
    localStorage.setItem("notes", JSON.stringify([picked, ...load()]));
    getSelection().removeAllRanges();
    add.hidden = true;
    draw(true);
  };
  addEventListener("storage", (e) => { if (e.key === "notes") draw(); });
  draw();
})();
