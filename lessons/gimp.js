LESSONS["gimp"] = [
    ["Dùng GIMP", "Using GIMP", [
      ["Thao tác hằng ngày", "Everyday actions",
        "Ctrl+S chỉ lưu XCF để giữ layer. Muốn ra PNG hay JPEG thì dùng Export. Ảnh JPEG không có kênh alpha, phải thêm vào layer thì xóa nền mới ra trong suốt.",
        "Ctrl+S only saves XCF, which keeps layers. Use Export for PNG or JPEG. A JPEG has no alpha channel, so add one to the layer before erasing the background to transparent.",
        [[`Ctrl+Shift+E   export as              /   search every command
Shift+B        bucket fill            O   colour picker
Shift+S        scale                  Shift+C  crop
Layer > Transparency > Add Alpha Channel`, "", "text"]]],
      ["Bộ lọc sửa lại được", "Filters you can edit later",
        "Từ bản 3, blur, curves hay drop shadow nằm lại trên layer. Bấm biểu tượng fx cạnh layer để đổi thông số, tắt tạm hoặc gộp hẳn. Bản 2.10 thì áp vào là mất ảnh gốc.",
        "Since version 3, blur, curves and drop shadow stay on the layer. Click the fx icon beside it to change values, switch one off or merge it. In 2.10, applying a filter changed the pixels for good.",
        [[`Layer "product"
  fx  Drop Shadow     X 0   Y 8   blur 16
  fx  Curves          brighter midtones
  -> hide, edit, reorder or merge at any time`, "", "text"]]],
      ["Python trong GIMP 3", "Python in GIMP 3",
        "Mở Filters > Development > Python-Fu > Python Console rồi gõ thử. Module `Gimp` có sẵn trong console. Bài viết cho bản 2.10 dùng `pdb.gimp_...` theo kiểu cũ nên không chạy được.",
        "Open Filters > Development > Python-Fu > Python Console and try it. The `Gimp` module is already loaded there. Guides for 2.10 use the old `pdb.gimp_...` style, which no longer works.",
        [[`image = Gimp.get_images()[0]
print(image.get_width(), image.get_height())

for layer in image.get_layers():
    print(layer.get_name(), layer.get_width(), layer.get_height())`, "", "python"]]]
    ]]
];
