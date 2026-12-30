LESSONS["sass"] = [
    ["Dùng Sass", "Using Sass", [
      ["Biến, lồng nhau, mixin", "Variables, nesting, mixins",
        "Biến Sass được thay lúc biên dịch, còn biến CSS đổi được lúc chạy. Lồng tối đa hai, ba tầng, sâu hơn sẽ làm specificity tăng và khó ghi đè.",
        "Sass variables are resolved at compile time, while CSS variables can change at runtime. Nest two or three levels at most; deeper nesting raises specificity and is hard to override.",
        [[`$gap: 16px;

@mixin card($padding: $gap) {
  padding: $padding;
  border: 1px solid #ddd;
}

.post {
  @include card;
  &:hover { border-color: #333; }
  .title { font-weight: 700; }
}`, ""]]],
      ["Module với @use", "Modules with @use",
        "`@use` nạp file theo namespace và chỉ nạp một lần. `@import` cũ đưa mọi thứ vào phạm vi toàn cục và đã bị Sass đánh dấu deprecated.",
        "`@use` loads a file once under a namespace. The old `@import` puts everything in the global scope and is deprecated by Sass.",
        [[`// _tokens.scss
$brand: #5a8f3c;

// main.scss
@use "tokens";
@use "sass:color";
.button { background: tokens.$brand; }
.button:hover { background: color.adjust(tokens.$brand, $lightness: -10%); }`, ""]]],
      ["Vòng lặp sinh class", "Generating classes",
        "`@each` duyệt map để sinh nhiều class cùng dạng. Kiểm tra kích thước file CSS đầu ra vì vòng lặp lồng nhau phình rất nhanh.",
        "`@each` walks a map to produce similar classes. Check the size of the compiled CSS, since nested loops grow quickly.",
        [[`$tones: (ok: #2e7d32, error: #c62828);

@each $name, $value in $tones {
  .badge-#{$name} { background: $value; }
}`, ""],
        [`sass --watch src/main.scss dist/main.css --style=compressed`, "", "sh"]]]
    ]]
];
