LESSONS["godot"] = [
    ["Dùng Godot", "Using Godot", [
      ["Node và scene", "Nodes and scenes",
        "Game là cây node, mỗi scene là một cây con dùng lại được. `_physics_process` dành cho di chuyển, `move_and_slide` tự xử lý va chạm.",
        "A game is a tree of nodes, and each scene is a reusable subtree. Use `_physics_process` for movement; `move_and_slide` handles collisions.",
        [[`extends CharacterBody2D

@export var speed := 200.0
@export var jump := -400.0

func _physics_process(delta: float) -> void:
	if not is_on_floor():
		velocity += get_gravity() * delta
	if Input.is_action_just_pressed("ui_accept") and is_on_floor():
		velocity.y = jump
	velocity.x = Input.get_axis("ui_left", "ui_right") * speed
	move_and_slide()`, ""]]],
      ["Signal", "Signals",
        "Node con báo lên bằng signal, node cha gọi xuống bằng hàm. Cách này giúp scene con không phải biết ai đang dùng nó.",
        "Children report up with signals, and parents call down with functions. That way a scene doesn't need to know who uses it.",
        [[`# coin.gd
extends Area2D
signal collected(value: int)

func _on_body_entered(body: Node2D) -> void:
	collected.emit(10)
	queue_free()

# level.gd
func _ready() -> void:
	for coin in $Coins.get_children():
		coin.collected.connect(func(v): score += v)`, ""]]],
      ["Tạo scene lúc chạy và xuất bản", "Spawning scenes and exporting",
        "`preload` nạp scene lúc biên dịch, `instantiate` tạo bản sao. Xuất bản cần tải export template và tạo preset trong editor trước.",
        "`preload` loads a scene at compile time and `instantiate` makes a copy. Exporting needs export templates and a preset created in the editor first.",
        [[`const Bullet := preload("res://bullet.tscn")

func shoot() -> void:
	var b := Bullet.instantiate()
	b.global_position = $Muzzle.global_position
	get_tree().current_scene.add_child(b)`, ""],
        [`godot --headless --export-release "Web" build/index.html`, "", "sh"]]]
    ]]
];
