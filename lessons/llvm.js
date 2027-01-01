LESSONS["llvm"] = [
    ["Dùng Clang", "Using Clang", [
      ["Biên dịch", "Compiling",
        "Tùy chọn gần giống GCC, đổi tên lệnh là chạy.",
        "Options are nearly the same as GCC's, so just change the command.",
        [[`clang -Wall -Wextra -g main.c -o main
clang++ -std=c++20 -Wall main.cpp -o main`, "", "sh"]]],
      ["Định dạng và soát code", "Formatting and checking",
        "Dấu `--` cuối lệnh ngăn cách tùy chọn biên dịch.",
        "The final `--` separates the compiler options.",
        [[`clang-format -i main.cpp
clang-tidy main.cpp --checks="bugprone-*,performance-*" -- -std=c++20`, "", "sh"],
        [`# .clang-format
BasedOnStyle: Google
IndentWidth: 4
ColumnLimit: 100`, "", "yaml"]]],
      ["Nhìn LLVM IR", "Looking at LLVM IR",
        "So hai bản để thấy trình biên dịch tối ưu những gì.",
        "Compare the two to see what the optimiser does.",
        [[`clang -S -emit-llvm -O0 main.c -o plain.ll
clang -S -emit-llvm -O2 main.c -o optimised.ll`, "", "sh"]]]
    ]]
];
