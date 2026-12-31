LESSONS["tensorflow"] = [
    ["Cơ bản", "Basics", [
      ["Tensor và Variable", "Tensors and variables",
        "`tf.Tensor` không sửa được, `tf.Variable` thì được và dùng để giữ tham số model. TensorFlow 2 chạy từng lệnh ngay như PyTorch. Trên Windows, bản mới chỉ dùng được GPU qua WSL2.",
        "A `tf.Tensor` can't be changed; a `tf.Variable` can and holds model parameters. TensorFlow 2 runs operations immediately, like PyTorch. On Windows, recent versions use the GPU only through WSL2.",
        [[`import tensorflow as tf

x = tf.constant([[1.0, 2.0], [3.0, 4.0]])
w = tf.Variable(tf.random.normal((2, 1)))
print(x @ w, x.shape, x.dtype)
print(tf.config.list_physical_devices("GPU"))`, ""]]],
      ["GradientTape", "GradientTape",
        "Ghi lại phép toán để tính gradient. Dùng khi cần vòng lặp huấn luyện riêng; bình thường `model.fit` là đủ.",
        "Records operations to compute gradients. Use it for custom training loops; otherwise `model.fit` is enough.",
        [[`w = tf.Variable(3.0)
with tf.GradientTape() as tape:
    loss = (w * 2 - 10) ** 2
grad = tape.gradient(loss, w)      # -16
w.assign_sub(0.1 * grad)`, ""]]],
      ["tf.function", "tf.function",
        "Biên dịch hàm Python thành graph để chạy nhanh và xuất đi nơi khác. Code Python như `print` chỉ chạy một lần lúc dựng graph, muốn in mỗi lần thì dùng `tf.print`.",
        "Compiles a Python function into a graph for speed and export. Python code such as `print` runs only once while the graph is built; use `tf.print` to print every time.",
        [[`@tf.function
def step(x, y):
    with tf.GradientTape() as tape:
        loss = loss_fn(y, model(x, training=True))
    grads = tape.gradient(loss, model.trainable_variables)
    optimizer.apply_gradients(zip(grads, model.trainable_variables))
    return loss`, ""]]]
    ]],
    ["Dữ liệu và triển khai", "Data and deployment", [
      ["tf.data", "tf.data",
        "Đường ống nạp dữ liệu. `prefetch` chuẩn bị batch sau trong khi GPU đang tính batch trước. Đặt `cache` trước bước tăng cường ngẫu nhiên, nếu không mọi epoch sẽ giống nhau.",
        "A data loading pipeline. `prefetch` prepares the next batch while the GPU works on the current one. Put `cache` before random augmentation, or every epoch will be identical.",
        [[`def load(path, label):
    img = tf.io.decode_jpeg(tf.io.read_file(path), channels=3)
    return tf.image.resize(img, (224, 224)) / 255.0, label

data = (
    tf.data.Dataset.from_tensor_slices((paths, labels))
    .shuffle(1000)
    .map(load, num_parallel_calls=tf.data.AUTOTUNE)
    .batch(32)
    .prefetch(tf.data.AUTOTUNE)
)`, ""]]],
      ["Huấn luyện bằng Keras", "Training with Keras",
        "Từ TensorFlow 2.16, `tf.keras` là Keras 3. Xem ga Keras để biết chi tiết cách dựng model.",
        "Since TensorFlow 2.16, `tf.keras` is Keras 3. See the Keras station for details on building models.",
        [[`model = tf.keras.Sequential([
    tf.keras.layers.Input((224, 224, 3)),
    tf.keras.layers.Conv2D(32, 3, activation="relu"),
    tf.keras.layers.GlobalAveragePooling2D(),
    tf.keras.layers.Dense(5),
])
model.compile("adam", tf.keras.losses.SparseCategoricalCrossentropy(from_logits=True), metrics=["accuracy"])
model.fit(data, epochs=5)`, ""]]],
      ["SavedModel và TF Serving", "SavedModel and TF Serving",
        "`export` tạo thư mục SavedModel chứa cả graph lẫn trọng số, chạy được mà không cần đến code Python gốc. TF Serving phục vụ nó qua REST và gRPC.",
        "`export` creates a SavedModel folder with graph and weights that runs without the original Python code. TF Serving exposes it over REST and gRPC.",
        [[`model.export("models/flowers/1")`, ""],
        [`docker run -p 8501:8501 -v "$PWD/models/flowers:/models/flowers" -e MODEL_NAME=flowers tensorflow/serving
curl http://localhost:8501/v1/models/flowers`, "", "sh"]]],
      ["Điện thoại và trình duyệt", "Phones and browsers",
        "TensorFlow Lite nay mang tên LiteRT, chạy trên Android, iOS và vi điều khiển. TensorFlow.js chạy trong trình duyệt. Lượng tử hóa về 8 bit làm file nhỏ đi khoảng 4 lần.",
        "TensorFlow Lite is now called LiteRT and runs on Android, iOS and microcontrollers. TensorFlow.js runs in the browser. 8-bit quantisation makes files about 4 times smaller.",
        [[`converter = tf.lite.TFLiteConverter.from_saved_model("models/flowers/1")
converter.optimizations = [tf.lite.Optimize.DEFAULT]
with open("flowers.tflite", "wb") as f:
    f.write(converter.convert())`, ""]]]
    ]]
];
