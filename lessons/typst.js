LESSONS["typst"] = [
    ["Cơ bản", "Basics", [
      ["Tài liệu đầu tiên", "A first document",
        "Dấu `=` là tiêu đề, `*...*` là đậm, `_..._` là nghiêng. Dòng bắt đầu bằng `#set` đặt kiểu cho cả tài liệu. Tiếng Việt gõ được ngay, không cần cài thêm gói.",
        "`=` starts a heading, `*...*` is bold and `_..._` is italic. A line starting with `#set` sets a style for the whole document. Vietnamese works right away, with no extra package.",
        [[`#set page(paper: "a4", margin: 2.5cm)
#set text(lang: "vi", size: 12pt)
#set heading(numbering: "1.")

#align(center, text(17pt)[*Báo cáo thực tập*])
#outline()

= Giới thiệu
Chữ *đậm* và _nghiêng_.

- Ý thứ nhất
- Ý thứ hai`, "", "text"],
        [`typst compile report.typ   # creates report.pdf
typst watch report.typ     # rebuilds on every save`, "", "sh"]]],
      ["Công thức toán", "Maths",
        "Công thức đặt giữa hai dấu `$`. Có dấu cách ở hai đầu thì công thức đứng riêng một dòng. Tên hàm và ký hiệu không cần dấu `\\` như LaTeX, phân số chỉ cần gõ `/`.",
        "Maths goes between `$` signs. With a space at both ends, the formula gets its own line. Functions and symbols need no `\\` as in LaTeX, and a fraction is just `/`.",
        [[`#set math.equation(numbering: "(1)")

The mean is $macron(x) = 1/n sum_(i=1)^n x_i$.

$ sigma = sqrt(1/n sum_(i=1)^n (x_i - macron(x))^2) $ <std>

@std gives the standard deviation.`, "", "text"]]],
      ["Hình, tham chiếu, trích dẫn", "Figures, references, citations",
        "Đặt nhãn trong `<...>` ngay sau hình rồi gọi bằng `@`, số tự đúng khi thêm bớt hình. Trích dẫn cũng dùng `@`, đọc được luôn file `.bib` của LaTeX.",
        "Put a label in `<...>` right after the figure and refer to it with `@`; numbers stay right as figures come and go. Citations use `@` too, and LaTeX `.bib` files work as they are.",
        [[`#figure(
  image("loss.png", width: 80%),
  caption: [Training loss],
) <loss>

@loss follows the method of @vaswani2017.

#bibliography("refs.bib")`, "", "text"]]],
      ["Tạo tài liệu từ dữ liệu", "Documents from data",
        "Typst có sẵn biến, hàm, vòng lặp và đọc được JSON, CSV. Nhờ vậy một mẫu có thể in ra hàng loạt hóa đơn, chứng chỉ.",
        "Typst has variables, functions and loops built in, and reads JSON and CSV. One template can print a whole batch of invoices or certificates.",
        [[`#let items = json("items.json")
#let total = items.map(i => i.price).sum()

#table(
  columns: 2,
  [*Item*], [*Price*],
  ..items.map(i => (i.name, str(i.price))).flatten(),
)

Total: #total`, "", "text"],
        [`[
  { "name": "Keyboard", "price": 45 },
  { "name": "Mouse", "price": 20 }
]`, "", "json"]]]
    ]]
];
