LESSONS["webgpu"] = [
    ["Dùng WebGPU", "Using WebGPU", [
      ["Kiểm tra máy có hỗ trợ không", "Checking for support",
        "Dán vào Console của trình duyệt, trên một trang HTTPS hoặc localhost.",
        "Paste this into the browser Console on an HTTPS page or localhost.",
        [[`const adapter = await navigator.gpu?.requestAdapter();
if (!adapter) {
  console.log('No WebGPU here, fall back to WebGL');
} else {
  console.log(adapter.info.vendor, adapter.info.architecture);
}`, "", "js"]]],
      ["Nhân đôi một dãy số trên GPU", "Doubling numbers on the GPU",
        "Chương trình tính toán nhỏ nhất: đưa dữ liệu lên, chạy shader, đọc kết quả về.",
        "The smallest compute program: send data up, run the shader, read the result back.",
        [[`const device = await (await navigator.gpu.requestAdapter()).requestDevice();
const input = new Float32Array([1, 2, 3, 4]);

const data = device.createBuffer({
  size: input.byteLength,
  usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_SRC | GPUBufferUsage.COPY_DST,
});
device.queue.writeBuffer(data, 0, input);
const out = device.createBuffer({
  size: input.byteLength,
  usage: GPUBufferUsage.MAP_READ | GPUBufferUsage.COPY_DST,
});

const pipeline = device.createComputePipeline({
  layout: 'auto',
  compute: {
    module: device.createShaderModule({
      code: \`
        @group(0) @binding(0) var<storage, read_write> v: array<f32>;
        @compute @workgroup_size(4)
        fn main(@builtin(global_invocation_id) id: vec3u) {
          if (id.x < arrayLength(&v)) { v[id.x] = v[id.x] * 2.0; }
        }\`,
    }),
  },
});

const commands = device.createCommandEncoder();
const pass = commands.beginComputePass();
pass.setPipeline(pipeline);
pass.setBindGroup(0, device.createBindGroup({
  layout: pipeline.getBindGroupLayout(0),
  entries: [{ binding: 0, resource: { buffer: data } }],
}));
pass.dispatchWorkgroups(Math.ceil(input.length / 4));
pass.end();
commands.copyBufferToBuffer(data, 0, out, 0, input.byteLength);
device.queue.submit([commands.finish()]);

await out.mapAsync(GPUMapMode.READ);
console.log([...new Float32Array(out.getMappedRange())]); // [2, 4, 6, 8]`, "", "js"]]],
      ["Dùng qua thư viện", "Using it through a library",
        "Đa số dự án không viết WebGPU trực tiếp. Three.js có renderer riêng và tự lùi về WebGL 2 khi máy không hỗ trợ.",
        "Most projects never write WebGPU by hand. Three.js has a renderer for it and falls back to WebGL 2 by itself.",
        [[`import * as THREE from 'three/webgpu';

const renderer = new THREE.WebGPURenderer({ antialias: true });
await renderer.init();
renderer.setSize(innerWidth, innerHeight);
document.body.append(renderer.domElement);`, "", "js"]]]
    ]]
];
