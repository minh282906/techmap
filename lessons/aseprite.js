LESSONS["aseprite"] = [
    ["Dùng Aseprite", "Using Aseprite", [
      ["Phím hay dùng", "Useful keys",
        "Đủ để vẽ và làm hoạt họa.",
        "Enough to draw and animate.",
        [[`B        pencil
E        eraser
G        paint bucket
I        pick a colour
M        select
Tab      show or hide the timeline
Alt+N    new frame
F3       onion skin (see neighbouring frames)
Enter    play`, "", "text"]]],
      ["Xuất sprite sheet bằng lệnh", "Exporting from the command line",
        "`-b` là chạy không mở cửa sổ. File JSON ghi vị trí và thời gian từng khung.",
        "`-b` runs without a window. The JSON lists each frame's position and duration.",
        [[`aseprite -b hero.aseprite --list-tags \\
  --sheet hero.png --sheet-type packed \\
  --data hero.json --format json-array`, "", "sh"]]],
      ["Dùng trong Godot", "Using it in Godot",
        "Tắt lọc ảnh để giữ nét vuông, rồi đổi khung theo thời gian.",
        "Turn filtering off to keep hard edges, then change frames over time.",
        [[`# hero.gd, on a Sprite2D with Hframes set to the frame count
extends Sprite2D

const FPS := 8.0
var elapsed := 0.0

func _ready() -> void:
	texture_filter = CanvasItem.TEXTURE_FILTER_NEAREST

func _process(delta: float) -> void:
	elapsed += delta
	frame = int(elapsed * FPS) % hframes`, "", "text"]]]
    ]]
];
