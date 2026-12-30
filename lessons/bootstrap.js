LESSONS["bootstrap"] = [
    ["Dùng Bootstrap", "Using Bootstrap", [
      ["Lưới 12 cột", "The 12-column grid",
        "`row` chia 12 phần, `col-md-4` chiếm 4 phần từ breakpoint `md`. Dưới mức đó cột tự xếp dọc.",
        "A `row` has 12 parts and `col-md-4` takes 4 of them from the `md` breakpoint up. Below that, columns stack.",
        [[`<div class="container">
  <div class="row g-3">
    <div class="col-12 col-md-8">Content</div>
    <div class="col-12 col-md-4">Sidebar</div>
  </div>
</div>`, ""]]],
      ["Component có JavaScript", "Components with JavaScript",
        "Modal, dropdown, collapse điều khiển bằng thuộc tính `data-bs-*`, không cần viết JavaScript. Nhớ nạp `bootstrap.bundle.min.js`, bản này đã gồm Popper.",
        "Modals, dropdowns and collapses are driven by `data-bs-*` attributes with no JavaScript of your own. Load `bootstrap.bundle.min.js`, which already includes Popper.",
        [[`<button class="btn btn-primary" data-bs-toggle="modal" data-bs-target="#confirm">Delete</button>
<div class="modal fade" id="confirm" tabindex="-1">
  <div class="modal-dialog"><div class="modal-content p-3">Are you sure?</div></div>
</div>`, ""]]],
      ["Đổi giao diện qua biến Sass", "Theming through Sass variables",
        "Ghi đè biến trước khi nạp Bootstrap. Chỉ nạp phần cần dùng để giảm CSS.",
        "Override variables before loading Bootstrap. Import only the parts you use to cut the CSS size.",
        [[`$primary: #5a8f3c;
$border-radius: 0;
@import "bootstrap/scss/bootstrap";`, ""]]]
    ]]
];
