LESSONS["htmx"] = [
    ["Dùng htmx", "Using htmx", [
      ["Gửi request bằng thuộc tính", "Requests from attributes",
        "`hx-post` gửi request, `hx-target` chọn nơi nhận, `hx-swap` chọn cách chèn. Server trả về một mảnh HTML, không phải JSON.",
        "`hx-post` sends a request, `hx-target` picks where the result goes and `hx-swap` how it's inserted. The server returns an HTML fragment, not JSON.",
        [[`<form hx-post="/todos" hx-target="#todos" hx-swap="beforeend" hx-on::after-request="this.reset()">
  <input name="title" required>
  <button>Add</button>
</form>
<ul id="todos"></ul>`, ""]]],
      ["Trigger và chỉ báo tải", "Triggers and loading state",
        "`hx-trigger` đổi sự kiện kích hoạt, kèm `delay` để chờ người dùng gõ xong. `hx-indicator` hiện phần tử trong lúc chờ.",
        "`hx-trigger` changes what fires the request, with `delay` waiting for typing to pause. `hx-indicator` shows an element meanwhile.",
        [[`<input type="search" name="q" hx-get="/search" hx-target="#results"
       hx-trigger="input changed delay:300ms, keyup[key=='Enter']" hx-indicator="#spin">
<span id="spin" class="htmx-indicator">Loading</span>
<div id="results"></div>`, ""]]],
      ["Phía server", "The server side",
        "Header `HX-Request` cho biết request đến từ htmx, nên trả mảnh hoặc cả trang tùy trường hợp. Luôn escape dữ liệu người dùng và giữ kiểm tra CSRF như form thường.",
        "The `HX-Request` header tells you htmx sent the request, so return a fragment or a full page accordingly. Escape user data and keep CSRF checks as with normal forms.",
        [[`@app.get("/search")
def search():
    rows = find(request.args.get("q", ""))
    template = "_rows.html" if request.headers.get("HX-Request") else "search.html"
    return render_template(template, rows=rows)`, ""]]]
    ]]
];
