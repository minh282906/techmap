LESSONS["firefox-browser"] = [
    ["Firefox cho người làm web", "Firefox for web developers", [
      ["Chạy thử tiện ích", "Trying out an extension",
        "Lệnh này mở Firefox sạch, nạp tiện ích trong thư mục hiện tại và tự nạp lại khi bạn sửa.",
        "This opens a clean Firefox, loads the extension in the current folder and reloads it as you edit.",
        [[`npx web-ext lint
npx web-ext run --url https://example.com
npx web-ext build`, "", "sh"]]],
      ["Viết CSS có phòng hờ", "CSS with a fallback",
        "Nhân nào chưa hiểu thì bỏ qua khối @supports, trang vẫn dùng được.",
        "Engines that don't understand it skip the @supports block and the page still works.",
        [[`.card { background: #1b1d22; }

@supports (backdrop-filter: blur(8px)) {
  .card {
    background: rgb(27 29 34 / 60%);
    backdrop-filter: blur(8px);
  }
}`, "", "css"]]]
    ]]
];
