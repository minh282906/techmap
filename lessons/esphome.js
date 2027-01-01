LESSONS["esphome"] = [
    ["Dùng ESPHome", "Using ESPHome", [
      ["Cảm biến nhiệt độ", "A temperature sensor",
        "Cảm biến DHT22 nối chân GPIO 4, đo mỗi phút.",
        "A DHT22 sensor on GPIO 4, read every minute.",
        [[`esphome:
  name: bedroom
esp32:
  board: esp32dev
  framework:
    type: esp-idf

wifi:
  ssid: !secret wifi_ssid
  password: !secret wifi_password
api:
ota:
  - platform: esphome
    password: !secret ota_password
logger:

sensor:
  - platform: dht
    pin: GPIO4
    model: DHT22
    temperature:
      name: Temperature
    humidity:
      name: Humidity
    update_interval: 60s`, "", "yaml"]]],
      ["Nạp vào board", "Flashing the board",
        "Lần đầu cắm cáp USB. Các lần sau nó tự tìm thiết bị trong mạng.",
        "Use a USB cable the first time. Later it finds the device on the network.",
        [[`pip install esphome
esphome run bedroom.yaml
esphome logs bedroom.yaml`, "", "sh"]]],
      ["Nút bấm điều khiển rơ-le", "A button that drives a relay",
        "Luật chạy ngay trên thiết bị, mất mạng vẫn hoạt động. Điện lưới 220 V nguy hiểm, phần đó để thợ điện làm.",
        "The rule runs on the device itself, even offline. Mains voltage is dangerous, so leave that wiring to an electrician.",
        [[`switch:
  - platform: gpio
    pin: GPIO5
    id: relay
    name: Lamp

binary_sensor:
  - platform: gpio
    pin:
      number: GPIO18
      mode: INPUT_PULLUP
      inverted: true
    name: Button
    on_press:
      - switch.toggle: relay`, "", "yaml"]]]
    ]]
];
