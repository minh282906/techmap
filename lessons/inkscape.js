LESSONS["inkscape"] = [
    ["Dùng Inkscape", "Using Inkscape", [
      ["Dựng icon", "Building an icon",
        "Đặt trang 24 x 24, bật lưới 1 pixel rồi ghép từ hình cơ bản. Muốn cộng trừ hình thì chọn cả hai, hình nằm trên là hình đem đi cắt. Xong thì đổi stroke thành path nếu cần nét không đổi khi phóng.",
        "Set a 24 x 24 page with a 1-pixel grid, then combine basic shapes. To add or subtract, select both; the upper shape does the cutting. Convert strokes to paths if the line must scale with the icon.",
        [[`Ctrl + +         union               N              edit nodes
Ctrl + -         difference          B              pen
Ctrl + *         intersection        Ctrl+Shift+C   object to path
Ctrl+Shift+X     XML editor          Ctrl+Alt+C     stroke to path`, "", "text"]]],
      ["Xuất bằng dòng lệnh", "Command-line export",
        "Một file SVG xuất ra đủ các cỡ PNG mà không phải mở giao diện. Hợp để làm icon app hoặc chạy trong CI.",
        "Turn one SVG into every PNG size without opening the interface. Handy for app icons or in CI.",
        [[`for size in 48 96 192 512; do
  inkscape logo.svg --export-width=$size --export-filename=icon-$size.png
done

# SVG gọn, chữ thành path, khung khít hình
inkscape logo.svg --export-plain-svg --export-text-to-path \\
  --export-area-drawing --export-filename=logo-web.svg`, "", "sh"]]],
      ["Dọn SVG bằng Python", "Cleaning SVG with Python",
        "File lưu kiểu Inkscape SVG kèm dữ liệu của riêng phần mềm. SVG là XML nên vài dòng Python là đếm và bỏ được phần thừa.",
        "Files saved as Inkscape SVG carry the app's own data. SVG is XML, so a few lines of Python can count and remove the extras.",
        [[`import xml.etree.ElementTree as ET

svg = '''<svg xmlns="http://www.w3.org/2000/svg"
  xmlns:inkscape="http://www.inkscape.org/namespaces/inkscape"
  viewBox="0 0 24 24" inkscape:version="1.4">
  <path d="M4 12h16" inkscape:label="gach"/></svg>'''

ET.register_namespace("", "http://www.w3.org/2000/svg")
root = ET.fromstring(svg)
removed = 0
for el in root.iter():
    for key in [k for k in el.attrib if "inkscape" in k]:
        del el.attrib[key]
        removed += 1
print("Đã bỏ", removed, "thuộc tính")
print(ET.tostring(root, encoding="unicode"))`, "Đã bỏ 2 thuộc tính\n<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\">\n  <path d=\"M4 12h16\" /></svg>", "python"]]]
    ]]
];
