LESSONS["cuda"] = [
    ["Khái niệm", "Concepts", [
      ["GPU khác CPU ở đâu", "How a GPU differs from a CPU",
        "CPU có ít nhân mạnh, GPU có hàng nghìn nhân yếu chạy cùng một lệnh trên nhiều dữ liệu. GPU thắng khi việc lặp lại đều đặn trên lượng dữ liệu lớn, thua khi rẽ nhánh nhiều hoặc dữ liệu nhỏ, vì chép qua lại giữa RAM và VRAM tốn thời gian.",
        "A CPU has a few strong cores; a GPU has thousands of weak ones running the same instruction on many data items. GPUs win on regular work over large data and lose on heavy branching or small data, since copying between RAM and VRAM takes time.",
        [[`nvidia-smi                    # driver, VRAM in use, running processes
nvidia-smi dmon               # live utilisation
nvcc --version                # CUDA Toolkit version, if installed`, "", "sh"]]],
      ["Driver, Toolkit, phiên bản", "Driver, Toolkit, versions",
        "Số \"CUDA Version\" trong `nvidia-smi` là bản cao nhất driver hỗ trợ, không phải bản đã cài. Driver mới chạy được chương trình build bằng CUDA cũ hơn. Dùng PyTorch thì chỉ cần driver, vì gói pip đã kèm thư viện CUDA.",
        "The \"CUDA Version\" in `nvidia-smi` is the highest the driver supports, not what is installed. Newer drivers run programs built with older CUDA. For PyTorch you need only the driver, since the pip package includes the CUDA libraries.",
        [[`import torch

print(torch.cuda.is_available(), torch.version.cuda)
print(torch.cuda.get_device_name(0))
print(torch.cuda.get_device_properties(0).total_memory / 1e9, "GB")`, ""]]],
      ["Thread, block, grid", "Threads, blocks, grids",
        "Kernel là hàm chạy trên GPU. Mỗi thread xử lý một phần dữ liệu, gom thành block, các block hợp thành grid. Thread trong cùng block chia sẻ bộ nhớ nhanh và chờ nhau được; giữa các block thì không.",
        "A kernel is a function that runs on the GPU. Each thread handles a piece of data; threads form blocks and blocks form a grid. Threads in one block share fast memory and can wait for each other; different blocks can't.",
        [[`// index of this thread across the whole grid
int i = blockIdx.x * blockDim.x + threadIdx.x;`, ""]]]
    ]],
    ["Viết kernel", "Writing kernels", [
      ["Kernel đầu tiên", "A first kernel",
        "Bốn bước: cấp phát VRAM, chép dữ liệu xuống, gọi kernel bằng `<<<số block, thread mỗi block>>>`, chép kết quả về. Phải chặn chỉ số vượt quá mảng, vì số thread thường được làm tròn lên.",
        "Four steps: allocate VRAM, copy data down, launch the kernel with `<<<blocks, threads per block>>>`, copy results back. Guard against indexes past the array, because thread counts are usually rounded up.",
        [[`#include <cstdio>
#include <vector>

__global__ void add(const float* a, const float* b, float* out, int n) {
    int i = blockIdx.x * blockDim.x + threadIdx.x;
    if (i < n) out[i] = a[i] + b[i];
}

int main() {
    const int n = 1000, threads = 256;
    std::vector<float> a(n, 1.0f), b(n, 2.0f), out(n);
    float *da, *db, *dout;
    cudaMalloc(&da, n * sizeof(float));
    cudaMalloc(&db, n * sizeof(float));
    cudaMalloc(&dout, n * sizeof(float));
    cudaMemcpy(da, a.data(), n * sizeof(float), cudaMemcpyHostToDevice);
    cudaMemcpy(db, b.data(), n * sizeof(float), cudaMemcpyHostToDevice);

    add<<<(n + threads - 1) / threads, threads>>>(da, db, dout, n);

    cudaMemcpy(out.data(), dout, n * sizeof(float), cudaMemcpyDeviceToHost);
    std::printf("%f\\n", out[999]);
    cudaFree(da); cudaFree(db); cudaFree(dout);
}`, ""],
        [`nvcc -O3 add.cu -o add && ./add`, "", "sh"]]],
      ["Kiểm tra lỗi", "Checking errors",
        "Hàm CUDA trả về mã lỗi chứ không ném exception. Kernel chạy bất đồng bộ nên lỗi bên trong chỉ hiện ở lời gọi sau. `CUDA_LAUNCH_BLOCKING=1` giúp tìm đúng chỗ khi debug, kể cả với PyTorch.",
        "CUDA functions return error codes rather than throwing. Kernels run asynchronously, so their errors surface at a later call. `CUDA_LAUNCH_BLOCKING=1` helps locate them while debugging, in PyTorch too.",
        [[`#include <cstdio>
#include <cstdlib>

#define CHECK(call) do { cudaError_t e = (call); if (e != cudaSuccess) { \\
    std::fprintf(stderr, "%s:%d %s\\n", __FILE__, __LINE__, cudaGetErrorString(e)); \\
    std::exit(1); } } while (0)

int main() {
    float* p;
    CHECK(cudaMalloc(&p, 1024));
    CHECK(cudaDeviceSynchronize());
    CHECK(cudaFree(p));
}`, ""]]],
      ["Bộ nhớ dùng chung và atomic", "Shared memory and atomics",
        "`__shared__` là vùng nhớ nhanh của một block. `__syncthreads` bắt cả block chờ nhau. Nhiều thread cùng ghi một ô phải dùng phép atomic.",
        "`__shared__` is a block's fast memory. `__syncthreads` makes the whole block wait. When many threads write one location, use atomic operations.",
        [[`#define BINS 256

__global__ void histogram(const unsigned char* data, int n, int* bins) {
    __shared__ int local[BINS];
    if (threadIdx.x < BINS) local[threadIdx.x] = 0;     // launch with 256 threads per block
    __syncthreads();

    for (int i = blockIdx.x * blockDim.x + threadIdx.x; i < n; i += gridDim.x * blockDim.x)
        atomicAdd(&local[data[i]], 1);
    __syncthreads();

    if (threadIdx.x < BINS) atomicAdd(&bins[threadIdx.x], local[threadIdx.x]);
}`, ""]]],
      ["Dùng thư viện trước", "Use libraries first",
        "Nhân ma trận, sắp xếp, FFT đã có thư viện tối ưu sẵn: cuBLAS, Thrust, cuFFT, cuDNN. Tự viết kernel chỉ khi không có hàm phù hợp.",
        "Matrix multiplication, sorting and FFTs already have tuned libraries: cuBLAS, Thrust, cuFFT and cuDNN. Write your own kernel only when nothing fits.",
        [[`#include <cstdio>
#include <thrust/device_vector.h>
#include <thrust/reduce.h>
#include <thrust/sort.h>

int main() {
    thrust::device_vector<int> v(3);
    v[0] = 30; v[1] = 4; v[2] = 12;
    thrust::sort(v.begin(), v.end());
    int sum = thrust::reduce(v.begin(), v.end());
    std::printf("%d %d\\n", static_cast<int>(v[0]), sum);
}`, ""]]]
    ]],
    ["CUDA từ Python", "CUDA from Python", [
      ["CuPy và Numba", "CuPy and Numba",
        "CuPy có API như NumPy nhưng chạy trên GPU. Numba biên dịch hàm Python thành kernel. Cả hai không cần viết C++.",
        "CuPy mirrors the NumPy API on the GPU. Numba compiles Python functions into kernels. Neither needs C++.",
        [[`import cupy as cp

x = cp.random.rand(10_000, 1_000)
y = cp.linalg.norm(x, axis=1)
print(cp.asnumpy(y[:3]))          # copy back to the CPU`, ""]]],
      ["Đo tốc độ đúng cách", "Timing correctly",
        "Lệnh GPU trả về trước khi tính xong, nên phải `synchronize` trước khi bấm giờ. Bỏ qua lần chạy đầu vì còn khởi tạo. Nsight Systems cho biết GPU đang bận hay đang chờ dữ liệu.",
        "GPU calls return before the work is done, so `synchronize` before reading the clock. Skip the first run because of start-up cost. Nsight Systems shows whether the GPU is busy or waiting for data.",
        [[`import time
import torch

x = torch.randn(4096, 4096, device="cuda")
x @ x                              # warm up
torch.cuda.synchronize()
start = time.perf_counter()
for _ in range(10):
    x @ x
torch.cuda.synchronize()
print((time.perf_counter() - start) / 10)`, ""]]],
      ["Lỗi hay gặp", "Common errors",
        "`out of memory`: giảm batch, dùng số 16 bit, xem có process khác đang giữ VRAM. `no kernel image is available`: bản PyTorch không hỗ trợ đời GPU này. `device-side assert triggered`: thường do nhãn vượt quá số lớp, chạy lại trên CPU để thấy thông báo rõ.",
        "`out of memory`: use smaller batches or 16-bit numbers, and check for other processes holding VRAM. `no kernel image is available`: this PyTorch build doesn't support the GPU generation. `device-side assert triggered`: usually a label beyond the number of classes; rerun on the CPU for a clear message.",
        [[`CUDA_LAUNCH_BLOCKING=1 python train.py
CUDA_VISIBLE_DEVICES=1 python train.py      # use only the second GPU`, "", "sh"]]]
    ]]
];
