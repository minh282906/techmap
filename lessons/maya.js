LESSONS["maya"] = [
    ["Dùng Maya", "Using Maya", [
      ["Phím và di chuyển", "Keys and navigation",
        "Giữ Alt cùng ba nút chuột để xoay, dời, phóng khung nhìn. Giữ Space mở menu nhanh. Phím 1 và 3 chuyển qua lại giữa lưới gốc và bản xem mịn, không làm thay đổi model.",
        "Hold Alt with the three mouse buttons to orbit, pan and zoom. Hold Space for the quick menu. Keys 1 and 3 switch between the base mesh and a smooth preview without changing the model.",
        [[`W E R    move, rotate, scale       Q       select
F        frame the selection       G       repeat last command
1  3     base mesh, smooth view    S       set a keyframe
F8       object / component mode   Ctrl+D  duplicate`, "", "text"]]],
      ["Dựng cảnh bằng Python", "Building a scene in Python",
        "Mọi thao tác đều có lệnh trong `maya.cmds`. Bật Script Editor rồi thao tác bằng tay, Maya in ra lệnh MEL tương ứng, đọc theo đó mà viết lại bằng Python.",
        "Every action has a command in `maya.cmds`. Open the Script Editor and work by hand: Maya prints the matching MEL, which you can rewrite in Python.",
        [[`from maya import cmds

for i in range(5):
    box = cmds.polyCube(name=f"cot_{i}", height=1 + i)[0]
    cmds.move(i * 2, (1 + i) / 2, 0, box)

cmds.group(cmds.ls("cot_*", type="transform"), name="hang_cot")`, "", "python"]]],
      ["Giao model cho game", "Delivering models to a game",
        "Trước khi xuất: đưa transform về 0, xóa history, kiểm tra hướng mặt. Rig thì đừng xóa cả history của skin, chỉ xóa phần không liên quan tới biến dạng.",
        "Before exporting, zero the transforms, delete history and check face directions. On a rig, don't delete the skinning history; remove only non-deformer history.",
        [[`from maya import cmds, mel

cmds.loadPlugin("fbxmaya", quiet=True)
for obj in cmds.ls(selection=True):
    cmds.makeIdentity(obj, apply=True, translate=True, rotate=True, scale=True)
    cmds.delete(obj, constructionHistory=True)

mel.eval('FBXExport -f "D:/game/hang_cot.fbx" -s')   # -s: selection only`, "", "python"]]]
    ]]
];
