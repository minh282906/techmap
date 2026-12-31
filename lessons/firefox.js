LESSONS["firefox"] = [
    ["Làm web cho Gecko", "Developing for Gecko", [
      ["Công cụ riêng", "Distinctive tools",
        "Inspector của Firefox vẽ rõ lưới Grid, Flexbox và cho biết vì sao một khai báo CSS không có tác dụng. Tab Fonts và Accessibility cũng chi tiết hơn.",
        "Firefox's Inspector draws Grid and Flexbox clearly and explains why a CSS declaration has no effect. Its Fonts and Accessibility panels are detailed too.",
        [[`Ctrl+Shift+C   pick an element     Ctrl+Shift+M   responsive mode
Ctrl+Shift+K   console             about:debugging   extensions, workers, phones`, "", "text"]]],
      ["Kiểm tra tương thích", "Compatibility checks",
        "Firefox dùng engine Gecko nên lộ ra những đoạn code chỉ chạy trên Chromium. Kiểm tra tính năng thay vì kiểm tra tên trình duyệt.",
        "Firefox runs on Gecko, so it exposes code that works only in Chromium. Detect features, not browser names.",
        [[`@supports (animation-timeline: scroll()) {
  .bar { animation: grow linear; animation-timeline: scroll(); }
}`, ""],
        [`if ("startViewTransition" in document) document.startViewTransition(update);
else update();`, ""]]],
      ["Extension", "Extensions",
        "API dùng tên `browser` và trả về Promise. `web-ext` chạy thử, kiểm tra và đóng gói. Mọi extension phải được Mozilla ký mới cài được trên bản thường.",
        "The API uses the `browser` name and returns Promises. `web-ext` runs, lints and packages. Mozilla must sign every extension before regular Firefox will install it.",
        [[`npx web-ext run
npx web-ext lint
npx web-ext build`, "", "sh"]]]
    ]]
];
