LESSONS["raspberry-pi"] = [
    ["Dùng Raspberry Pi", "Using Raspberry Pi", [
      ["Cài không cần màn hình", "Setting up without a screen",
        "Trong Raspberry Pi Imager, đặt sẵn tên máy, Wi-Fi và bật SSH trước khi ghi thẻ. Cắm điện rồi vào từ laptop.",
        "In Raspberry Pi Imager, set the host name and Wi-Fi and turn on SSH before writing the card. Power it up and sign in from your laptop.",
        [[`ssh an@raspberrypi.local
sudo apt update && sudo apt full-upgrade
sudo raspi-config`, "", "sh"]]],
      ["Bật đèn bằng Python", "A light with Python",
        "gpiozero có sẵn trên Raspberry Pi OS. Nối LED kèm điện trở 330 ohm vào chân GPIO 17.",
        "gpiozero comes with Raspberry Pi OS. Connect an LED with a 330 ohm resistor to GPIO 17.",
        [[`from gpiozero import LED, Button
from signal import pause

led = LED(17)
button = Button(2)
button.when_pressed = led.on
button.when_released = led.off
pause()`, "", "python"]]],
      ["Làm server nhỏ", "A small server",
        "Cài Docker rồi chạy app như trên mọi máy Linux khác. Chọn image có bản arm64.",
        "Install Docker and run apps as on any Linux machine. Pick images with an arm64 version.",
        [[`curl -fsSL https://get.docker.com | sh
sudo docker run -d --restart unless-stopped -p 80:80 nginx`, "", "sh"]]]
    ]]
];
