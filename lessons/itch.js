LESSONS["itch"] = [
    ["Phát hành trên itch.io", "Publishing on itch.io", [
      ["Đăng game HTML5", "Uploading an HTML5 game",
        "Nén thư mục build có `index.html` ở gốc, tải lên rồi chọn chơi trong trình duyệt. Đường dẫn trong game phải là tương đối, và phân biệt hoa thường.",
        "Zip the build with `index.html` at the root, upload it and choose to play in the browser. Paths must be relative and are case-sensitive.",
        [[`cd dist && zip -r ../game.zip .`, "", "sh"]]],
      ["butler", "butler",
        "butler chỉ đẩy phần thay đổi. Mỗi nền tảng một channel, tên channel giúp itch nhận ra hệ điều hành.",
        "butler pushes only differences. Use one channel per platform; its name tells itch which OS it's for.",
        [[`butler login
butler push dist an/my-game:html5 --userversion 1.2.0
butler push build/win an/my-game:windows
butler status an/my-game`, "", "sh"]]],
      ["Trang game và bản thử", "The page and playtests",
        "Để trang ở chế độ Restricted kèm mật khẩu hoặc key khi cần thử kín. GIF gameplay ngắn ở đầu trang có ích hơn mô tả dài. Devlog giúp người theo dõi biết có bản mới.",
        "Keep the page Restricted with a password or keys for closed tests. A short gameplay GIF at the top helps more than long text. Devlogs tell followers about new versions.",
        []]
    ]]
];
