LESSONS["zephyr"] = [
    ["Dùng Zephyr", "Using Zephyr", [
      ["Tải và build", "Downloading and building",
        "`west` là công cụ lo cả tải mã nguồn, build và nạp. Nên tạo môi trường ảo Python trước.",
        "`west` handles downloading, building and flashing. Create a Python virtual environment first.",
        [[`pip install west
west init -m https://github.com/zephyrproject-rtos/zephyr ~/zephyrproject
cd ~/zephyrproject
west update
west packages pip --install
west sdk install
cd zephyr
west build -p always -b <your-board-name> samples/basic/blinky
west flash`, "", "sh"]]],
      ["Code không phụ thuộc board", "Code that fits any board",
        "`led0` được định nghĩa trong Devicetree của từng board.",
        "`led0` is defined in each board's Devicetree.",
        [[`#include <zephyr/kernel.h>
#include <zephyr/drivers/gpio.h>

static const struct gpio_dt_spec led = GPIO_DT_SPEC_GET(DT_ALIAS(led0), gpios);

int main(void)
{
    gpio_pin_configure_dt(&led, GPIO_OUTPUT_ACTIVE);
    while (1) {
        gpio_pin_toggle_dt(&led);
        k_msleep(500);
    }
}`, "", "c"]]],
      ["Chọn tính năng", "Choosing features",
        "File `prj.conf` bật đúng thứ cần, phần khác không vào firmware.",
        "`prj.conf` turns on only what you need; the rest stays out of the firmware.",
        [[`CONFIG_GPIO=y
CONFIG_LOG=y
CONFIG_BT=y
CONFIG_BT_PERIPHERAL=y`, "", "ini"]]]
    ]]
];
