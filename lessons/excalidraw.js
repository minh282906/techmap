LESSONS["excalidraw"] = [
    ["Dùng Excalidraw", "Using Excalidraw", [
      ["Phím tắt hay dùng", "Handy shortcuts",
        "Nhớ vài phím này là vẽ nhanh hơn hẳn.",
        "These few keys make drawing much faster.",
        [[`R   rectangle        O   ellipse
A   arrow            L   line
T   text             P   pen
V   select           E   eraser
Double-click a shape to write inside it`, "", "text"]]],
      ["Nhúng vào app React", "Embedding in a React app",
        "Khung bao ngoài phải có chiều cao, vì bảng vẽ giãn theo nó.",
        "The wrapper needs a height, because the canvas fills it.",
        [[`npm install react react-dom @excalidraw/excalidraw`, "", "sh"],
        [`import { Excalidraw } from "@excalidraw/excalidraw";
import "@excalidraw/excalidraw/index.css";

export default function Board() {
  return (
    <div style={{ height: "100vh" }}>
      <Excalidraw />
    </div>
  );
}`, "", "jsx"]]]
    ]]
];
