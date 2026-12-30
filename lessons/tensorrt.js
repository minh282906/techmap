LESSONS["tensorrt"] = [
    ["Từ model tới engine", "From model to engine", [
      ["Quy trình", "The workflow",
        "Huấn luyện bằng PyTorch, xuất ONNX, build thành engine cho đúng loại GPU, rồi chạy engine. TensorRT chỉ dùng để suy luận. Với LLM thì dùng TensorRT-LLM, là dự án riêng.",
        "Train in PyTorch, export to ONNX, build an engine for that GPU type, then run it. TensorRT is for inference only. For LLMs use TensorRT-LLM, a separate project.",
        [[`trtexec --onnx=model.onnx --saveEngine=model.engine --fp16
trtexec --loadEngine=model.engine        # measure latency and throughput`, "", "sh"]]],
      ["Độ chính xác số", "Numeric precision",
        "FP16 gần như không mất độ chính xác và là lựa chọn đầu tiên. INT8 nhanh hơn nữa nhưng cần dữ liệu hiệu chuẩn, và phải đo lại kết quả trên tập kiểm tra.",
        "FP16 loses almost no accuracy and is the first choice. INT8 is faster still but needs calibration data, and results must be measured again on a test set.",
        [[`import modelopt.torch.quantization as mtq

def calibrate(m):
    for x, _ in calibration_loader:
        m(x.cuda())

model = mtq.quantize(model, mtq.INT8_DEFAULT_CFG, calibrate)
torch.onnx.export(model, (example,), "model_int8.onnx")`, ""]]],
      ["Batch và kích thước động", "Dynamic batches and shapes",
        "Mặc định engine cố định kích thước đầu vào. Muốn thay đổi thì khai khoảng nhỏ nhất, hay dùng nhất, lớn nhất. Khoảng càng rộng càng khó tối ưu.",
        "By default an engine has a fixed input size. To vary it, declare minimum, typical and maximum shapes. The wider the range, the harder it is to optimise.",
        [[`trtexec --onnx=model.onnx --saveEngine=model.engine --fp16 --minShapes=input:1x3x224x224 --optShapes=input:8x3x224x224 --maxShapes=input:32x3x224x224`, "", "sh"]]],
      ["Cách dễ hơn", "Easier routes",
        "Torch-TensorRT dùng ngay trong PyTorch và để lại phần không hỗ trợ cho PyTorch chạy. ONNX Runtime có sẵn TensorRT làm một lựa chọn tăng tốc. Hãy thử hai cách này trước khi dùng API gốc.",
        "Torch-TensorRT works inside PyTorch and leaves unsupported parts to PyTorch. ONNX Runtime offers TensorRT as an execution provider. Try these before the native API.",
        [[`import torch
import torch_tensorrt

fast = torch.compile(model.eval().cuda(), backend="tensorrt")

import onnxruntime as ort
session = ort.InferenceSession("model.onnx", providers=[
    "TensorrtExecutionProvider", "CUDAExecutionProvider", "CPUExecutionProvider",
])`, ""]]],
      ["Lỗi hay gặp", "Common problems",
        "Engine gắn với đời GPU và phiên bản TensorRT, đổi một trong hai thì phải build lại. Operator không được hỗ trợ thì đổi opset, viết lại đoạn đó bằng phép có sẵn, hoặc để PyTorch chạy phần ấy. Dùng Polygraphy để so kết quả với bản gốc.",
        "An engine is tied to the GPU generation and TensorRT version; change either and rebuild. For unsupported operators try another opset, rewrite the part with supported operations, or let PyTorch run it. Polygraphy compares results with the original.",
        [[`polygraphy run model.onnx --trt --onnxrt`, "", "sh"]]]
    ]]
];
