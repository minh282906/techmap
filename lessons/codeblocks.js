LESSONS["codeblocks"] = [
    ["Dùng Code::Blocks", "Using Code::Blocks", [
      ["Tạo project và chạy", "Create a project and run",
        "Chọn File, New, Project, Console application. Bấm `F9` để build rồi chạy.",
        "Choose File, New, Project, Console application. Press `F9` to build and run.",
        [[`#include <stdio.h>

int main(void) {
    int sum = 0;
    for (int i = 1; i <= 10; i++) sum += i;
    printf("sum = %d\\n", sum);
    return 0;
}`, "", "c"]]],
      ["Phím tắt build và debug", "Build and debug shortcuts",
        "Đặt breakpoint trước, rồi bấm `F8` để chạy tới đó.",
        "Set a breakpoint first, then press `F8` to run to it.",
        [[`Ctrl+F9    build
Ctrl+F10   run
F9         build and run
F5         toggle breakpoint
F8         start or continue debugging
F7         next line
Shift+F7   step into`, "", "text"]]],
      ["Build từ dòng lệnh", "Building from the command line",
        "Hữu ích khi muốn build tự động mà vẫn giữ project `.cbp`.",
        "Useful for automated builds that keep the `.cbp` project.",
        [[`codeblocks --no-splash-screen --build app.cbp --target=Release`, "", "bash"]]]
    ]]
];
