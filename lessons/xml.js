LESSONS["xml"] = [
    ["Dùng XML", "Using XML", [
      ["Thẻ, thuộc tính, chữ", "Tags, attributes, text",
        "Chỉ có một thẻ gốc, thẻ nào mở thì phải đóng. Thẻ rỗng viết gọn là `<gift/>`. Tên thẻ phân biệt hoa thường.",
        "There is exactly one root tag, and every opened tag must be closed. An empty tag is written `<gift/>`. Tag names are case-sensitive.",
        [["<order id=\"7\">\n  <item qty=\"2\">Mouse</item>\n  <item qty=\"1\">Keyboard</item>\n  <gift/>\n</order>", ""]]],
      ["Đọc bằng Python", "Reading it in Python",
        "Thuộc tính và nội dung luôn là chữ, nên muốn tính toán phải tự đổi sang số.",
        "Attributes and content are always text, so convert them before doing arithmetic.",
        [["import xml.etree.ElementTree as ET\n\ntext = \"\"\"\n<order id=\"7\">\n  <item qty=\"2\">Mouse</item>\n  <item qty=\"1\">Keyboard</item>\n</order>\"\"\"\norder = ET.fromstring(text)\nfor item in order.findall(\"item\"):\n    print(item.text, int(item.get(\"qty\")))", "Mouse 2\nKeyboard 1"]]],
      ["Để thư viện lo ký tự đặc biệt", "Let a library handle special characters",
        "Dấu `&` và `<` trong nội dung làm hỏng file nếu ghép chuỗi bằng tay. Thư viện tự đổi thành `&amp;` và `&lt;`.",
        "A `&` or `<` in the content breaks a file built by joining strings. A library turns them into `&amp;` and `&lt;`.",
        [["import xml.etree.ElementTree as ET\n\nitem = ET.Element(\"item\", qty=\"1\")\nitem.text = \"Salt & pepper < 50g\"\nprint(ET.tostring(item, encoding=\"unicode\"))", "<item qty=\"1\">Salt &amp; pepper &lt; 50g</item>"]]],
      ["File lạ thì phải cẩn thận", "Be careful with untrusted files",
        "XML cho phép khai báo entity ở đầu file. Kẻ xấu lợi dụng để đọc file trên server hoặc làm đầy bộ nhớ. `defusedxml` chặn sẵn các kiểu này.",
        "XML allows entities to be declared at the top of a file. Attackers use them to read server files or fill up memory. `defusedxml` blocks these tricks.",
        [["# pip install defusedxml\nfrom defusedxml.ElementTree import parse\n\norder = parse(\"upload.xml\").getroot()\nprint(order.tag)", ""]]]
    ]]
];
