LESSONS["node-red"] = [
    ["Dùng Node-RED", "Using Node-RED", [
      ["Cài và mở", "Installing and opening",
        "Cần Node.js. Chạy xong mở http://localhost:1880. Trên Windows bỏ chữ sudo.",
        "Needs Node.js. Then open http://localhost:1880. On Windows, leave out sudo.",
        [[`sudo npm install -g node-red
node-red`, "", "sh"],
        [`docker run -it -p 1880:1880 -v node_red_data:/data --name mynodered nodered/node-red`, "", "sh"]]],
      ["Khối function", "The function block",
        "Nhận tin nhiệt độ, chỉ cho qua khi nóng quá 30 độ. Trả về `null` là dừng ở đó.",
        "Takes a temperature message and lets it through only above 30 degrees. Returning `null` stops it there.",
        [[`const t = Number(msg.payload);
if (t <= 30) return null;
msg.payload = \`Too hot: \${t} C\`;
return msg;`, "", "js"]]],
      ["Một luồng hay gặp", "A common flow",
        "Kéo bốn khối rồi nối từ trái sang phải.",
        "Drag out four blocks and wire them from left to right.",
        [[`[mqtt in: home/bedroom/temp] > [function: over 30?] > [limit: 1 per hour] > [telegram]`, "", "text"]]]
    ]]
];
