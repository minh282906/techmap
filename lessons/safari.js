LESSONS["safari"] = [
    ["Làm web cho WebKit", "Developing for WebKit", [
      ["Web Inspector", "Web Inspector",
        "Bật menu Develop trong phần Advanced của Settings. Trên iPhone bật Web Inspector rồi cắm cáp vào Mac để debug trang đang mở. Không có Mac thì dùng dịch vụ máy thật trên cloud.",
        "Turn on the Develop menu under Advanced in Settings. On an iPhone enable Web Inspector and connect it to a Mac to debug the open page. Without a Mac, use a cloud service with real devices.",
        []],
      ["Lỗi hay gặp trên iPhone", "Common iPhone issues",
        "Dùng `dvh` thay `vh` vì thanh địa chỉ co giãn. Ô nhập có chữ dưới 16px khiến trang tự phóng to. Video tự chạy cần `muted` và `playsinline`.",
        "Use `dvh` instead of `vh`, since the address bar resizes. Inputs under 16px make the page zoom in. Autoplaying video needs `muted` and `playsinline`.",
        [[`.screen { min-height: 100dvh; padding-bottom: env(safe-area-inset-bottom); }
input, select, textarea { font-size: 16px; }`, ""],
        [`<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<video autoplay muted loop playsinline src="intro.mp4"></video>`, ""]]],
      ["Web app trên màn hình chính", "Home Screen web apps",
        "Push chỉ chạy khi người dùng đã thêm trang vào màn hình chính, và phải xin quyền sau một lần bấm. Dữ liệu lưu bằng script có thể bị xóa sau bảy ngày không dùng.",
        "Push works only after the user adds the site to the Home Screen, and permission must be requested from a tap. Script-written storage may be deleted after seven days without use.",
        [[`{
  "name": "Shop",
  "start_url": "/",
  "display": "standalone",
  "icons": [{ "src": "/icon-512.png", "sizes": "512x512", "type": "image/png" }]
}`, ""]]]
    ]]
];
