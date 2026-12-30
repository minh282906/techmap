LESSONS["blender"] = [
    ["Dùng Blender", "Using Blender", [
      ["Phím và chế độ", "Keys and modes",
        "Object Mode xử lý cả vật, Edit Mode sửa đỉnh, cạnh, mặt. Gõ trục và số ngay sau lệnh, ví dụ `G X 2` dời 2 mét theo trục X.",
        "Object Mode handles whole objects and Edit Mode vertices, edges and faces. Type an axis and a number after a command: `G X 2` moves 2 metres along X.",
        [[`G R S        move, rotate, scale       Tab       toggle Edit Mode
E  I         extrude, inset            Ctrl+B    bevel
Shift+D      duplicate                 Ctrl+A    apply transforms
Numpad 1 3 7 front, right, top view    F12       render`, "", "text"]]],
      ["Đưa vào web và game", "Exporting to web and games",
        "Áp dụng scale trước khi xuất, nếu không vật thể sai tỉ lệ trong engine. glTF hợp cho web và Godot, FBX thường dùng cho Unity và Unreal. Giảm số mặt và kích thước texture trước.",
        "Apply scale before exporting or objects come out the wrong size. glTF suits the web and Godot, while FBX is common for Unity and Unreal. Reduce polygons and texture sizes first.",
        [[`Ctrl+A  ->  All Transforms
File  ->  Export  ->  glTF 2.0 (.glb)
  Apply Modifiers: on
  Compression: on`, "", "text"]]],
      ["Script Python", "Python scripting",
        "Mọi thao tác đều gọi được bằng `bpy`. Chạy ở chế độ nền để xuất hoặc render hàng loạt.",
        "Every operation is available through `bpy`. Run in background mode to export or render in bulk.",
        [[`import bpy

for obj in bpy.context.scene.objects:
    if obj.type == "MESH":
        bpy.ops.object.select_all(action="DESELECT")
        obj.select_set(True)
        bpy.ops.export_scene.gltf(filepath=f"//{obj.name}.glb", use_selection=True)`, ""],
        [`blender --background scene.blend --python export.py
blender -b scene.blend -o //frame_#### -F PNG -s 1 -e 120 -a`, "", "sh"]]]
    ]]
];
