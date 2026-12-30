LESSONS["opencv"] = [
    ["Ảnh", "Images", [
      ["Ảnh là mảng NumPy", "Images are NumPy arrays",
        "Ảnh màu là mảng `(cao, rộng, 3)` kiểu `uint8`. OpenCV xếp kênh theo thứ tự BGR, còn matplotlib, PIL và model thường dùng RGB, quên đổi là màu bị sai. Tọa độ mảng là `[y, x]` nhưng hàm vẽ nhận `(x, y)`.",
        "A colour image is a `(height, width, 3)` array of `uint8`. OpenCV orders channels as BGR while matplotlib, PIL and most models use RGB; forget to convert and colours come out wrong. Arrays index as `[y, x]` but drawing functions take `(x, y)`.",
        [[`import cv2
import numpy as np

img = np.zeros((100, 200, 3), dtype=np.uint8)
cv2.rectangle(img, (20, 30), (80, 70), (0, 0, 255), thickness=-1)
print(img.shape, img[50, 40], img[5, 5])
print(cv2.cvtColor(img, cv2.COLOR_BGR2RGB)[50, 40])
print(cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)[50, 40])`, `(100, 200, 3) [  0   0 255] [0 0 0]
[255   0   0]
76`]]],
      ["Đọc, ghi, đổi kích thước", "Reading, writing, resizing",
        "`imread` trả về `None` khi sai đường dẫn chứ không báo lỗi, nên phải kiểm tra. Thu nhỏ dùng `INTER_AREA`, phóng to dùng `INTER_CUBIC`. Trên Windows, đường dẫn có dấu có thể đọc không được.",
        "`imread` returns `None` for a bad path rather than raising, so check it. Shrink with `INTER_AREA` and enlarge with `INTER_CUBIC`. On Windows, paths with accents may fail to load.",
        [[`import cv2, os, tempfile
import numpy as np

path = os.path.join(tempfile.mkdtemp(), "a.png")
cv2.imwrite(path, np.full((60, 120, 3), 200, np.uint8))
img = cv2.imread(path)
if img is None:
    raise FileNotFoundError(path)
small = cv2.resize(img, (60, 30), interpolation=cv2.INTER_AREA)   # (width, height)
print(img.shape, small.shape, img[10:20, 30:50].shape)
ok, data = cv2.imencode(".jpg", img)
print(ok, data.dtype)`, `(60, 120, 3) (30, 60, 3) (10, 20, 3)
True uint8`]]],
      ["Không gian màu", "Colour spaces",
        "Muốn tìm theo màu thì đổi sang HSV, vì tông màu (H) tách khỏi độ sáng. Trong OpenCV, H chạy từ 0 đến 179. Màu đỏ nằm ở cả hai đầu thang.",
        "To find things by colour convert to HSV, where hue (H) is separate from brightness. In OpenCV, H runs from 0 to 179. Red sits at both ends of the scale.",
        [[`import cv2
import numpy as np

img = np.zeros((50, 100, 3), np.uint8)
img[:, :50] = (0, 200, 0)
img[:, 50:] = (200, 0, 0)
hsv = cv2.cvtColor(img, cv2.COLOR_BGR2HSV)
mask = cv2.inRange(hsv, (40, 80, 80), (80, 255, 255))
print(hsv[0, 0], cv2.countNonZero(mask))`, `[ 60 255 200] 2500`]]]
    ]],
    ["Xử lý ảnh", "Processing", [
      ["Lọc và phân ngưỡng", "Filtering and thresholding",
        "Làm mờ để giảm nhiễu trước khi phân ngưỡng. Otsu tự chọn ngưỡng, `adaptiveThreshold` hợp khi ánh sáng không đều.",
        "Blur to reduce noise before thresholding. Otsu picks the threshold itself, and `adaptiveThreshold` suits uneven lighting.",
        [[`import cv2
import numpy as np

rng = np.random.default_rng(0)
gray = np.full((100, 100), 60, np.uint8)
gray[30:70, 30:70] = 180
noisy = cv2.add(gray, rng.integers(0, 40, gray.shape, dtype=np.uint8))
blur = cv2.GaussianBlur(noisy, (5, 5), 0)
level, binary = cv2.threshold(blur, 0, 255, cv2.THRESH_BINARY + cv2.THRESH_OTSU)
print(80 < level < 200, np.unique(binary), binary[50, 50], binary[5, 5])`, `True [  0 255] 255 0`]]],
      ["Cạnh và đường bao", "Edges and contours",
        "`Canny` tìm cạnh. `findContours` lấy đường bao của vùng trắng trên ảnh nhị phân, từ đó có diện tích, khung bao và hình dạng.",
        "`Canny` finds edges. `findContours` traces white regions in a binary image, giving area, bounding box and shape.",
        [[`import cv2
import numpy as np

img = np.zeros((200, 300), np.uint8)
cv2.rectangle(img, (20, 20), (80, 100), 255, -1)
cv2.circle(img, (200, 100), 40, 255, -1)
contours, _ = cv2.findContours(img, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)
for c in sorted(contours, key=lambda c: cv2.boundingRect(c)[0]):
    corners = cv2.approxPolyDP(c, 0.03 * cv2.arcLength(c, True), True)
    print(cv2.boundingRect(c), "rectangle" if len(corners) == 4 else "round")
print(cv2.Canny(img, 50, 150).any())`, `(20, 20, 61, 81) rectangle
(160, 60, 81, 81) round
True`]]],
      ["Phép hình thái", "Morphology",
        "Làm việc trên ảnh nhị phân: `OPEN` xóa đốm nhỏ, `CLOSE` lấp lỗ nhỏ.",
        "These work on binary images: `OPEN` removes small specks and `CLOSE` fills small holes.",
        [[`import cv2
import numpy as np

m = np.zeros((60, 60), np.uint8)
m[15:45, 15:45] = 255
m[30, 30] = 0
m[5, 5] = 255
k = np.ones((3, 3), np.uint8)
clean = cv2.morphologyEx(cv2.morphologyEx(m, cv2.MORPH_OPEN, k), cv2.MORPH_CLOSE, k)
print(m[30, 30], m[5, 5], "->", clean[30, 30], clean[5, 5])`, `0 255 -> 255 0`]]],
      ["Xoay và nắn phối cảnh", "Rotation and perspective",
        "Phép affine giữ các đường song song. Phép phối cảnh cần bốn cặp điểm, dùng để nắn thẳng ảnh chụp tài liệu.",
        "Affine transforms keep parallel lines parallel. A perspective transform needs four point pairs and is used to straighten photographed documents.",
        [[`import cv2
import numpy as np

img = np.zeros((200, 200), np.uint8)
cv2.fillPoly(img, [np.array([[60, 40], [150, 50], [170, 170], [30, 160]])], 255)
src = np.float32([[60, 40], [150, 50], [170, 170], [30, 160]])
dst = np.float32([[0, 0], [100, 0], [100, 140], [0, 140]])
flat = cv2.warpPerspective(img, cv2.getPerspectiveTransform(src, dst), (100, 140))
print(flat.shape, (flat > 0).mean() > 0.95)

M = cv2.getRotationMatrix2D((100, 100), 90, 1.0)
print(cv2.warpAffine(img, M, (200, 200)).shape)`, `(140, 100) True
(200, 200)`]]]
    ]],
    ["Video và nhận diện", "Video and detection", [
      ["Webcam và video", "Webcam and video",
        "`VideoCapture` nhận số camera, file hoặc địa chỉ RTSP. Luôn kiểm tra `ok`, và `release` khi xong. Bản `opencv-python-headless` không có `imshow`, hợp với server.",
        "`VideoCapture` takes a camera number, a file or an RTSP address. Always check `ok` and `release` when done. The `opencv-python-headless` build has no `imshow` and suits servers.",
        [[`import cv2

cap = cv2.VideoCapture(0)
while True:
    ok, frame = cap.read()
    if not ok:
        break
    gray = cv2.cvtColor(frame, cv2.COLOR_BGR2GRAY)
    cv2.imshow("camera", gray)
    if cv2.waitKey(1) == ord("q"):
        break
cap.release()
cv2.destroyAllWindows()`, ""]]],
      ["So khớp đặc trưng", "Matching features",
        "ORB tìm các điểm nổi bật và mô tả chúng, nên nhận ra cùng một vật dù bị xoay hay đổi cỡ. Dùng để ghép ảnh toàn cảnh, định vị vật.",
        "ORB finds distinctive points and describes them, so the same object is recognised even when rotated or scaled. It is used for panoramas and locating objects.",
        [[`import cv2
import numpy as np

rng = np.random.default_rng(1)
img = cv2.resize(rng.integers(0, 255, (30, 30), np.uint8), (300, 300), interpolation=cv2.INTER_NEAREST)
turned = cv2.rotate(img, cv2.ROTATE_90_CLOCKWISE)
orb = cv2.ORB_create(500)
k1, d1 = orb.detectAndCompute(img, None)
k2, d2 = orb.detectAndCompute(turned, None)
matches = cv2.BFMatcher(cv2.NORM_HAMMING, crossCheck=True).match(d1, d2)
print(len(matches) > 100)`, `True`]]],
      ["Chạy model deep learning", "Running deep learning models",
        "Module `dnn` chạy model ONNX mà không cần cài PyTorch. Ảnh phải được đổi kích thước, chia tỉ lệ và đổi sang RGB đúng như lúc huấn luyện. Nhận diện vật thể hiện nay thường dùng họ YOLO.",
        "The `dnn` module runs ONNX models without PyTorch. Images must be resized, scaled and converted to RGB exactly as in training. Object detection today usually relies on the YOLO family.",
        [[`import cv2

net = cv2.dnn.readNetFromONNX("classifier.onnx")
img = cv2.imread("cat.jpg")
blob = cv2.dnn.blobFromImage(img, scalefactor=1 / 255, size=(224, 224), swapRB=True)
net.setInput(blob)
scores = net.forward()[0]
print(scores.argmax())`, ""]]]
    ]],
    ["Đọc code AI viết", "Reading AI-written code", [
      ["BGR và RGB", "BGR and RGB",
        "OpenCV đọc ảnh theo thứ tự xanh dương, xanh lá, đỏ. Đưa thẳng vào Pillow, matplotlib hay model thì đỏ thành xanh, model đoán kém đi mà không báo lỗi.",
        "OpenCV reads images as blue, green, red. Passed straight to Pillow, matplotlib or a model, red turns blue and the model gets worse with no error.",
        [[`import cv2
import numpy as np
red = np.zeros((1, 1, 3), np.uint8)
red[..., 2] = 255
print("OpenCV:", red[0, 0].tolist())
print("RGB:   ", cv2.cvtColor(red, cv2.COLOR_BGR2RGB)[0, 0].tolist())`, `OpenCV: [0, 0, 255]
RGB:    [255, 0, 0]`]]],
      ["Phép cộng bị tràn", "Additions that wrap around",
        "Ảnh là số 8 bit. Cộng bằng NumPy thì quá 255 sẽ quay về 0, vùng sáng hóa đen. `cv2.add` dừng ở 255.",
        "Images are 8-bit numbers. Adding with NumPy wraps past 255 back to 0, turning bright areas dark. `cv2.add` stops at 255.",
        [[`import cv2
import numpy as np
pixel = np.array([[200]], np.uint8)
extra = np.array([[100]], np.uint8)
print("numpy:", (pixel + extra)[0, 0], " cv2.add:", cv2.add(pixel, extra)[0, 0])`, `numpy: 44  cv2.add: 255`]]],
      ["imread không báo lỗi", "imread doesn't raise",
        "Sai đường dẫn thì `imread` trả về `None`, lỗi hiện ra ở dòng khác nên khó tìm. Kiểm tra ngay sau khi đọc. Với đường dẫn có chữ Nhật hay chữ Việt trên Windows, đọc byte bằng Python rồi giải mã là cách chắc chắn.",
        "With a wrong path `imread` returns `None`, and the error shows up on a later line. Check right after reading. For paths with Japanese or accented characters on Windows, reading bytes in Python and decoding them always works.",
        [[`import cv2
import numpy as np

def read(path):
    try:
        data = np.fromfile(path, np.uint8)
    except FileNotFoundError:
        raise SystemExit(f"no such image: {path}")
    return cv2.imdecode(data, cv2.IMREAD_COLOR)

print(cv2.imread("missing.png"))
read("missing.png")`, `None
no such image: missing.png`]]]
    ]]
];
