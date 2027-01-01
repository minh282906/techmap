LESSONS["stm32"] = [
    ["Dùng STM32", "Using STM32", [
      ["Các bước", "The steps",
        "CubeMX sinh khung dự án, bạn viết phần của mình vào đúng chỗ đánh dấu.",
        "CubeMX generates the project, and you write your part in the marked places.",
        [[`1. CubeMX     pick the board, set pins and clock
2. Generate   project for CubeIDE, VS Code or CMake
3. Code       between USER CODE BEGIN and USER CODE END
4. Flash      over the ST-LINK on the Nucleo board`, "", "text"]]],
      ["Nhấp nháy bằng HAL", "Blinking with HAL",
        "Viết ngoài vùng USER CODE thì lần sinh code sau sẽ bị xóa.",
        "Anything outside USER CODE is erased the next time code is generated.",
        [[`/* USER CODE BEGIN WHILE */
while (1)
{
  HAL_GPIO_TogglePin(LD2_GPIO_Port, LD2_Pin);
  HAL_Delay(500);
  /* USER CODE END WHILE */
}`, "", "c"]]],
      ["Ngắt: phản ứng ngay", "Interrupts: reacting at once",
        "Thay vì hỏi nút liên tục, để phần cứng gọi hàm khi nút được bấm. Trong hàm này chỉ làm việc thật ngắn.",
        "Instead of asking the button again and again, let the hardware call a function when it is pressed. Keep that function very short.",
        [[`volatile int pressed = 0;

void HAL_GPIO_EXTI_Callback(uint16_t pin)
{
  if (pin == B1_Pin) pressed = 1;
}`, "", "c"]]]
    ]]
];
