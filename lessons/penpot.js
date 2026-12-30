LESSONS["penpot"] = [
    ["Dùng Penpot", "Using Penpot", [
      ["Layout theo CSS", "Layouts that match CSS",
        "Penpot dùng thẳng Flex và Grid của CSS, nên tab Inspect cho ra CSS sát với thiết kế. Design token lưu theo chuẩn W3C và xuất được ra JSON.",
        "Penpot uses CSS Flex and Grid directly, so the Inspect tab gives CSS close to the design. Design tokens follow the W3C format and export as JSON.",
        [[`{
  "color": {
    "bg": { "$value": "#0a0a0b", "$type": "color" },
    "accent": { "$value": "#8bc34a", "$type": "color" }
  }
}`, ""]]],
      ["Tự host", "Self-hosting",
        "Chạy bằng Docker Compose từ file chính thức. Tắt đăng ký tự do nếu chỉ dùng nội bộ, và sao lưu cả PostgreSQL lẫn thư mục assets.",
        "Run it with the official Docker Compose file. Disable open registration for internal use, and back up both PostgreSQL and the assets folder.",
        [[`curl -o docker-compose.yaml https://raw.githubusercontent.com/penpot/penpot/main/docker/images/docker-compose.yaml
docker compose -p penpot up -d`, "", "sh"]]]
    ]]
];
