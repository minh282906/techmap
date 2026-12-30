LESSONS["tailwind"] = [
    ["Dùng Tailwind", "Using Tailwind", [
      ["Utility và biến thể", "Utilities and variants",
        "Mỗi class là một khai báo CSS. Tiền tố như `hover:`, `md:`, `dark:` đặt điều kiện. Viết cho điện thoại trước, `md:` nghĩa là từ 768px trở lên.",
        "Each class is one CSS declaration. Prefixes such as `hover:`, `md:` and `dark:` add conditions. Write for phones first: `md:` means 768px and wider.",
        [[`<div class="grid gap-4 p-4 md:grid-cols-3">
  <a class="rounded border p-4 hover:bg-gray-100 dark:hover:bg-gray-800" href="/docs">Docs</a>
</div>`, ""]]],
      ["Cấu hình bằng CSS", "Configuring in CSS",
        "Từ bản 4, cấu hình nằm ngay trong file CSS. Biến khai báo trong `@theme` sinh ra class tương ứng, ví dụ `--color-brand` cho ra `bg-brand`, `text-brand`.",
        "Since version 4, configuration lives in the CSS file. Variables in `@theme` generate matching classes: `--color-brand` gives you `bg-brand` and `text-brand`.",
        [[`@import "tailwindcss";

@theme {
  --color-brand: #5a8f3c;
  --font-sans: "Inter", sans-serif;
}`, ""]]],
      ["Tên class phải viết đủ", "Write class names in full",
        "Tailwind quét mã nguồn dưới dạng text, nên tên class ghép chuỗi sẽ không được sinh ra. Dùng bảng ánh xạ. Đoạn lặp nhiều thì tách thành component thay vì gom bằng `@apply`.",
        "Tailwind scans source as plain text, so concatenated class names are never generated. Use a lookup table. Extract repeated markup into components rather than reaching for `@apply`.",
        [[`// not generated: \`bg-\${color}-500\`
const tone = { ok: "bg-green-500", error: "bg-red-500" };
const Badge = ({ kind, children }) => <span className={\`px-2 \${tone[kind]}\`}>{children}</span>;`, ""]]]
    ]]
];
