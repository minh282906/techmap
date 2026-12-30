LESSONS["jax"] = [
    ["Biến đổi hàm", "Function transformations", [
      ["NumPy trên GPU và TPU", "NumPy on GPU and TPU",
        "`jax.numpy` gần giống NumPy nhưng mảng không sửa được: thay `x[0] = 1` bằng `x.at[0].set(1)`. Số thực mặc định là `float32`. JAX không có GPU trên Windows, phải dùng WSL2 hoặc Linux.",
        "`jax.numpy` closely follows NumPy, but arrays can't be changed: write `x.at[0].set(1)` instead of `x[0] = 1`. Floats default to `float32`. JAX has no GPU support on Windows itself; use WSL2 or Linux.",
        [[`import jax
import jax.numpy as jnp

x = jnp.arange(5.0)
y = x.at[0].set(10.0)
print(x, y, jax.devices())`, ""]]],
      ["grad", "grad",
        "Biến một hàm thành hàm tính đạo hàm của nó. Hàm phải thuần: chỉ phụ thuộc tham số, không sửa gì bên ngoài. `value_and_grad` trả về cả hai.",
        "Turns a function into one computing its derivative. The function must be pure: it depends only on its arguments and changes nothing outside. `value_and_grad` returns both.",
        [[`def loss(w, x, y):
    return jnp.mean((x @ w - y) ** 2)

gradient = jax.grad(loss)              # with respect to the first argument
value, g = jax.value_and_grad(loss)(w, x, y)`, ""]]],
      ["jit", "jit",
        "Biên dịch hàm bằng XLA. Lần đầu chậm vì phải biên dịch, và biên dịch lại khi hình dạng đầu vào đổi. Không rẽ nhánh `if` theo giá trị của mảng được, dùng `jnp.where` hoặc `lax.cond`. Đo thời gian phải gọi `block_until_ready`.",
        "Compiles a function with XLA. The first call is slow, and it recompiles when input shapes change. You can't branch with `if` on array values; use `jnp.where` or `lax.cond`. Call `block_until_ready` when timing.",
        [[`@jax.jit
def step(w, x, y):
    return w - 0.1 * jax.grad(loss)(w, x, y)

for _ in range(100):
    w = step(w, x, y)
w.block_until_ready()`, ""]]],
      ["vmap", "vmap",
        "Viết hàm cho một mẫu, `vmap` cho phiên bản chạy cả batch. `in_axes` nói tham số nào có chiều batch.",
        "Write a function for one sample and `vmap` gives a version for a whole batch. `in_axes` says which arguments have a batch dimension.",
        [[`def predict(w, sample):
    return jnp.dot(w, sample)

batch_predict = jax.vmap(predict, in_axes=(None, 0))
per_sample_grads = jax.vmap(jax.grad(loss_one), in_axes=(None, 0, 0))(w, xs, ys)`, ""]]]
    ]],
    ["Dùng thật", "In practice", [
      ["Số ngẫu nhiên", "Random numbers",
        "Không có seed toàn cục. Bạn cầm một `key` và tách ra cho mỗi lần dùng; dùng lại key cũ sẽ ra đúng số cũ.",
        "There is no global seed. You hold a `key` and split it for each use; reusing a key gives the same numbers.",
        [[`key = jax.random.key(42)
key, sub = jax.random.split(key)
w = jax.random.normal(sub, (3,))`, ""]]],
      ["Mạng nơ-ron với Flax và Optax", "Neural networks with Flax and Optax",
        "JAX chỉ lo phần tính toán. Flax NNX cho layer, Optax cho optimizer, Orbax để lưu.",
        "JAX only does the computing. Flax NNX supplies layers, Optax optimisers and Orbax checkpoints.",
        [[`import optax
from flax import nnx

class MLP(nnx.Module):
    def __init__(self, rngs: nnx.Rngs):
        self.a = nnx.Linear(784, 128, rngs=rngs)
        self.b = nnx.Linear(128, 10, rngs=rngs)

    def __call__(self, x):
        return self.b(nnx.relu(self.a(x)))

model = MLP(nnx.Rngs(0))
optimizer = nnx.Optimizer(model, optax.adamw(1e-3), wrt=nnx.Param)

@nnx.jit
def train_step(model, optimizer, x, y):
    def loss_fn(m):
        return optax.softmax_cross_entropy_with_integer_labels(m(x), y).mean()
    loss, grads = nnx.value_and_grad(loss_fn)(model)
    optimizer.update(model, grads)
    return loss`, ""]]],
      ["Nhiều thiết bị", "Several devices",
        "Khai báo cách chia mảng trên các GPU hoặc TPU, `jit` tự sinh phần trao đổi dữ liệu.",
        "Declare how arrays are split across GPUs or TPUs, and `jit` generates the communication.",
        [[`from jax.sharding import NamedSharding, PartitionSpec

mesh = jax.make_mesh((jax.device_count(),), ("batch",))
x = jax.device_put(x, NamedSharding(mesh, PartitionSpec("batch")))
w = step(w, x, y)`, ""]]]
    ]]
];
