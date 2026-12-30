LESSONS["pytorch"] = [
    ["Tensor và gradient", "Tensors and gradients", [
      ["Tensor", "Tensors",
        "Tensor giống mảng NumPy nhưng chạy được trên GPU và tính được gradient. Số thực mặc định là `float32`. Hai tensor phải cùng thiết bị và cùng kiểu mới tính chung được, đây là lỗi gặp nhiều nhất khi mới học.",
        "A tensor is like a NumPy array that can run on a GPU and compute gradients. Floats default to `float32`. Two tensors must share a device and a type to be combined, which is the most common beginner error.",
        [[`import torch

x = torch.tensor([[1.0, 2.0], [3.0, 4.0]])
print(x.shape, x.dtype, x.device)

device = "cuda" if torch.cuda.is_available() else "cpu"
x = x.to(device)
y = torch.randn(2, 2, device=device)     # create on the device directly
print((x @ y).cpu().numpy())`, ""]]],
      ["Hình dạng", "Shapes",
        "Phần lớn lỗi là sai hình dạng, nên in `shape` thường xuyên. Quy ước: chiều đầu là batch, ảnh là `(N, C, H, W)`, văn bản là `(N, độ dài, số chiều)`.",
        "Most bugs are shape mismatches, so print `shape` often. By convention the first dimension is the batch: images are `(N, C, H, W)` and text is `(N, length, features)`.",
        [[`x = torch.arange(24)
a = x.view(2, 3, 4)          # no copy, needs contiguous memory
b = a.permute(0, 2, 1)       # (2, 4, 3)
c = b.reshape(2, -1)         # (2, 12)
d = c.unsqueeze(1)           # (2, 1, 12)
e = torch.cat([d, d], dim=1) # (2, 2, 12)`, ""]]],
      ["Autograd", "Autograd",
        "Với `requires_grad=True`, PyTorch ghi lại phép toán. `backward()` tính đạo hàm của kết quả theo từng tham số và cộng dồn vào `.grad`. Vì cộng dồn nên phải xóa gradient trước mỗi bước.",
        "With `requires_grad=True`, PyTorch records operations. `backward()` computes the derivative of the result for each parameter and adds it to `.grad`. Because it adds, clear gradients before every step.",
        [[`w = torch.tensor(3.0, requires_grad=True)
loss = (w * 2 - 10) ** 2     # d(loss)/dw = 2 * (2w - 10) * 2 = -16
loss.backward()
print(w.grad)

with torch.no_grad():        # update without recording
    w -= 0.1 * w.grad
w.grad = None`, ""]]]
    ]],
    ["Xây model", "Building a model", [
      ["nn.Module", "nn.Module",
        "Khai báo layer trong `__init__`, nối chúng trong `forward`. Gọi `model(x)` chứ không gọi thẳng `forward`. Layer để trong list thường sẽ không được đăng ký, phải dùng `nn.ModuleList`.",
        "Declare layers in `__init__` and connect them in `forward`. Call `model(x)`, not `forward` directly. Layers in a plain list aren't registered; use `nn.ModuleList`.",
        [[`from torch import nn

class Classifier(nn.Module):
    def __init__(self, inputs: int, classes: int):
        super().__init__()
        self.net = nn.Sequential(
            nn.Linear(inputs, 128),
            nn.ReLU(),
            nn.Dropout(0.2),
            nn.Linear(128, classes),
        )

    def forward(self, x):
        return self.net(x)       # raw scores, no softmax

model = Classifier(784, 10).to(device)
print(sum(p.numel() for p in model.parameters()))`, ""]]],
      ["Loss và optimizer", "Loss and optimiser",
        "Phân loại nhiều lớp dùng `CrossEntropyLoss`, nhận điểm thô nên đừng thêm softmax. Hồi quy dùng `MSELoss`. Bắt đầu với `AdamW`; learning rate là tham số quan trọng nhất cần chỉnh.",
        "Use `CrossEntropyLoss` for multi-class problems; it takes raw scores, so don't add softmax. Use `MSELoss` for regression. Start with `AdamW`; the learning rate is the most important setting to tune.",
        [[`loss_fn = nn.CrossEntropyLoss()
optimizer = torch.optim.AdamW(model.parameters(), lr=3e-4, weight_decay=0.01)
scheduler = torch.optim.lr_scheduler.CosineAnnealingLR(optimizer, T_max=10)`, ""]]],
      ["Dataset và DataLoader", "Dataset and DataLoader",
        "`Dataset` trả về một mẫu, `DataLoader` gom thành batch, xáo trộn và nạp bằng nhiều process. Trên Windows, `num_workers` lớn hơn 0 cần đặt code chạy trong `if __name__ == \"__main__\":`.",
        "A `Dataset` returns one sample; a `DataLoader` batches, shuffles and loads with several processes. On Windows, `num_workers` above 0 requires the running code inside `if __name__ == \"__main__\":`.",
        [[`from torch.utils.data import Dataset, DataLoader

class TableData(Dataset):
    def __init__(self, features, labels):
        self.x = torch.as_tensor(features, dtype=torch.float32)
        self.y = torch.as_tensor(labels, dtype=torch.long)

    def __len__(self):
        return len(self.x)

    def __getitem__(self, i):
        return self.x[i], self.y[i]

train = DataLoader(TableData(x_train, y_train), batch_size=64, shuffle=True,
                   num_workers=4, pin_memory=True)`, ""]]]
    ]],
    ["Huấn luyện", "Training", [
      ["Vòng lặp huấn luyện", "The training loop",
        "Luôn là năm bước: dự đoán, tính loss, xóa gradient, `backward`, `step`. PyTorch để bạn tự viết vòng lặp nên dễ sửa và debug.",
        "It is always five steps: predict, compute the loss, clear gradients, `backward`, `step`. PyTorch leaves the loop to you, which makes it easy to change and debug.",
        [[`def train_epoch(model, loader):
    model.train()                       # dropout on
    total = 0.0
    for x, y in loader:
        x, y = x.to(device), y.to(device)
        loss = loss_fn(model(x), y)
        optimizer.zero_grad()
        loss.backward()
        torch.nn.utils.clip_grad_norm_(model.parameters(), 1.0)
        optimizer.step()
        total += loss.item() * len(x)   # item() drops the graph
    return total / len(loader.dataset)`, ""]]],
      ["Đánh giá", "Evaluation",
        "`model.eval()` tắt dropout và cố định batch norm, `inference_mode` bỏ ghi gradient cho nhanh và đỡ tốn bộ nhớ. Loss tập huấn luyện giảm mà tập kiểm tra tăng là dấu hiệu overfitting.",
        "`model.eval()` turns off dropout and freezes batch norm; `inference_mode` skips gradient recording to save time and memory. Training loss falling while validation loss rises means overfitting.",
        [[`@torch.inference_mode()
def accuracy(model, loader):
    model.eval()
    right = 0
    for x, y in loader:
        pred = model(x.to(device)).argmax(dim=1)
        right += (pred == y.to(device)).sum().item()
    return right / len(loader.dataset)

for epoch in range(10):
    loss = train_epoch(model, train)
    scheduler.step()
    print(epoch, round(loss, 4), round(accuracy(model, val), 3))`, ""]]],
      ["Lưu và nạp", "Saving and loading",
        "Lưu `state_dict` thay vì cả object. Muốn huấn luyện tiếp thì lưu cả optimizer. `torch.load` mặc định `weights_only=True` để file lạ không chạy được code.",
        "Save the `state_dict` rather than the whole object. To resume training, save the optimiser too. `torch.load` defaults to `weights_only=True` so an unknown file can't run code.",
        [[`torch.save({"model": model.state_dict(), "optimizer": optimizer.state_dict(), "epoch": epoch}, "last.pt")

state = torch.load("last.pt", map_location=device)
model.load_state_dict(state["model"])
optimizer.load_state_dict(state["optimizer"])`, ""]]]
    ]],
    ["Kiến trúc hay gặp", "Common architectures", [
      ["CNN cho ảnh", "CNNs for images",
        "Lớp tích chập quét bộ lọc nhỏ khắp ảnh để tìm cạnh, họa tiết rồi tới hình khối. Ít dữ liệu thì lấy model đã huấn luyện sẵn và chỉ thay lớp cuối (transfer learning), kết quả tốt hơn nhiều so với huấn luyện từ đầu.",
        "Convolutions slide small filters over an image to find edges, textures and then shapes. With little data, take a pretrained model and replace only the last layer (transfer learning), which beats training from scratch.",
        [[`from torchvision import models

weights = models.ResNet18_Weights.DEFAULT
model = models.resnet18(weights=weights)
for p in model.parameters():
    p.requires_grad = False                      # keep what it learned
model.fc = nn.Linear(model.fc.in_features, 5)    # 5 new classes
prepare = weights.transforms()                   # same preprocessing as training`, ""]]],
      ["Attention và Transformer", "Attention and Transformers",
        "Mỗi token so query của nó với key của mọi token để biết nên lấy thông tin từ đâu, rồi cộng các value theo trọng số đó. LLM là nhiều khối như vậy xếp chồng. `is_causal=True` không cho nhìn token phía sau.",
        "Each token compares its query with every token's key to decide where to take information from, then sums the values with those weights. LLMs stack many such blocks. `is_causal=True` hides later tokens.",
        [[`import torch.nn.functional as F

class SelfAttention(nn.Module):
    def __init__(self, dim: int, heads: int):
        super().__init__()
        self.heads = heads
        self.qkv = nn.Linear(dim, dim * 3)
        self.out = nn.Linear(dim, dim)

    def forward(self, x):                                  # (batch, length, dim)
        n, t, d = x.shape
        q, k, v = self.qkv(x).view(n, t, 3, self.heads, d // self.heads).permute(2, 0, 3, 1, 4)
        y = F.scaled_dot_product_attention(q, k, v, is_causal=True)
        return self.out(y.transpose(1, 2).reshape(n, t, d))`, ""]]]
    ]],
    ["Chạy nhanh và triển khai", "Speed and deployment", [
      ["Mixed precision và compile", "Mixed precision and compile",
        "`autocast` tính phần lớn bằng số 16 bit, nhanh hơn và đỡ VRAM. GPU hỗ trợ `bfloat16` thì không cần `GradScaler`. `torch.compile` biên dịch model, lần chạy đầu chậm.",
        "`autocast` does most work in 16-bit numbers, which is faster and uses less VRAM. GPUs with `bfloat16` don't need a `GradScaler`. `torch.compile` compiles the model; the first run is slow.",
        [[`model = torch.compile(model)

for x, y in train:
    x, y = x.to(device), y.to(device)
    with torch.autocast(device_type="cuda", dtype=torch.bfloat16):
        loss = loss_fn(model(x), y)
    optimizer.zero_grad()
    loss.backward()
    optimizer.step()`, ""]]],
      ["Hết VRAM", "Running out of VRAM",
        "Thử theo thứ tự: giảm batch size, dùng mixed precision, tích lũy gradient qua nhiều batch nhỏ, rồi gradient checkpointing. Cộng dồn `loss` mà quên `.item()` sẽ giữ cả graph và làm VRAM tăng dần.",
        "Try in this order: smaller batches, mixed precision, gradient accumulation over small batches, then gradient checkpointing. Summing `loss` without `.item()` keeps the whole graph and VRAM slowly fills.",
        [[`steps = 4                                 # acts like a batch 4 times larger
for i, (x, y) in enumerate(train):
    loss = loss_fn(model(x.to(device)), y.to(device)) / steps
    loss.backward()
    if (i + 1) % steps == 0:
        optimizer.step()
        optimizer.zero_grad()

print(torch.cuda.max_memory_allocated() / 1e9, "GB")`, ""]]],
      ["Nhiều GPU", "Multiple GPUs",
        "`DistributedDataParallel` chạy một process cho mỗi GPU và đồng bộ gradient. Model quá lớn cho một GPU thì dùng FSDP. Đừng dùng `DataParallel` cũ.",
        "`DistributedDataParallel` runs one process per GPU and synchronises gradients. If the model doesn't fit on one GPU use FSDP. Avoid the old `DataParallel`.",
        [[`torchrun --nproc_per_node=4 train.py`, "", "sh"]]],
      ["Xuất ONNX", "Exporting to ONNX",
        "ONNX là định dạng trung gian để chạy model ngoài Python: ONNX Runtime, TensorRT, OpenVINO, trình duyệt. Luôn so kết quả với model gốc sau khi xuất.",
        "ONNX is an exchange format for running models outside Python: ONNX Runtime, TensorRT, OpenVINO or a browser. Always compare results with the original after exporting.",
        [[`model.eval()
example = torch.randn(1, 3, 224, 224)
torch.onnx.export(model.cpu(), (example,), "model.onnx", dynamo=True)

import onnxruntime as ort
session = ort.InferenceSession("model.onnx")
name = session.get_inputs()[0].name
print(session.run(None, {name: example.numpy()})[0].shape)`, ""]]]
    ]],
    ["Đọc code AI viết", "Reading AI-written code", [
      ["Quên model.eval()", "Forgetting model.eval()",
        "Dropout vẫn tắt ngẫu nhiên các giá trị nếu còn ở chế độ train, nên cùng một ảnh cho hai kết quả khác nhau. Khi dự đoán phải có `eval()` và `inference_mode()`.",
        "Dropout keeps zeroing values at random in training mode, so one image gives two different results. Prediction needs both `eval()` and `inference_mode()`.",
        [[`import torch
from torch import nn
torch.manual_seed(0)
model = nn.Sequential(nn.Linear(8, 64), nn.Dropout(0.5), nn.Linear(64, 1))
x = torch.ones(1, 8)

with torch.inference_mode():
    print("train mode, same answer:", torch.equal(model(x), model(x)))
    model.eval()
    print("eval mode, same answer:", torch.equal(model(x), model(x)))`, `train mode, same answer: False
eval mode, same answer: True`]]],
      ["Quên zero_grad", "Forgetting zero_grad",
        "Gradient cộng dồn qua mỗi lần `backward`. Thiếu `zero_grad` thì model vẫn học nhưng bước nhảy ngày càng sai, loss lên xuống thất thường.",
        "Gradients add up on every `backward`. Without `zero_grad` the model still learns, but with increasingly wrong steps and an erratic loss.",
        [[`import torch
w = torch.tensor(1.0, requires_grad=True)
for step in range(3):
    (w * 2).backward()
    print(step, w.grad.item())

w.grad = None
(w * 2).backward()
print("after reset", w.grad.item())`, `0 2.0
1 4.0
2 6.0
after reset 2.0`]]],
      ["Sai kích thước mà không báo lỗi", "Wrong shapes with no error",
        "Hai tensor `[4, 1]` và `[4]` trừ nhau thành ma trận `[4, 4]` nhờ broadcasting, nên loss sai mà code vẫn chạy. In `shape` ở mỗi bước khi đọc code train.",
        "Subtracting `[4]` from `[4, 1]` broadcasts to a `[4, 4]` matrix, so the loss is wrong while the code runs. Print shapes at each step when reading training code.",
        [[`import torch
predicted = torch.tensor([[1.0], [2.0], [3.0], [4.0]])
target = torch.tensor([1.0, 2.0, 3.0, 4.0])

print((predicted - target).shape, ((predicted - target) ** 2).mean().item())
print(((predicted.squeeze(1) - target) ** 2).mean().item())`, `torch.Size([4, 4]) 2.5
0.0`]]]
    ]]
];
