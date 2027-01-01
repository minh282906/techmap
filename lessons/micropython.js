LESSONS["micropython"] = [
    ["Dùng MicroPython", "Using MicroPython", [
      ["Nhấp nháy", "Blinking",
        "Lưu thành `main.py` trên board để tự chạy khi bật nguồn. Số chân tùy board.",
        "Save it as `main.py` on the board to run at power-on. The pin number depends on your board.",
        [[`from machine import Pin
from time import sleep

led = Pin(2, Pin.OUT)
while True:
    led.value(not led.value())
    sleep(0.5)`, "", "python"]]],
      ["Nối Wi-Fi", "Joining Wi-Fi",
        "Chạy trên ESP32 và Pico W.",
        "Works on ESP32 and Pico W.",
        [[`import network, time

wlan = network.WLAN(network.STA_IF)
wlan.active(True)
wlan.connect("my-wifi", "my-password")
while not wlan.isconnected():
    time.sleep(0.3)
print(wlan.ifconfig()[0])`, "", "python"]]],
      ["Chép file bằng dòng lệnh", "Copying files from the terminal",
        "Dấu hai chấm là bộ nhớ của board.",
        "The colon means the board's storage.",
        [[`pip install mpremote
mpremote run test.py
mpremote cp main.py :main.py
mpremote repl`, "", "sh"]]]
    ]]
];
