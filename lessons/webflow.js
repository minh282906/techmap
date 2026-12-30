LESSONS["webflow"] = [
    ["Dùng Webflow", "Using Webflow", [
      ["Class và khối", "Classes and boxes",
        "Webflow là giao diện trực quan của HTML và CSS. Style gắn theo class, nên sửa class dùng chung là đổi mọi nơi. Combo class ghi đè một phần, giống `.button.is-small`.",
        "Webflow is a visual interface to HTML and CSS. Styles belong to classes, so editing a shared class changes it everywhere. A combo class overrides part of it, like `.button.is-small`.",
        []],
      ["CMS Collection", "CMS Collections",
        "Collection là một bảng có các trường. Collection Page sinh một trang cho mỗi mục, Collection List hiện danh sách ở trang khác. Kiểm tra giới hạn số mục theo gói trước khi chọn cho blog lớn.",
        "A Collection is a table with fields. A Collection Page generates one page per item, and a Collection List shows items elsewhere. Check your plan's item limit before using it for a large blog.",
        []],
      ["Code riêng và xuất site", "Custom code and export",
        "Chèn script trong phần cài đặt trang hoặc khối Embed. Xuất code được HTML, CSS, JS nhưng CMS và form không chạy ngoài Webflow. Đẩy dữ liệu tự động thì dùng Data API.",
        "Add scripts in page settings or an Embed block. Code export gives you HTML, CSS and JS, but the CMS and forms don't work outside Webflow. Automate content through the Data API.",
        [[`curl -X POST "https://api.webflow.com/v2/collections/$COLLECTION/items" \\
  -H "Authorization: Bearer $WEBFLOW_TOKEN" -H "Content-Type: application/json" \\
  -d '{"fieldData": {"name": "Hello", "slug": "hello"}}'`, "", "sh"]]]
    ]]
];
