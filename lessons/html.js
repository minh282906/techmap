LESSONS["html"] = [
    ["Cấu trúc trang", "Page structure", [
      ["Khung của một trang", "The page skeleton",
        "`head` chứa thông tin về trang, `body` chứa phần người xem thấy. Thiếu `meta viewport` thì điện thoại thu nhỏ cả trang như màn hình máy tính. `lang` giúp trình đọc màn hình đọc đúng giọng.",
        "`head` holds information about the page and `body` holds what people see. Without `meta viewport`, phones shrink the page as if it were a desktop screen. `lang` lets screen readers pick the right voice.",
        [[`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>My shop</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <h1>Hello</h1>
  <script src="app.js" defer></script>
</body>
</html>`, ""]]],
      ["HTML có ngữ nghĩa", "Semantic HTML",
        "Chọn thẻ theo ý nghĩa, không theo hình dáng. `button`, `nav`, `main` tự có hành vi bàn phím hoặc vai trò cho trình đọc màn hình, còn `div` thì không.",
        "Pick tags for meaning, not looks. `button`, `nav` and `main` come with keyboard behaviour or screen reader roles; a `div` has neither.",
        [[`<header>
  <nav aria-label="Main"><a href="/">Home</a> <a href="/about">About</a></nav>
</header>
<main>
  <article>
    <h1>Trains in Japan</h1>
    <p>Most lines have a letter and a colour.</p>
  </article>
</main>
<footer>Contact us</footer>`, ""]]],
      ["Link và ảnh", "Links and images",
        "`a` dẫn sang trang khác, `button` làm một việc ngay tại trang. `alt` mô tả ảnh cho người không thấy ảnh; ảnh chỉ để trang trí thì để `alt` rỗng. Ghi `width` và `height` để trang không giật khi ảnh tải xong.",
        "Use `a` to go to another page and `button` to do something on this one. `alt` describes the image to people who can't see it; leave it empty for pure decoration. Set `width` and `height` so the page doesn't jump when the image arrives.",
        [[`<a href="/lines/yamanote">Yamanote line</a>

<img src="map.webp" alt="Map of the Yamanote line"
     width="800" height="450" loading="lazy">`, ""]]]
    ]],
    ["Form và bảng", "Forms and tables", [
      ["Form", "Forms",
        "Mỗi `input` cần một `label`, bấm vào chữ là con trỏ nhảy vào ô. `name` là tên gửi lên server, thiếu nó thì ô đó không được gửi. `type` đúng giúp điện thoại hiện đúng bàn phím. Server vẫn phải kiểm tra lại dữ liệu.",
        "Every `input` needs a `label`; clicking the text focuses the field. `name` is the key sent to the server, and a field without it isn't sent. The right `type` brings up the right phone keyboard. The server must still check the data.",
        [[`<form action="/contact" method="post">
  <label for="email">Email</label>
  <input id="email" name="email" type="email" autocomplete="email" required>

  <label for="message">Message</label>
  <textarea id="message" name="message" maxlength="500"></textarea>

  <button>Send</button>
</form>`, ""]]],
      ["Bảng", "Tables",
        "Dùng `table` cho dữ liệu có hàng và cột, đừng dùng để chia bố cục trang. `th` với `scope` cho biết ô tiêu đề thuộc về cột hay hàng.",
        "Use `table` for data with rows and columns, never for page layout. `th` with `scope` says whether a heading belongs to a column or a row.",
        [[`<table>
  <caption>Ticket prices</caption>
  <thead>
    <tr><th scope="col">Type</th><th scope="col">Price</th></tr>
  </thead>
  <tbody>
    <tr><th scope="row">Adult</th><td>200</td></tr>
    <tr><th scope="row">Child</th><td>100</td></tr>
  </tbody>
</table>`, ""]]]
    ]],
    ["Đọc code AI viết", "Reading AI-written code", [
      ["div giả làm nút", "A div posing as a button",
        "`div` gắn `onclick` vẫn bấm được bằng chuột nên dễ tưởng là ổn. Nhưng phím Tab không tới được, Enter không chạy, trình đọc màn hình không biết đó là nút. Đổi sang `button` là có đủ.",
        "A `div` with `onclick` works with a mouse, so it looks fine. But Tab skips it, Enter does nothing and screen readers don't know it's a button. Switching to `button` gives you all of that.",
        [[`<!-- mouse only -->
<div class="btn" onclick="save()">Save</div>

<!-- mouse, keyboard and screen reader -->
<button type="button" class="btn" onclick="save()">Save</button>`, ""]]],
      ["id trùng nhau", "Duplicate ids",
        "AI hay chép một khối thành nhiều bản mà quên đổi `id`. Trình duyệt không báo lỗi, nhưng `label` và `querySelector` chỉ nhắm tới phần tử đầu tiên. Dùng chung thì để `class`.",
        "AI often copies a block several times and forgets to change the `id`. The browser reports nothing, but `label` and `querySelector` only reach the first one. Use a `class` for anything shared.",
        [[`<!-- both labels focus the first field -->
<label for="qty">Apples</label>  <input id="qty" name="apples">
<label for="qty">Oranges</label> <input id="qty" name="oranges">

<!-- fixed -->
<label for="qty-apples">Apples</label>   <input id="qty-apples" name="apples">
<label for="qty-oranges">Oranges</label> <input id="qty-oranges" name="oranges">`, ""]]]
    ]]
];
