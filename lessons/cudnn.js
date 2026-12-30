LESSONS["cudnn"] = [
    ["Dùng cuDNN", "Using cuDNN", [
      ["cuDNN nằm ở đâu", "Where cuDNN fits",
        "PyTorch gọi cuDNN cho convolution và một số phép khác, còn nhân ma trận thì dùng cuBLAS. Bạn gần như không gọi trực tiếp. Gói pip của PyTorch đã kèm sẵn, không cần cài riêng.",
        "PyTorch calls cuDNN for convolutions and some other operations, and cuBLAS for matrix multiplication. You almost never call it directly. PyTorch's pip package includes it, so nothing extra to install.",
        [[`import torch

print(torch.backends.cudnn.is_available())
print(torch.backends.cudnn.version())`, ""]]],
      ["benchmark", "benchmark",
        "Với `benchmark = True`, lần đầu gặp một kích thước đầu vào, cuDNN thử nhiều thuật toán rồi nhớ cái nhanh nhất. Có lợi khi kích thước ảnh cố định; kích thước đổi liên tục thì lại chậm đi.",
        "With `benchmark = True`, the first time cuDNN sees an input size it tries several algorithms and remembers the fastest. It helps with fixed image sizes and hurts when sizes keep changing.",
        [[`torch.backends.cudnn.benchmark = True      # fixed input size

model = model.to(memory_format=torch.channels_last)
x = x.to(memory_format=torch.channels_last)   # often faster for convolutions`, ""]]],
      ["Kết quả lặp lại được", "Reproducible results",
        "Hai lần chạy có thể lệch nhau chút ít vì thứ tự cộng số thực khác nhau. Bật chế độ xác định khi cần so sánh thí nghiệm, đổi lại chậm hơn. Khác đời GPU hoặc phiên bản thì vẫn có thể lệch.",
        "Two runs may differ slightly because floats are added in different orders. Turn on deterministic mode to compare experiments, at some cost in speed. Results may still differ between GPU generations or versions.",
        [[`import os
os.environ["CUBLAS_WORKSPACE_CONFIG"] = ":4096:8"

import torch
torch.manual_seed(42)
torch.backends.cudnn.benchmark = False
torch.use_deterministic_algorithms(True)`, ""]]],
      ["Lỗi cuDNN", "cuDNN errors",
        "`CUDNN_STATUS_NOT_INITIALIZED` hay `Unable to find a valid cuDNN algorithm` thường do hết VRAM hoặc lẫn phiên bản cuDNN trong hệ thống. Thử tắt cuDNN để biết lỗi có phải ở nó không, rồi kiểm tra `LD_LIBRARY_PATH`.",
        "`CUDNN_STATUS_NOT_INITIALIZED` or `Unable to find a valid cuDNN algorithm` usually means no VRAM left or mixed cuDNN versions on the system. Disable cuDNN to see whether it is the cause, then check `LD_LIBRARY_PATH`.",
        [[`with torch.backends.cudnn.flags(enabled=False):
    out = model(x)`, ""]]]
    ]]
];
