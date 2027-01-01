LESSONS["jetson"] = [
    ["Dùng Jetson", "Using Jetson", [
      ["Kiểm tra máy", "Checking the machine",
        "`tegrastats` in ra mức dùng CPU, GPU, RAM và nhiệt độ.",
        "`tegrastats` prints CPU, GPU, RAM use and temperature.",
        [[`cat /etc/nv_tegra_release
sudo tegrastats`, "", "sh"]]],
      ["Nhận diện vật thể từ camera", "Detecting objects from a camera",
        "Ví dụ với YOLO của Ultralytics. Lần đầu xuất model sang TensorRT mất vài phút.",
        "An example with Ultralytics YOLO. Exporting to TensorRT takes a few minutes the first time.",
        [[`from ultralytics import YOLO

YOLO("yolo11n.pt").export(format="engine", half=True)
model = YOLO("yolo11n.engine")
for r in model.predict(source=0, stream=True):
    print([model.names[int(c)] for c in r.boxes.cls])`, "", "python"]]],
      ["Chọn bản nào", "Choosing a model",
        "Số liệu theo trang NVIDIA, bản cao hơn thì giá cũng cao hơn nhiều.",
        "Figures from NVIDIA's site. Higher models cost much more.",
        [[`Orin Nano   up to 67 TOPS    learning, one camera
Orin NX     up to 157 TOPS   drones, several cameras
AGX Orin    up to 275 TOPS   robots, vehicles
AGX Thor    2070 FP4 TFLOPS  humanoid robots, large models`, "", "text"]]]
    ]]
];
