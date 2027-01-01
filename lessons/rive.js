LESSONS["rive"] = [
    ["Dùng Rive", "Using Rive", [
      ["Hiện trên web", "Showing it on the web",
        "`autoBind` nối sẵn dữ liệu mà người thiết kế đã đặt tên.",
        "`autoBind` connects the data the designer named.",
        [[`<canvas id="hero" width="400" height="400" role="img" aria-label="Waving robot"></canvas>`, "", "html"],
        [`import { Rive } from "@rive-app/canvas";

const rive = new Rive({
  src: "/robot.riv",
  canvas: document.getElementById("hero"),
  stateMachines: "Main",
  autoplay: true,
  autoBind: true,
  onLoad: () => rive.resizeDrawingSurfaceToCanvas(),
});`, "", "js"]]],
      ["Trong React", "In React",
        "`useRive` tự dọn khi component biến mất.",
        "`useRive` cleans up when the component goes away.",
        [[`import { useRive } from "@rive-app/react-canvas";

export function Robot() {
  const { RiveComponent } = useRive({
    src: "/robot.riv",
    stateMachines: "Main",
    autoplay: true,
  });
  return <RiveComponent style={{ width: 320, height: 320 }} />;
}`, "", "jsx"]]],
      ["Giảm chuyển động", "Reduced motion",
        "Người tắt chuyển động trong máy thì chỉ thấy khung đầu.",
        "People who turn off motion see only the first frame.",
        [[`const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

new Rive({
  src: "/robot.riv",
  canvas: document.getElementById("hero"),
  stateMachines: "Main",
  autoplay: !calm,
});`, "", "js"]]]
    ]]
];
