LESSONS["canva"] = [
    ["Dùng Canva", "Using Canva", [
      ["Sửa mẫu cho ra chất riêng", "Making a template your own",
        "Giữ bố cục, thay phần còn lại: tối đa hai font, ba màu của thương hiệu, ảnh tự chụp. Bớt các hình trang trí trước, vì chúng là thứ khiến ai cũng nhận ra mẫu có sẵn.",
        "Keep the layout and change the rest: at most two fonts, three brand colours and your own photos. Remove decorations first, as they are what give a template away.",
        [[`T  text         R  rectangle      Ctrl+D   duplicate
L  line         C  circle         Ctrl+G   group
Alt+drag  copy an element         Shift    select several`, "", "text"]]],
      ["Chọn định dạng khi tải về", "Choosing a download format",
        "Chọn theo nơi sẽ dùng. Ảnh chụp lưu PNG nặng gấp nhiều lần JPG, còn chữ và nét mảnh lưu JPG dễ bị nhòe.",
        "Choose by where it will be used. Photos saved as PNG are many times heavier than JPG, while text and thin lines smudge in JPG.",
        [[`Social post with text    PNG
Photo-heavy banner       JPG
Printed poster           PDF Print, with bleed and crop marks
Slides to edit later     PPTX
Logo                     SVG (paid plan)`, "", "text"]]],
      ["Xuất file bằng API", "Exporting through the API",
        "Connect API tạo một việc xuất file rồi trả về mã, app hỏi lại theo mã đó tới khi xong mới có link tải. Token lấy qua OAuth, để ở server chứ đừng đưa vào code trình duyệt.",
        "The Connect API creates an export job and returns an ID. Your app checks that ID until it finishes and provides download links. Tokens come from OAuth and belong on the server, never in browser code.",
        [[`curl -X POST https://api.canva.com/rest/v1/exports \\
  -H "Authorization: Bearer $CANVA_TOKEN" \\
  -H "Content-Type: application/json" \\
  -d '{"design_id": "'"$DESIGN_ID"'", "format": {"type": "png"}}'

curl -H "Authorization: Bearer $CANVA_TOKEN" \\
  "https://api.canva.com/rest/v1/exports/$EXPORT_ID"`, "", "sh"]]]
    ]]
];
