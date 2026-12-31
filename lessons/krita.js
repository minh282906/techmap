LESSONS["krita"] = [
    ["Dùng Krita", "Using Krita", [
      ["Phím khi vẽ", "Keys while painting",
        "Tay trái ở bàn phím, tay phải cầm bút. Lật gương bức vẽ thường xuyên để thấy chỗ lệch mà mắt đã quen. Nét run thì bật Stabilizer trong Tool Options.",
        "Keep the left hand on the keyboard and the pen in the right. Mirror the view often to spot lopsided parts your eyes have got used to. If lines shake, turn on the Stabilizer in Tool Options.",
        [[`B            brush                 E        eraser mode on/off
Shift+drag   brush size            M        mirror the view
Ctrl+click   pick a colour         4  6  5  rotate, reset rotation
Right-click  brush and colour palette`, "", "text"]]],
      ["Texture lặp liền mạch", "Seamless textures",
        "Bật Wrap Around Mode (phím W): vẽ tràn mép phải thì nét hiện tiếp ở mép trái, nên texture lát kín mặt đất hay tường không lộ đường nối.",
        "Turn on Wrap Around Mode (W): a stroke leaving the right edge continues on the left, so the texture tiles across ground or walls with no visible seam.",
        [[`1. New image: 1024 x 1024
2. Press W: the canvas repeats in every direction
3. Paint across the edges, zoom out to look for patterns
4. Export PNG, set the texture to Repeat in the engine`, "", "text"]]],
      ["Dòng lệnh và Python", "Command line and Python",
        "Xuất file không cần mở giao diện, kể cả hoạt hình ra từng khung để làm sprite. Script Python chạy trong Tools > Scripts > Scripter.",
        "Export files without the interface, including animation frames for sprites. Python scripts run in Tools > Scripts > Scripter.",
        [[`krita nhan-vat.kra --export --export-filename nhan-vat.png
krita --export-sequence --export-filename chay.png chay.kra`, "", "sh"],
        [`from krita import Krita

doc = Krita.instance().activeDocument()
print(doc.width(), doc.height())
for node in doc.topLevelNodes():
    print(node.name(), node.type(), node.visible())`, "", "python"]]]
    ]]
];
