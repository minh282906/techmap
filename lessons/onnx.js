LESSONS["onnx"] = [
    ["Dùng ONNX", "Using ONNX", [
      ["Xuất từ PyTorch", "Exporting from PyTorch",
        "Đưa một đầu vào mẫu để PyTorch ghi lại graph. `dynamic_shapes` cho phép batch thay đổi khi chạy. Cần cài thêm `onnx` và `onnxscript`.",
        "Give PyTorch a sample input so it can record the graph. `dynamic_shapes` lets the batch size vary at run time. You also need the `onnx` and `onnxscript` packages.",
        [[`import torch

model = torch.nn.Linear(4, 2).eval()
sample = torch.randn(2, 4)

torch.onnx.export(
    model, (sample,), "model.onnx",
    input_names=["x"], output_names=["y"],
    dynamic_shapes=({0: torch.export.Dim("batch")},),
    dynamo=True,
)`, ""]]],
      ["Chạy bằng ONNX Runtime", "Running it",
        "Máy chạy chỉ cần `onnxruntime` và NumPy. Các provider được thử theo thứ tự bạn ghi, không có CUDA thì dùng CPU.",
        "The target machine only needs `onnxruntime` and NumPy. Providers are tried in the order given, falling back to the CPU without CUDA.",
        [[`import numpy as np
import onnxruntime as ort

wanted = ["CUDAExecutionProvider", "CPUExecutionProvider"]
usable = [p for p in wanted if p in ort.get_available_providers()]
session = ort.InferenceSession("model.onnx", providers=usable)

x = np.random.rand(3, 4).astype(np.float32)
(y,) = session.run(["y"], {"x": x})
print(y.shape)   # (3, 2)`, ""]]]
    ]]
];
