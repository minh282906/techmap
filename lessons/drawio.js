LESSONS["drawio"] = [
    ["Dùng draw.io", "Using draw.io", [
      ["Đặt sơ đồ vào README", "Putting a diagram in a README",
        "Chọn File > Export as > SVG và tích \"Include a copy of my diagram\".",
        "Choose File > Export as > SVG and tick \"Include a copy of my diagram\".",
        [[`![System overview](docs/system.drawio.svg)`, "", "markdown"]]],
      ["Quy ước cho dễ đọc", "Conventions that help",
        "Thống nhất vài luật nhỏ thì ai trong đội vẽ cũng ra giống nhau.",
        "A few small rules make everyone's diagrams look alike.",
        [[`Left to right   request flow
Solid arrow     synchronous call
Dashed arrow    event or queue
Cylinder        database
Dotted box      one server or network
Every arrow     has a label`, "", "text"]]]
    ]]
];
