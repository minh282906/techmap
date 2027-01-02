LESSONS["coc-coc"] = [
    ["Cốc Cốc với người làm web", "Cốc Cốc for web developers", [
      ["Cho máy tìm kiếm đọc trang", "Letting search engines in",
        "Dấu * đã gồm cả máy quét của Cốc Cốc. Chỉ ghi riêng khi muốn luật khác.",
        "The * already covers Cốc Cốc's crawler. Add a separate entry only for different rules.",
        [[`User-agent: *
Disallow: /admin/

User-agent: coccocbot-web
Allow: /
Disallow: /admin/

Sitemap: https://example.com/sitemap.xml`, "", "text"]]],
      ["Khai báo trang tiếng Việt", "Declaring a Vietnamese page",
        "Khai ngôn ngữ đúng giúp trình duyệt chọn từ điển, ngắt dòng và đọc trang chuẩn.",
        "The right language helps browsers pick dictionaries, break lines and read pages aloud.",
        [[`<!doctype html>
<html lang="vi">
<head>
  <meta charset="utf-8">
  <title>Tìm phòng trọ</title>
</head>
<body>
  <input name="q" type="search" placeholder="Nhập tên đường">
</body>
</html>`, "", "html"]]]
    ]]
];
