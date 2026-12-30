LESSONS["numpy"] = [
    ["Mảng", "Arrays", [
      ["Vì sao dùng NumPy", "Why NumPy",
        "`ndarray` lưu các số cùng kiểu nằm liền nhau trong bộ nhớ, phép toán chạy bằng code C nên nhanh hơn vòng lặp Python hàng chục lần. pandas, scikit-learn, OpenCV đều dùng mảng NumPy, còn tensor của PyTorch chuyển qua lại được.",
        "An `ndarray` stores numbers of one type side by side in memory, and operations run in C, tens of times faster than Python loops. pandas, scikit-learn and OpenCV all use NumPy arrays, and PyTorch tensors convert to and from them.",
        [[`import numpy as np

prices = np.array([10, 20, 30])
print(prices * 1.1)
print(prices + prices, prices > 15)`, `[11. 22. 33.]
[20 40 60] [False  True  True]`]]],
      ["Tạo mảng", "Creating arrays",
        "`arange` tạo dãy theo bước, `linspace` tạo số điểm cho trước. Số ngẫu nhiên nên lấy từ `default_rng` có seed để chạy lại ra cùng kết quả.",
        "`arange` makes a sequence by step and `linspace` a given number of points. Take random numbers from a seeded `default_rng` so reruns give the same result.",
        [[`import numpy as np

print(np.zeros((2, 3)))
print(np.arange(0, 10, 3), np.linspace(0, 1, 5))
print(np.eye(2, dtype=int))
rng = np.random.default_rng(42)
print(rng.integers(1, 7, size=5), rng.normal(size=2).round(2))`, `[[0. 0. 0.]
 [0. 0. 0.]]
[0 3 6 9] [0.   0.25 0.5  0.75 1.  ]
[[1 0]
 [0 1]]
[1 5 4 3 3] [ 0.94 -1.95]`]]],
      ["shape và dtype", "shape and dtype",
        "`shape` là kích thước từng chiều, `dtype` là kiểu số. Mảng số nguyên nhỏ như `uint8` (ảnh) tràn số trong im lặng, nên đổi kiểu trước khi cộng.",
        "`shape` is the size of each dimension and `dtype` the number type. Small integer arrays such as `uint8` images overflow silently, so convert before adding.",
        [[`import numpy as np

a = np.array([[1, 2, 3], [4, 5, 6]])
print(a.shape, a.ndim, a.size, a.dtype)
pixels = np.array([250, 10], dtype=np.uint8)
print(pixels + pixels, pixels.astype(int) + pixels)
print(a.astype(np.float32).nbytes)`, `(2, 3) 2 6 int64
[244  20] [500  20]
24`]]]
    ]],
    ["Lấy và biến đổi dữ liệu", "Selecting and reshaping", [
      ["Chỉ số và slice", "Indexing and slicing",
        "Viết `a[hàng, cột]`. Slice là view, sửa slice là sửa mảng gốc; cần bản riêng thì gọi `copy()`.",
        "Write `a[row, column]`. A slice is a view, so changing it changes the original; call `copy()` for a separate array.",
        [[`import numpy as np

a = np.arange(12).reshape(3, 4)
print(a[1, 2], a[-1], a[:, 0])
print(a[:2, 1:3])
view = a[0]
view[0] = 99
print(a[0, 0], a[0].copy() is a)`, `6 [ 8  9 10 11] [0 4 8]
[[1 2]
 [5 6]]
99 False`]]],
      ["Lọc bằng điều kiện", "Boolean masks",
        "Mảng `True/False` chọn ra phần tử thỏa điều kiện. Ghép điều kiện bằng `&`, `|` và phải có ngoặc. `np.where` chọn một trong hai giá trị.",
        "An array of `True/False` picks matching elements. Combine conditions with `&` and `|`, in parentheses. `np.where` chooses between two values.",
        [[`import numpy as np

t = np.array([18, 25, 31, 22])
print(t[t > 20], t[(t > 20) & (t < 30)])
print(np.where(t > 24, "hot", "ok"))
t[t > 30] = 30
print(t, np.argmax(t), np.argsort(t))`, `[25 31 22] [25 22]
['ok' 'hot' 'hot' 'ok']
[18 25 30 22] 2 [0 3 1 2]`]]],
      ["Đổi hình dạng, ghép mảng", "Reshaping and joining",
        "`reshape` không chép dữ liệu, `-1` để NumPy tự tính chiều đó. `T` chuyển vị. `concatenate` nối theo chiều có sẵn, `stack` tạo chiều mới.",
        "`reshape` doesn't copy, and `-1` lets NumPy work out that dimension. `T` transposes. `concatenate` joins along an existing axis and `stack` creates a new one.",
        [[`import numpy as np

a = np.arange(6)
m = a.reshape(2, -1)
print(m.T.shape, m.ravel())
print(np.concatenate([m, m], axis=0).shape, np.stack([m, m]).shape)
print(a[:, None].shape)`, `(3, 2) [0 1 2 3 4 5]
(4, 3) (2, 2, 3)
(6, 1)`]]]
    ]],
    ["Tính toán", "Computing", [
      ["Gộp theo trục", "Aggregating along axes",
        "`axis=0` gộp theo hàng, cho một kết quả mỗi cột. `axis=1` cho một kết quả mỗi hàng. `keepdims=True` giữ số chiều để tính tiếp.",
        "`axis=0` collapses the rows, giving one result per column. `axis=1` gives one per row. `keepdims=True` keeps the dimensions for later steps.",
        [[`import numpy as np

s = np.array([[7, 8, 9], [4, 6, 5]])
print(s.sum(), s.mean(axis=0), s.max(axis=1))
print((s - s.mean(axis=1, keepdims=True)).round(1))
print(np.cumsum(s[0]), np.percentile(s, 50))`, `39 [5.5 7.  7. ] [9 6]
[[-1.  0.  1.]
 [-1.  1.  0.]]
[ 7 15 24] 6.5`]]],
      ["Broadcasting", "Broadcasting",
        "Hai mảng khác hình dạng vẫn tính được với nhau nếu so từ chiều cuối, mỗi cặp chiều bằng nhau hoặc một bên bằng 1. Đây là nguồn lỗi hay gặp: kết quả ra sai hình dạng mà không báo lỗi.",
        "Arrays of different shapes work together if, compared from the last dimension, each pair is equal or one of them is 1. It is a common source of bugs: a wrongly shaped result with no error.",
        [[`import numpy as np

x = np.array([[1, 2, 3], [4, 5, 6]], dtype=float)
print((x - x.mean(axis=0)) / x.std(axis=0))

row, col = np.arange(3), np.arange(3)[:, None]
print((row + col).shape)
try:
    x + np.arange(2)
except ValueError as e:
    print(e)`, `[[-1. -1. -1.]
 [ 1.  1.  1.]]
(3, 3)
operands could not be broadcast together with shapes (2,3) (2,)`]]],
      ["Đại số tuyến tính", "Linear algebra",
        "`@` là nhân ma trận, `*` là nhân từng phần tử. Giải hệ phương trình bằng `solve`, đừng tính ma trận nghịch đảo vì chậm và kém chính xác hơn.",
        "`@` is matrix multiplication and `*` is element by element. Solve equations with `solve` instead of inverting the matrix, which is slower and less accurate.",
        [[`import numpy as np

A = np.array([[2.0, 1.0], [1.0, 3.0]])
b = np.array([3.0, 5.0])
x = np.linalg.solve(A, b)
print(x, A @ x, np.allclose(A @ x, b))
print(np.linalg.norm([3, 4]), np.linalg.det(A).round(2))`, `[0.8 1.4] [3. 5.] True
5.0 5.0`]]],
      ["Ví dụ: hồi quy tuyến tính", "Example: linear regression",
        "Gradient descent viết bằng NumPy: đoán, tính sai số, chỉnh tham số ngược hướng gradient. PyTorch làm đúng việc này nhưng tự tính gradient.",
        "Gradient descent in NumPy: predict, measure the error, move the parameters against the gradient. PyTorch does the same but computes gradients for you.",
        [[`import numpy as np

rng = np.random.default_rng(0)
x = rng.uniform(0, 1, 200)
y = 3 * x + 2 + rng.normal(0, 0.05, 200)

w = b = 0.0
for _ in range(2000):
    error = w * x + b - y
    w -= 0.1 * 2 * (error * x).mean()
    b -= 0.1 * 2 * error.mean()
print(round(w, 1), round(b, 1))`, `3.0 2.0`]]],
      ["Lưu và đọc", "Saving and loading",
        "`.npy` lưu một mảng, `.npz` lưu nhiều mảng. Giữ `allow_pickle=False` (mặc định) khi mở file từ nguồn lạ. Mảng lớn hơn RAM thì mở bằng `mmap_mode`.",
        "`.npy` stores one array and `.npz` several. Keep `allow_pickle=False`, the default, for files from unknown sources. For arrays larger than RAM use `mmap_mode`.",
        [[`import numpy as np, tempfile, os

path = os.path.join(tempfile.mkdtemp(), "data.npz")
np.savez_compressed(path, x=np.arange(3), y=np.eye(2))
data = np.load(path)
print(data.files, data["x"])`, `['x', 'y'] [0 1 2]`]]]
    ]]
];
