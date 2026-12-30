LESSONS["jquery"] = [
    ["Đọc và thay code jQuery", "Reading and replacing jQuery", [
      ["Chọn và sửa phần tử", "Selecting and changing elements",
        "`$()` trả về một tập phần tử và mọi lệnh áp dụng cho cả tập. Lệnh nối chuỗi được vì trả lại chính tập đó.",
        "`$()` returns a set and every method applies to the whole set. Methods chain because they return that set.",
        [[`$("#todos li.done").addClass("faded").find("button").prop("disabled", true);
$("#title").text(userInput);          // safe
$("#todos").append($("<li>").text(userInput));`, ""]]],
      ["Sự kiện và AJAX", "Events and AJAX",
        "Truyền selector vào `on` để bắt sự kiện của phần tử thêm sau. `$.ajax` trả về Promise nên dùng được với `await`.",
        "Pass a selector to `on` to catch events from elements added later. `$.ajax` returns a thenable, so `await` works.",
        [[`$("#todos").on("click", ".remove", function () {
  $(this).closest("li").remove();
});
const user = await $.getJSON("/api/users/1");`, ""]]],
      ["Chuyển sang DOM API", "Moving to the DOM API",
        "Trình duyệt hiện nay đã có sẵn hầu hết tính năng của jQuery. Khi bỏ jQuery thì đổi từng file, kiểm tra plugin còn phụ thuộc trước.",
        "Browsers now include most of what jQuery offers. When removing it, convert one file at a time and check which plugins still depend on it.",
        [[`// $(".tab").hide()
document.querySelectorAll(".tab").forEach((el) => { el.hidden = true; });
// $(el).toggleClass("on")
el.classList.toggle("on");
// $(form).serialize()
new URLSearchParams(new FormData(form)).toString();`, ""]]]
    ]]
];
