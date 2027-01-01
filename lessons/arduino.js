LESSONS["arduino"] = [
    ["Dùng Arduino", "Using Arduino", [
      ["Đèn nhấp nháy", "Blinking a light",
        "Bài đầu tiên của mọi người. Board nào cũng có sẵn một đèn nhỏ.",
        "Everyone's first program. Most boards have a small light built in.",
        [[`void setup() {
  pinMode(LED_BUILTIN, OUTPUT);
}

void loop() {
  digitalWrite(LED_BUILTIN, HIGH);
  delay(500);
  digitalWrite(LED_BUILTIN, LOW);
  delay(500);
}`, "", "cpp"]]],
      ["Đọc cảm biến", "Reading a sensor",
        "Chân analog trả về một con số theo điện áp. Mở Serial Monitor để xem.",
        "An analog pin returns a number that follows the voltage. Open the Serial Monitor to see it.",
        [[`void setup() {
  Serial.begin(9600);
}

void loop() {
  int light = analogRead(A0);
  Serial.println(light);
  delay(200);
}`, "", "cpp"]]],
      ["Làm hai việc cùng lúc", "Doing two things at once",
        "`delay` làm cả board đứng chờ. So giờ bằng `millis` thì vẫn đọc được nút bấm trong lúc đèn nhấp nháy.",
        "`delay` freezes the whole board. Compare times with `millis` and it can still read a button while the light blinks.",
        [[`unsigned long last = 0;
bool on = false;

void loop() {
  if (millis() - last >= 500) {
    last = millis();
    on = !on;
    digitalWrite(LED_BUILTIN, on);
  }
  // read buttons here, nothing is blocked
}`, "", "cpp"]]],
      ["Dùng dòng lệnh", "From the command line",
        "Arduino CLI làm được mọi việc của IDE, hợp để chạy trong script.",
        "Arduino CLI does everything the IDE does and suits scripts.",
        [[`arduino-cli core install arduino:avr
arduino-cli compile --fqbn arduino:avr:uno Blink
arduino-cli upload -p COM3 --fqbn arduino:avr:uno Blink`, "", "sh"]]]
    ]]
];
