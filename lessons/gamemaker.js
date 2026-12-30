LESSONS["gamemaker"] = [
    ["Dùng GameMaker", "Using GameMaker", [
      ["Object và event", "Objects and events",
        "Object có các event: Create chạy một lần, Step chạy mỗi khung hình, Draw để vẽ. Instance là bản sao của object đặt trong room.",
        "Objects have events: Create runs once, Step runs every frame and Draw renders. An instance is a copy of an object placed in a room.",
        [[`// Create
spd = 4;
hp = 3;

// Step
var h = keyboard_check(vk_right) - keyboard_check(vk_left);
var v = keyboard_check(vk_down) - keyboard_check(vk_up);
if (!place_meeting(x + h * spd, y, obj_wall)) x += h * spd;
if (!place_meeting(x, y + v * spd, obj_wall)) y += v * spd;`, ""]]],
      ["Tạo instance và gọi giữa các object", "Creating and reaching instances",
        "`with` chạy code trong ngữ cảnh của mọi instance thuộc một object. `other` là instance đang va chạm hoặc instance gọi.",
        "`with` runs code in the context of every instance of an object. `other` is the colliding or calling instance.",
        [[`var b = instance_create_layer(x, y, "Instances", obj_bullet);
b.direction = point_direction(x, y, mouse_x, mouse_y);
b.speed = 8;

with (obj_enemy) {
    if (point_distance(x, y, other.x, other.y) < 64) hp -= 1;
}`, ""]]],
      ["Lưu game", "Saving",
        "Gom dữ liệu vào struct, đổi thành JSON rồi ghi ra file.",
        "Collect data in a struct, turn it into JSON and write it to a file.",
        [[`var data = { level: global.level, hp: obj_player.hp };
var file = file_text_open_write("save.json");
file_text_write_string(file, json_stringify(data));
file_text_close(file);`, ""]]]
    ]]
];
