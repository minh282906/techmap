LESSONS["svg"] = [
    ["Vẽ bằng SVG", "Drawing with SVG", [
      ["Hình đầu tiên", "A first image",
        "`viewBox` là khung tọa độ bên trong: ở đây rộng 100, cao 60. Gốc nằm ở góc trên trái, `y` tăng dần xuống dưới. Hình viết sau đè lên hình trước.",
        "`viewBox` is the coordinate frame inside: here 100 wide and 60 high. The origin is top left and `y` grows downwards. Later shapes cover earlier ones.",
        [["<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 60\" width=\"300\">\n  <rect width=\"100\" height=\"60\" rx=\"8\" fill=\"navy\"/>\n  <circle cx=\"50\" cy=\"30\" r=\"18\" fill=\"gold\"/>\n  <text x=\"50\" y=\"34\" text-anchor=\"middle\" font-size=\"12\">Hi</text>\n</svg>", ""]]],
      ["Đường nét bằng path", "Lines with path",
        "`M` đặt bút, `L` kẻ thẳng tới, `Q` vẽ cong, `Z` khép hình. Chữ hoa là tọa độ thật, chữ thường là tính từ điểm đang đứng.",
        "`M` places the pen, `L` draws a straight line, `Q` draws a curve and `Z` closes the shape. Capitals use absolute coordinates; lowercase is relative to the current point.",
        [["<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 60\">\n  <path d=\"M10 50 L40 10 Q60 0 90 50\"\n        fill=\"none\" stroke=\"crimson\" stroke-width=\"4\"/>\n</svg>", ""]]],
      ["Icon ăn theo màu chữ", "Icons that follow the text colour",
        "`currentColor` lấy màu chữ xung quanh, nên rê chuột đổi màu chữ thì icon đổi theo. Icon đứng một mình trong nút thì nút cần `aria-label` cho trình đọc màn hình.",
        "`currentColor` takes the surrounding text colour, so the icon changes along with the text on hover. If the icon is alone in a button, give the button an `aria-label` for screen readers.",
        [["<button class=\"ok\" aria-label=\"Save\">\n  <svg viewBox=\"0 0 24 24\" width=\"24\" aria-hidden=\"true\">\n    <path d=\"M4 12l5 5L20 6\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\"/>\n  </svg>\n</button>\n<style>\n  .ok { color: gray; }\n  .ok:hover { color: green; }\n</style>", ""]]],
      ["Vẽ biểu đồ từ dữ liệu", "Drawing a chart from data",
        "SVG là chữ nên code nào cũng tạo ra được. Vì `y` hướng xuống, cột cao 30 trong khung cao 40 phải bắt đầu từ `y = 10`.",
        "SVG is text, so any code can produce it. Because `y` points down, a bar 30 high in a frame 40 high has to start at `y = 10`.",
        [["sales = [12, 30, 21]\nbars = \"\".join(\n    f'<rect x=\"{i * 20}\" y=\"{40 - v}\" width=\"15\" height=\"{v}\"/>'\n    for i, v in enumerate(sales)\n)\nprint(f'<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 55 40\">{bars}</svg>')", "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 55 40\"><rect x=\"0\" y=\"28\" width=\"15\" height=\"12\"/><rect x=\"20\" y=\"10\" width=\"15\" height=\"30\"/><rect x=\"40\" y=\"19\" width=\"15\" height=\"21\"/></svg>"]]]
    ]]
];
