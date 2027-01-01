LESSONS["platformio"] = [
    ["Dùng PlatformIO", "Using PlatformIO", [
      ["File cấu hình", "The config file",
        "Cài extension PlatformIO trong VS Code, tạo dự án rồi xem file này.",
        "Install the PlatformIO extension in VS Code, create a project and look at this file.",
        [[`[env:esp32dev]
platform = espressif32
board = esp32dev
framework = arduino
monitor_speed = 115200
lib_deps =
    bblanchon/ArduinoJson@^7`, "", "ini"]]],
      ["Lệnh hay dùng", "Common commands",
        "Giống các nút ở thanh dưới của VS Code.",
        "The same as the buttons in VS Code's bottom bar.",
        [[`pio run                 # build
pio run -t upload       # flash
pio device monitor      # read the serial port
pio test                # run tests`, "", "sh"]]],
      ["Build trong GitHub Actions", "Building in GitHub Actions",
        "Mỗi lần push đều biết firmware còn build được không.",
        "Each push tells you whether the firmware still builds.",
        [[`name: Firmware
on: push
jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-python@v5
        with: { python-version: '3.13' }
      - run: pip install platformio
      - run: pio run`, "", "yaml"]]]
    ]]
];
