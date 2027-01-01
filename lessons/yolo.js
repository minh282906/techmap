LESSONS["yolo"] = [
    ["Dùng Ultralytics", "Using Ultralytics", [
      ["Nhận diện trong ảnh", "Detecting in an image",
        "Lần đầu chạy sẽ tự tải file model. Chữ `n` là bản nhỏ nhất.",
        "The first run downloads the model file. The `n` means the smallest size.",
        [[`from ultralytics import YOLO

model = YOLO("yolo26n.pt")
result = model("street.jpg")[0]

for box in result.boxes:
    name = model.names[int(box.cls)]
    print(name, round(float(box.conf), 2), box.xyxy[0].tolist())

result.save("street-boxes.jpg")`, "", "python"]]],
      ["Theo dõi vật trong video", "Tracking objects in video",
        "Mỗi vật giữ một số `id` qua các khung hình. `stream=True` để không đầy RAM.",
        "Each object keeps one `id` across frames. `stream=True` keeps memory use low.",
        [[`from ultralytics import YOLO

model = YOLO("yolo26n.pt")
seen = set()
for result in model.track("road.mp4", stream=True, classes=[2]):
    if result.boxes.id is not None:
        seen.update(result.boxes.id.int().tolist())
print("Cars:", len(seen))`, "", "python"]]],
      ["Dạy bằng ảnh của bạn", "Training on your own images",
        "Mỗi ảnh đi kèm file chữ ghi khung và loại. File yaml chỉ chỗ để ảnh.",
        "Each image has a text file with its boxes and classes. The yaml file says where the images are.",
        [[`path: datasets/bottles
train: images/train
val: images/val
names:
  0: bottle
  1: broken`, "", "yaml"],
        [`yolo detect train model=yolo26n.pt data=bottles.yaml epochs=50 imgsz=640
yolo export model=runs/detect/train/weights/best.pt format=onnx`, "", "sh"]]]
    ]]
];
