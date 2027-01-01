LESSONS["home-assistant"] = [
    ["Dùng Home Assistant", "Using Home Assistant", [
      ["Luật tự động đầu tiên", "A first automation",
        "Tạo bằng giao diện cũng được, phía sau nó là YAML như dưới.",
        "You can build it in the interface; behind the scenes it is YAML like this.",
        [[`alias: Hall light at night
triggers:
  - trigger: state
    entity_id: binary_sensor.hall_motion
    to: "on"
conditions:
  - condition: sun
    after: sunset
actions:
  - action: light.turn_on
    target:
      entity_id: light.hall`, "", "yaml"]]],
      ["Chạy bằng Docker", "Running it with Docker",
        "Cách này gọn nhưng không có kho app cài thêm như bản Home Assistant OS.",
        "Neat, but without the add-on store that Home Assistant OS has.",
        [[`services:
  homeassistant:
    image: ghcr.io/home-assistant/home-assistant:stable
    volumes:
      - ./config:/config
    network_mode: host
    restart: unless-stopped`, "", "yaml"]]],
      ["Gọi từ code của bạn", "Calling it from your code",
        "Tạo token trong trang hồ sơ người dùng, cất vào biến môi trường.",
        "Create a token on your profile page and keep it in an environment variable.",
        [[`curl -X POST http://homeassistant.local:8123/api/services/light/turn_on \\
  -H "Authorization: Bearer $HA_TOKEN" \\
  -H "Content-Type: application/json" \\
  -d '{"entity_id": "light.hall"}'`, "", "sh"]]]
    ]]
];
