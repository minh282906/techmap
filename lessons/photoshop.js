LESSONS["photoshop"] = [
    ["Dùng Photoshop", "Using Photoshop", [
      ["Sửa mà không phá ảnh gốc", "Editing without damaging the original",
        "Dùng mask thay cho tẩy, adjustment layer thay cho chỉnh màu trực tiếp, smart object trước khi thu nhỏ. Nhờ vậy mở lại sau một tháng vẫn sửa được từng bước.",
        "Use masks instead of the eraser, adjustment layers instead of direct colour changes, and smart objects before shrinking. A month later every step can still be changed.",
        [[`Ctrl+J       duplicate layer        Ctrl+G       group layers
Ctrl+T       free transform         Ctrl+Alt+G   clipping mask
B            brush                  [  ]         brush size
X            swap colours           D            black and white
Mask: black hides, white shows, grey is partly transparent`, "", "text"]]],
      ["Xuất ảnh cho web", "Exporting for the web",
        "Ảnh chụp dùng JPEG hoặc WebP, ảnh cần nền trong suốt dùng PNG hoặc WebP. Xuất đúng cỡ hiển thị và bản gấp đôi cho màn hình nét cao, chuyển về sRGB để màu không lệch.",
        "Use JPEG or WebP for photos, and PNG or WebP when you need transparency. Export at display size plus a double-size copy for sharp screens, and convert to sRGB so colours stay right.",
        [[`<img src="banner-800.webp"
     srcset="banner-800.webp 800w, banner-1600.webp 1600w"
     sizes="(max-width: 800px) 100vw, 800px"
     width="800" height="400" alt="Giày chạy bộ màu đỏ">`, "", "html"]]],
      ["Texture cho game", "Game textures",
        "Texture thường có cạnh là lũy thừa của 2 để GPU nén và tạo mipmap tốt. Dùng Filter > Other > Offset dời ảnh nửa khung để lộ đường nối, rồi sửa cho liền mạch.",
        "Texture sides are usually powers of two so the GPU can compress them and build mipmaps well. Use Filter > Other > Offset to shift the image by half, exposing the seam to paint over.",
        [[`Size        512  1024  2048  4096
Offset      1024 px texture -> 512 right, 512 down, Wrap Around
Normal map  not a colour image: turn sRGB off in the engine`, "", "text"]]],
      ["Script JavaScript", "JavaScript scripting",
        "File `.psjs` chạy bằng File > Scripts > Browse, viết được JavaScript hiện đại. Script này liệt kê các layer ngoài cùng kèm kích thước, tiện khi giao ảnh cho dev.",
        "Run a `.psjs` file with File > Scripts > Browse. It accepts modern JavaScript. This one lists top-level layers with their sizes, handy when passing images to developers.",
        [[`const { app, core } = require("photoshop");

const lines = app.activeDocument.layers.map((layer) => {
  const b = layer.bounds;
  return \`\${layer.name}: \${b.right - b.left} x \${b.bottom - b.top}\`;
});
await core.showAlert({ message: lines.join("\\n") });`, "", "js"]]]
    ]]
];
