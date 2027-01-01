# Bản đồ công nghệ

Xem tại https://minh282906.github.io/techmap/

Sổ tay công nghệ cá nhân, vẽ theo kiểu bản đồ tàu điện Nhật. Mỗi khâu làm ra một sản phẩm phần mềm là một tuyến, mỗi công nghệ là một ga.

- 19 tuyến, 433 ga, có tiếng Việt và tiếng Anh
- Mỗi ga có ưu nhược điểm, cách hoạt động, lưu ý khi dùng thật và so sánh với các ga thay thế được
- 2041 bài học, ga nào cũng có, kèm code mẫu
- Ga đã đóng (廃駅) ghi lại công nghệ từng nổi tiếng nay đã ngừng, và nên đi ga nào thay
- Bản đồ toàn mạng phóng to, thu nhỏ được
- Lộ trình theo thứ muốn làm: web bán hàng, app điện thoại, game 2D, game 3D...

## Các file

Ghi chú cho mình: sửa nội dung xong thì chạy `node tao-trang.cjs` rồi mới đẩy lên.

| File | Nội dung |
| --- | --- |
| `data.js`, `data.en.js` | Tuyến, nhóm, ga và mô tả ngắn |
| `terms.js`, `deep.js`, `history.js` | Từ khóa kỹ thuật, cách hoạt động, lịch sử |
| `lessons/` | Bài học và code mẫu, mỗi ga một file, chỉ tải khi mở trang đọc |
| `compare.js` | So sánh từng cặp ga, các ga liên quan |
| `plain.js` | Mỗi ga một câu bằng lời thường |
| `glossary.js` | Giải nghĩa thuật ngữ, hiện khi bấm |
| `closed.js` | Ga đã đóng |
| `routes.js` | Lộ trình từng ga |
| `rail.js`, `logos.js` | Màu tuyến, tên tiếng Nhật, logo |
| `app.js`, `style.css` | Trang chính và trang đọc |
| `ban-do.html` | Bản đồ toàn mạng |
| `tao-trang.cjs` | Tạo `vi/`, `en/`, `sitemap.xml` và danh sách ga trong `index.html` từ nội dung ở trên |
| `social-preview.png` | Ảnh xem trước khi chia sẻ link |
| `icons/` | Logo không có trong kho icon, một số tự vẽ |
| `favicon.svg`, `touch-icon.png` | Logo |

Logo lấy từ [Devicon](https://devicon.dev), [Simple Icons](https://simpleicons.org) và trang hoặc repo chính thức của từng dự án, riêng Flash Player, Chromium, WebKit, Gecko, Microsoft Store, Chrome Web Store, ROCm, IBM Cloud và WebSocket lấy từ Wikipedia, Wikimedia Commons, Pingora lấy từ bài của PythonHunter, Miniconda lấy từ bài của Vietnix. Assembly, Pascal, VPS, SSH, ripgrep, apt và WinGet dùng hình tự vẽ, không phải logo chính thức. Tên và logo thuộc về chủ sở hữu của chúng.
