LESSONS["freertos"] = [
    ["Dùng FreeRTOS", "Using FreeRTOS", [
      ["Hai task chạy song song", "Two tasks side by side",
        "Mỗi task là một vòng lặp vô tận có chỗ nhường CPU.",
        "Each task is an endless loop with a point where it yields the CPU.",
        [[`void blink(void *arg) {
  for (;;) { toggle_led(); vTaskDelay(pdMS_TO_TICKS(500)); }
}

void sensor(void *arg) {
  for (;;) { read_sensor(); vTaskDelay(pdMS_TO_TICKS(50)); }
}

xTaskCreate(blink,  "blink",  2048, NULL, 1, NULL);
xTaskCreate(sensor, "sensor", 4096, NULL, 2, NULL);  // higher priority`, "", "c"]]],
      ["Gửi dữ liệu qua queue", "Passing data through a queue",
        "Task nhận sẽ ngủ tới khi có dữ liệu, không tốn CPU.",
        "The receiving task sleeps until data arrives and uses no CPU.",
        [[`QueueHandle_t q = xQueueCreate(10, sizeof(float));

// in the sensor task
float t = read_temp();
xQueueSend(q, &t, 0);

// in the network task
float got;
if (xQueueReceive(q, &got, portMAX_DELAY)) send_to_server(got);`, "", "c"]]],
      ["Thời gian thực nghĩa là gì", "What real time means",
        "Không phải nhanh nhất, mà là luôn kịp hạn.",
        "Not the fastest, but always within the deadline.",
        [[`Airbag      must fire within milliseconds, every time
Motor       must be updated at a steady rhythm
Web page    a late reply is annoying, not dangerous`, "", "text"]]]
    ]]
];
