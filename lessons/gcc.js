LESSONS["gcc"] = [
    ["Dùng GCC", "Using GCC", [
      ["Biên dịch và chạy", "Compiling and running",
        "`-o` đặt tên file ra. Không có thì tên là `a.out`.",
        "`-o` names the output. Without it you get `a.out`.",
        [[`gcc -Wall -Wextra -g main.c -o main
./main

g++ -std=c++20 -Wall main.cpp -o main`, "", "sh"]]],
      ["Xem từng bước", "Seeing each step",
        "Dừng lại ở từng chặng để hiểu chuyện gì xảy ra.",
        "Stop at each stage to see what happens.",
        [[`gcc -E main.c -o main.i    # after #include and #define
gcc -S main.c -o main.s    # assembly
gcc -c main.c -o main.o    # object file
gcc main.o util.o -lm -o main    # link, with the maths library`, "", "sh"]]],
      ["Bắt lỗi bộ nhớ", "Catching memory errors",
        "Chương trình dừng ngay chỗ sai và chỉ đúng dòng.",
        "The program stops at the mistake and names the line.",
        [[`#include <stdio.h>

int main(void) {
    int a[3] = {1, 2, 3};
    int i = 3;
    printf("%d\\n", a[i]);   /* one past the end */
    return 0;
}`, "", "c"],
        [`gcc -g -fsanitize=address,undefined bug.c -o bug
./bug`, "", "sh"]]]
    ]]
];
