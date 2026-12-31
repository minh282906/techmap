LESSONS["photopea"] = [
    ["Dùng Photopea", "Using Photopea", [
      ["Lấy ảnh từ file PSD", "Getting assets out of a PSD",
        "Kéo file PSD thả vào trang là mở, file ở lại trên máy bạn. Bật Auto-Select ở công cụ Move rồi bấm vào hình để biết nó thuộc layer nào. Chuột phải vào layer, chọn Export As để lưu riêng layer đó.",
        "Drop a PSD onto the page to open it; the file stays on your machine. Turn on Auto-Select in the Move tool and click a shape to find its layer. Right-click the layer and choose Export As to save it alone.",
        [[`V            move, select a layer      Ctrl+T    free transform
M            marquee, shows size       Ctrl+J    duplicate layer
I            eyedropper, colour code   T         read font and text size
File > Export As > PNG, JPG, WebP, SVG`, "", "text"]]],
      ["Mở sẵn ảnh bằng link", "Opening an image from a link",
        "Phần sau dấu `#` là JSON cấu hình, nên một nút trên web của bạn mở được Photopea với đúng ảnh cần sửa. Server chứa ảnh phải gửi header `Access-Control-Allow-Origin`, nếu không Photopea không đọc được.",
        "The part after `#` is a JSON config, so a button on your site can open Photopea with the right image. The image's server must send the `Access-Control-Allow-Origin` header, or Photopea can't read it.",
        [[`const config = {
  files: ["https://example.com/banner.psd"],
  script: "app.activeDocument.rotateCanvas(90);"
};
const url = "https://www.photopea.com#" + encodeURIComponent(JSON.stringify(config));
console.log(url.slice(0, 60) + "...");
console.log(JSON.parse(decodeURIComponent(url.split("#")[1])).files[0]);`, "https://www.photopea.com#%7B%22files%22%3A%5B%22https%3A%2F%...\nhttps://example.com/banner.psd", "js"]]],
      ["Đổi PSD sang PNG ngay trên web", "Converting PSD to PNG on your page",
        "Nhúng Photopea vào iframe rồi gửi tin nhắn: gửi ArrayBuffer là mở file, gửi chuỗi là chạy script. Xong mỗi việc nó báo lại `done`. File không rời trình duyệt nên không cần server xử lý ảnh. Link phải có phần cấu hình sau `#` (ở đây là `{}` rỗng), thiếu thì iframe chỉ hiện trang giới thiệu.",
        "Embed Photopea in an iframe and send messages: an ArrayBuffer opens a file, a string runs a script. It replies `done` after each one. Files never leave the browser, so no image server is needed. The link needs a config after `#` (here an empty `{}`), otherwise the iframe only shows the landing page.",
        [[`const frame = document.querySelector("iframe");   // src="https://www.photopea.com#%7B%7D"

function send(message) {
  return new Promise((resolve) => {
    const results = [];
    addEventListener("message", function listen(e) {
      if (e.source !== frame.contentWindow) return;
      if (e.data !== "done") return results.push(e.data);
      removeEventListener("message", listen);
      resolve(results);
    });
    frame.contentWindow.postMessage(message, "*");
  });
}

// Gọi sau khi iframe đã gửi "done" lần đầu
async function toPng(file) {
  await send(await file.arrayBuffer());
  const [png] = await send('app.activeDocument.saveToOE("png");');
  return new Blob([png], { type: "image/png" });
}`, "", "js"]]],
      ["Script theo kiểu Photoshop", "Photoshop-style scripts",
        "Mở File > Script rồi dán code. Cách gọi giống script `.jsx` của Photoshop: `app.activeDocument`, `layers`, `bounds`. Script này liệt kê các layer ngoài cùng kèm kích thước.",
        "Open File > Script and paste the code. Calls follow Photoshop's `.jsx` scripts: `app.activeDocument`, `layers`, `bounds`. This one lists top-level layers with their sizes.",
        [[`var doc = app.activeDocument;
var lines = [];
for (var i = 0; i < doc.layers.length; i++) {
  var b = doc.layers[i].bounds;
  lines.push(doc.layers[i].name + ": " + (b[2] - b[0]) + " x " + (b[3] - b[1]));
}
alert(lines.join("\\n"));`, "", "js"]]]
    ]]
];
