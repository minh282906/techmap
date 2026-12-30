LESSONS["css"] = [
    ["Nền tảng", "Basics", [
      ["Selector", "Selectors",
        "Selector chọn phần tử, phần trong ngoặc nhọn nói nó trông ra sao. Ưu tiên `class`: dùng lại được và dễ ghi đè. `:hover` và `:focus-visible` là trạng thái khi rê chuột và khi đi bằng bàn phím.",
        "A selector picks elements, and the braces say how they look. Prefer classes: they're reusable and easy to override. `:hover` and `:focus-visible` cover the mouse and the keyboard.",
        [[`h1 { font-size: 2rem; }              /* every h1 */
.card { padding: 16px; }             /* class="card" */
.card > a { color: teal; }           /* links directly inside a card */

button:hover { background: #eee; }
button:focus-visible { outline: 3px solid teal; }`, ""]]],
      ["Box model", "The box model",
        "Mỗi phần tử là một cái hộp: nội dung, `padding`, `border`, rồi `margin` bên ngoài. Mặc định `width` chỉ tính nội dung, nên thêm `padding` là hộp phình ra. `border-box` tính gộp cả `padding` và `border`.",
        "Every element is a box: content, `padding`, `border`, then `margin` outside. By default `width` covers only the content, so adding `padding` makes the box bigger. `border-box` includes `padding` and `border`.",
        [[`.a { width: 200px; padding: 20px; }                          /* 240px wide */
.b { width: 200px; padding: 20px; box-sizing: border-box; }  /* 200px wide */

/* most projects start with this */
*, *::before, *::after { box-sizing: border-box; }`, ""]]],
      ["Cascade và biến CSS", "The cascade and variables",
        "Khi nhiều rule cùng nhắm một phần tử, trình duyệt xét layer, rồi specificity, rồi thứ tự. Giữ selector đơn giản để khỏi cần `!important`. Biến CSS kế thừa theo cây DOM nên đổi theme chỉ cần đổi ở gốc.",
        "When several rules hit one element, the browser compares layers, then specificity, then order. Keep selectors simple and you won't need `!important`. CSS variables inherit through the DOM, so a theme changes at the root.",
        [[`:root { --bg: #fff; --text: #111; }
@media (prefers-color-scheme: dark) {
  :root { --bg: #0a0a0b; --text: #eee; }
}
body { background: var(--bg); color: var(--text); }`, ""]]]
    ]],
    ["Bố cục", "Layout", [
      ["Flexbox và Grid", "Flexbox and Grid",
        "Flexbox xếp theo một chiều: thanh menu, hàng nút. Grid xếp theo hai chiều: khung trang, lưới thẻ. `auto-fit` với `minmax` cho lưới tự đổi số cột mà không cần media query.",
        "Flexbox lays out one dimension, such as menus and button rows. Grid handles two, such as page frames and card grids. `auto-fit` with `minmax` changes the column count without media queries.",
        [[`.menu { display: flex; justify-content: space-between; align-items: center; gap: 16px; }
.cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 24px;
}`, ""]]],
      ["Màn hình lớn nhỏ", "Large and small screens",
        "Viết cho điện thoại trước, rồi thêm media query cho màn hình rộng. `rem` theo cỡ chữ người dùng đặt, `px` thì không. Container query xét bề rộng của khối cha thay vì cả màn hình, hợp với thẻ đặt ở nhiều chỗ.",
        "Write for phones first, then add media queries for wide screens. `rem` follows the user's font size and `px` doesn't. A container query looks at the parent's width instead of the screen, which suits cards used in several places.",
        [[`.page { padding: 1rem; }
@media (min-width: 48rem) {
  .page { display: grid; grid-template-columns: 16rem 1fr; gap: 2rem; }
}

.slot { container-type: inline-size; }
@container (min-width: 25rem) {
  .card { display: flex; gap: 1rem; }
}`, ""]]],
      ["Chuyển động", "Motion",
        "`transition` làm mượt lúc đổi trạng thái. Nên chuyển động bằng `transform` và `opacity` vì trình duyệt không phải tính lại bố cục. Tôn trọng người đã tắt hiệu ứng trong hệ điều hành.",
        "`transition` smooths a change of state. Animate `transform` and `opacity`, since the browser doesn't have to redo the layout. Respect people who turned motion off in their system.",
        [[`.card { transition: transform 150ms ease-out; }
.card:hover { transform: translateY(-4px); }

@media (prefers-reduced-motion: reduce) {
  .card { transition: none; }
}`, ""]]]
    ]],
    ["Đọc code AI viết", "Reading AI-written code", [
      ["Layout vỡ khi chữ dài", "Layouts that break on long text",
        "AI thường thử với chữ ngắn. Phần tử con của flex mặc định không co nhỏ hơn nội dung, nên một tên file dài đẩy tràn cả trang. Thử với tên thật dài, danh sách rỗng và màn hình 375px.",
        "AI usually tries short text. A flex child won't shrink below its content by default, so one long file name overflows the page. Test with a very long name, an empty list and a 375px screen.",
        [[`.row { display: flex; gap: 12px; }
.row .name {
  flex: 1;
  min-width: 0;                /* the missing line */
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}`, ""]]],
      ["!important chồng nhau", "Stacked !important",
        "Thấy style không ăn, AI hay thêm `!important`. Lần sau muốn đổi lại phải thêm một cái nữa. Mở DevTools xem rule nào đang thắng, rồi hạ specificity của rule đó xuống.",
        "When a style doesn't apply, AI tends to add `!important`, and the next change needs another one. Open DevTools to see which rule wins, then lower that rule's specificity.",
        [[`/* an id beats any class, so the fix was forced */
#sidebar .link { color: gray; }
.link.active { color: teal !important; }

/* same weight or higher, no force needed */
.link { color: gray; }
.link.active { color: teal; }`, ""]]]
    ]]
];
