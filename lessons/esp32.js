LESSONS["esp32"] = [
    ["Dùng ESP32", "Using ESP32", [
      ["Nối Wi-Fi bằng Arduino", "Joining Wi-Fi with Arduino",
        "Mật khẩu để trong file riêng `secrets.h` và thêm file đó vào `.gitignore`.",
        "Keep the password in a separate `secrets.h` and add that file to `.gitignore`.",
        [[`#include <WiFi.h>
#include "secrets.h"   // WIFI_NAME, WIFI_PASS

void setup() {
  Serial.begin(115200);
  WiFi.begin(WIFI_NAME, WIFI_PASS);
  while (WiFi.status() != WL_CONNECTED) delay(300);
  Serial.println(WiFi.localIP());
}

void loop() {}`, "", "cpp"]]],
      ["Gửi số liệu lên server", "Sending data to a server",
        "Server chỉ là một API bình thường nhận JSON.",
        "The server is just an ordinary API that accepts JSON.",
        [[`#include <HTTPClient.h>

void sendTemp(float t) {
  HTTPClient http;
  http.begin("http://192.168.1.10:3000/readings");
  http.addHeader("Content-Type", "application/json");
  int code = http.POST("{\\"temp\\":" + String(t, 1) + "}");
  Serial.println(code);
  http.end();
}`, "", "cpp"]]],
      ["Ngủ để tiết kiệm pin", "Sleeping to save battery",
        "Tỉnh dậy sau 10 phút, chương trình chạy lại từ `setup`.",
        "It wakes after 10 minutes and the program starts again from `setup`.",
        [[`esp_sleep_enable_timer_wakeup(10ULL * 60 * 1000000);  // microseconds
esp_deep_sleep_start();`, "", "cpp"]]]
    ]]
];
