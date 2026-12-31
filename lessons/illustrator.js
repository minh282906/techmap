LESSONS["illustrator"] = [
    ["Dùng Illustrator", "Using Illustrator", [
      ["Path và ghép hình", "Paths and combining shapes",
        "Phần lớn logo dựng từ hình tròn, hình chữ nhật rồi ghép cắt, ít khi vẽ tay từ đầu. Shape Builder: kéo qua các vùng để gộp, giữ Alt để xóa vùng.",
        "Most logos are built from circles and rectangles joined and cut, rarely drawn freehand. With Shape Builder, drag across areas to merge them and hold Alt to remove one.",
        [[`P  pen             Shift+M        shape builder
A  direct select   Ctrl+J         join open paths
V  select          Ctrl+7         clipping mask
Ctrl+8  compound path (holes)     Ctrl+Shift+O  text to outlines`, "", "text"]]],
      ["Xuất SVG gọn cho web", "Clean SVG for the web",
        "Trước khi xuất, chuyển chữ thành outline và để artboard khít hình. Sau đó bỏ `width`, `height` cố định, đổi màu thành `currentColor` để icon ăn theo màu chữ trong CSS.",
        "Before exporting, outline the text and fit the artboard to the drawing. Then drop fixed `width` and `height`, and change colours to `currentColor` so the icon follows the CSS text colour.",
        [[`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
  <circle cx="11" cy="11" r="7"/>
  <path d="M16 16l5 5"/>
</svg>`, "", "html"]]],
      ["Xuất hàng loạt bằng script", "Batch export with a script",
        "Illustrator chạy script `.jsx` viết bằng ExtendScript, bản JavaScript cũ chỉ có `var`. Script này xuất mỗi artboard thành một file SVG, mở bằng File > Scripts > Other Script.",
        "Illustrator runs `.jsx` scripts in ExtendScript, an old JavaScript with only `var`. This one exports every artboard to its own SVG. Open it with File > Scripts > Other Script.",
        [[`var doc = app.activeDocument;
var folder = Folder.selectDialog("Chọn thư mục lưu SVG");

if (folder) {
  var options = new ExportOptionsSVG();
  options.fontType = SVGFontType.OUTLINEFONT;
  options.saveMultipleArtboards = true;
  options.artboardRange = "1-" + doc.artboards.length;
  doc.exportFile(new File(folder + "/icon.svg"), ExportType.SVG, options);
}`, "", "js"]]]
    ]]
];
