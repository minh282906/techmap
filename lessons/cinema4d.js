LESSONS["cinema4d"] = [
    ["Làm quen Cinema 4D", "Getting started with Cinema 4D", [
      ["Chuỗi việc thường gặp", "The usual workflow",
        "Từ cảnh 3D tới video cuối.",
        "From a 3D scene to the final video.",
        [[`1. Model or import objects
2. Put them under a Cloner (grid, radial, along a spline)
3. Add an effector (Random, Plain) and a field to control where it acts
4. Add materials and lights, then a camera
5. Render an image sequence, not one video file
6. Add text and sound in After Effects`, "", "text"]]],
      ["Viết script Python", "Scripting in Python",
        "Mở Script Manager rồi chạy. Ví dụ tạo 10 khối xếp hàng.",
        "Open the Script Manager and run it. This one lines up 10 cubes.",
        [[`import c4d


def main():
    doc.StartUndo()
    for i in range(10):
        cube = c4d.BaseObject(c4d.Ocube)
        cube.SetName(f"Cube {i + 1}")
        cube.SetAbsPos(c4d.Vector(i * 250, 0, 0))
        doc.InsertObject(cube)
        doc.AddUndo(c4d.UNDOTYPE_NEWOBJ, cube)
    doc.EndUndo()
    c4d.EventAdd()


if __name__ == "__main__":
    main()`, "", "python"]]],
      ["Đưa lên web", "Putting it on the web",
        "Xuất glTF rồi mở bằng Three.js. Giảm số đa giác, nén texture trước.",
        "Export glTF and open it with Three.js. Reduce polygons and compress textures first.",
        [[`File > Export > glTF (*.glb)

Before exporting:
- turn clones into instances or one merged mesh
- bake MoGraph animation into keyframes
- keep textures at 2048 px or smaller`, "", "text"]]]
    ]]
];
