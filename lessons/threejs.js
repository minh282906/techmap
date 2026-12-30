LESSONS["threejs"] = [
    ["Dùng Three.js", "Using Three.js", [
      ["Cảnh, camera, renderer", "Scene, camera, renderer",
        "Ba thứ bắt buộc: scene chứa vật thể, camera chọn góc nhìn, renderer vẽ ra canvas. Giới hạn pixel ratio ở 2 để màn hình mật độ cao không quá tải.",
        "Three things are required: a scene for objects, a camera for the view and a renderer that draws to a canvas. Cap the pixel ratio at 2 so dense screens don't overload the GPU.",
        [[`const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(60, innerWidth / innerHeight, 0.1, 100);
camera.position.z = 4;
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(innerWidth, innerHeight);
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
document.body.append(renderer.domElement);

const cube = new THREE.Mesh(new THREE.BoxGeometry(), new THREE.MeshStandardMaterial({ color: "tomato" }));
scene.add(cube, new THREE.HemisphereLight("white", "gray", 2));
renderer.setAnimationLoop((time) => {
  cube.rotation.y = time / 1000;
  renderer.render(scene, camera);
});`, ""]]],
      ["Nạp model", "Loading models",
        "Dùng định dạng glTF hoặc GLB. Nén bằng Draco hoặc Meshopt và giảm texture trước khi đưa lên web.",
        "Use glTF or GLB files. Compress with Draco or Meshopt and shrink textures before shipping them.",
        [[`import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";

const { scene: model } = await new GLTFLoader().loadAsync("/chair.glb");
scene.add(model);
new OrbitControls(camera, renderer.domElement);`, ""]]],
      ["Hiệu năng và bộ nhớ", "Performance and memory",
        "Số draw call quan trọng hơn số đa giác. Vẽ nhiều vật giống nhau bằng `InstancedMesh`. Geometry, material, texture không tự giải phóng, phải gọi `dispose`.",
        "Draw calls matter more than polygon count. Draw many identical objects with `InstancedMesh`. Geometries, materials and textures aren't freed automatically: call `dispose`.",
        [[`const trees = new THREE.InstancedMesh(geometry, material, 1000);
const matrix = new THREE.Matrix4();
for (let i = 0; i < 1000; i++) {
  matrix.setPosition(Math.random() * 50, 0, Math.random() * 50);
  trees.setMatrixAt(i, matrix);
}
scene.add(trees);
console.log(renderer.info.render.calls);
geometry.dispose(); material.dispose();`, ""]]]
    ]]
];
