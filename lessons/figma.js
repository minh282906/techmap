LESSONS["figma"] = [
    ["Dùng Figma", "Using Figma", [
      ["Auto layout", "Auto layout",
        "Auto layout tương ứng với flexbox: hướng, gap, padding, căn hàng. Hug là vừa nội dung, Fill là chiếm phần còn lại, Fixed là kích thước cố định.",
        "Auto layout maps to flexbox: direction, gap, padding and alignment. Hug fits the content, Fill takes the remaining space and Fixed sets a size.",
        [[`Shift+A      add auto layout        Ctrl+Alt+K   create a component
Ctrl+D       duplicate              Ctrl+G       group
Alt + hover  measure distances      Shift+1      zoom to fit`, "", "text"]]],
      ["Component và variable", "Components and variables",
        "Component có variant cho từng trạng thái, sửa bản gốc là mọi instance đổi theo. Variable giữ màu và khoảng cách, có mode cho sáng và tối. Đặt tên trùng với token trong code.",
        "Components have variants for each state, and editing the main one updates every instance. Variables hold colours and spacing with light and dark modes. Name them the same as your code tokens.",
        [[`color/bg/default     ->  --color-bg-default
space/4              ->  --space-4
Button / size=sm, state=hover`, "", "text"]]],
      ["Giao cho dev", "Handing off to developers",
        "Dev Mode cho xem kích thước, token và xuất ảnh. CSS sinh ra chỉ để tham khảo, không nên chép nguyên. REST API lấy được file và ảnh để tự động xuất icon.",
        "Dev Mode shows sizes, tokens and exports. Treat the generated CSS as a reference rather than copying it. The REST API reads files and images, useful for exporting icons automatically.",
        [[`curl -H "X-Figma-Token: $FIGMA_TOKEN" "https://api.figma.com/v1/files/$FILE_KEY/nodes?ids=1:2"
curl -H "X-Figma-Token: $FIGMA_TOKEN" "https://api.figma.com/v1/images/$FILE_KEY?ids=1:2&format=svg"`, "", "sh"]]]
    ]]
];
