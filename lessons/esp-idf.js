LESSONS["esp-idf"] = [
    ["Dùng ESP-IDF", "Using ESP-IDF", [
      ["Tạo, build, nạp", "Create, build, flash",
        "Cài bằng ESP-IDF Installation Manager rồi mở terminal của nó. Thoát màn hình monitor bằng Ctrl+].",
        "Install with the ESP-IDF Installation Manager and open its terminal. Leave the monitor with Ctrl+].",
        [[`idf.py create-project blink
cd blink
idf.py set-target esp32
idf.py build
idf.py -p COM3 flash monitor`, "", "sh"]]],
      ["Chương trình nhỏ nhất", "The smallest program",
        "Chương trình bắt đầu ở `app_main`. `vTaskDelay` nhường CPU cho việc khác chứ không đứng chờ.",
        "Programs start at `app_main`. `vTaskDelay` gives the CPU to other tasks instead of waiting idly.",
        [[`#include "freertos/FreeRTOS.h"
#include "freertos/task.h"
#include "driver/gpio.h"

void app_main(void)
{
    gpio_set_direction(GPIO_NUM_2, GPIO_MODE_OUTPUT);
    for (int on = 0;; on = !on) {
        gpio_set_level(GPIO_NUM_2, on);
        vTaskDelay(pdMS_TO_TICKS(500));
    }
}`, "", "c"]]],
      ["Đổi cấu hình", "Changing settings",
        "Menu này chứa hàng trăm lựa chọn. Kết quả lưu vào file `sdkconfig`.",
        "This menu holds hundreds of options. The result is saved in `sdkconfig`.",
        [[`idf.py menuconfig`, "", "sh"]]]
    ]]
];
