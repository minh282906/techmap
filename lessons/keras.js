LESSONS["keras"] = [
    ["Dựng model", "Building models", [
      ["Chọn backend", "Choosing a backend",
        "Keras 3 chạy trên TensorFlow, JAX hoặc PyTorch với cùng một code. Phải đặt `KERAS_BACKEND` trước khi `import keras`.",
        "Keras 3 runs on TensorFlow, JAX or PyTorch with the same code. Set `KERAS_BACKEND` before `import keras`.",
        [[`import os
os.environ["KERAS_BACKEND"] = "torch"     # or "tensorflow", "jax"

import keras
print(keras.backend.backend())`, ""]]],
      ["Sequential", "Sequential",
        "Các layer xếp thẳng hàng, đủ cho nhiều bài đơn giản. `summary` cho xem hình dạng đầu ra và số tham số từng layer.",
        "Layers in a straight line, enough for many simple problems. `summary` shows each layer's output shape and parameter count.",
        [[`from keras import layers

model = keras.Sequential([
    keras.Input((28, 28)),
    layers.Rescaling(1 / 255),
    layers.Flatten(),
    layers.Dense(128, activation="relu"),
    layers.Dropout(0.2),
    layers.Dense(10, activation="softmax"),
])
model.summary()`, ""]]],
      ["Functional API", "Functional API",
        "Gọi layer như hàm để nối tự do: nhiều đầu vào, nhiều đầu ra, đường tắt. Cần logic riêng trong lúc chạy thì kế thừa `keras.Model`.",
        "Call layers like functions to connect them freely: several inputs, several outputs, skip connections. For custom runtime logic, subclass `keras.Model`.",
        [[`photo = keras.Input((64, 64, 3), name="photo")
info = keras.Input((4,), name="info")

x = layers.Conv2D(32, 3, activation="relu")(photo)
x = layers.GlobalAveragePooling2D()(x)
x = layers.concatenate([x, info])
price = layers.Dense(1, name="price")(x)

model = keras.Model([photo, info], price)`, ""]]]
    ]],
    ["Huấn luyện và dùng", "Training and using", [
      ["compile và fit", "compile and fit",
        "`compile` chọn optimizer, loss, thước đo. Nhãn là số nguyên thì dùng `sparse_categorical_crossentropy`, nhãn one-hot thì bỏ chữ `sparse`.",
        "`compile` picks the optimiser, loss and metrics. Integer labels use `sparse_categorical_crossentropy`; one-hot labels drop the `sparse`.",
        [[`(x_train, y_train), (x_test, y_test) = keras.datasets.mnist.load_data()

model.compile(optimizer="adam", loss="sparse_categorical_crossentropy", metrics=["accuracy"])
history = model.fit(x_train, y_train, epochs=5, batch_size=128, validation_split=0.1)
print(model.evaluate(x_test, y_test))
print(model.predict(x_test[:3]).argmax(axis=1))`, ""]]],
      ["Callback", "Callbacks",
        "Can thiệp trong lúc huấn luyện: dừng sớm khi hết tiến bộ, lưu bản tốt nhất, giảm learning rate.",
        "Act during training: stop early when progress ends, save the best version, lower the learning rate.",
        [[`callbacks = [
    keras.callbacks.EarlyStopping(patience=3, restore_best_weights=True),
    keras.callbacks.ModelCheckpoint("best.keras", save_best_only=True),
    keras.callbacks.ReduceLROnPlateau(factor=0.5, patience=2),
]
model.fit(x_train, y_train, epochs=50, validation_split=0.1, callbacks=callbacks)`, ""]]],
      ["Transfer learning", "Transfer learning",
        "Dùng lại model đã học trên ImageNet. Huấn luyện lớp cuối trước, sau đó mở khóa phần trên với learning rate rất nhỏ.",
        "Reuse a model trained on ImageNet. Train the final layer first, then unfreeze the upper part with a very small learning rate.",
        [[`base = keras.applications.EfficientNetV2B0(include_top=False, pooling="avg", input_shape=(224, 224, 3))
base.trainable = False

inputs = keras.Input((224, 224, 3))
x = layers.RandomFlip("horizontal")(inputs)
x = base(x, training=False)
model = keras.Model(inputs, layers.Dense(5, activation="softmax")(x))`, ""]]],
      ["Lưu model", "Saving",
        "File `.keras` chứa cả kiến trúc lẫn trọng số. Đừng tắt `safe_mode` khi mở file lạ.",
        "A `.keras` file holds architecture and weights. Don't turn off `safe_mode` for files from unknown sources.",
        [[`model.save("digits.keras")
same = keras.models.load_model("digits.keras")
model.save_weights("digits.weights.h5")`, ""]]]
    ]]
];
