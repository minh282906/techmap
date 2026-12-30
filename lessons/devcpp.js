LESSONS["devcpp"] = [
    ["Dùng Dev-C++", "Using Dev-C++", [
      ["Chương trình đầu tiên", "Your first program",
        "Tạo Source File mới, lưu đuôi `.cpp`, bấm `F11` để biên dịch và chạy.",
        "Create a new Source File, save it as `.cpp`, and press `F11` to compile and run.",
        [[`#include <iostream>
using namespace std;

int main() {
    int n;
    cout << "n = ";
    cin >> n;
    cout << "n * n = " << n * n << endl;
    return 0;
}`, "", "cpp"]]],
      ["Phím tắt", "Shortcuts",
        "Biên dịch lỗi thì nhìn dòng đầu tiên trong bảng Compiler trước, các dòng sau thường là lỗi kéo theo.",
        "When a build fails, read the first line in the Compiler panel; later ones are often knock-on errors.",
        [[`F9     compile
F10    run
F11    compile and run
F12    rebuild all
F5     debug`, "", "text"]]],
      ["Bật chuẩn C++ mới và cảnh báo", "Newer C++ and warnings",
        "Vào Tools, Compiler Options, thêm các cờ này vào ô lệnh gọi compiler. `-Wall` báo nhiều lỗi hay gặp như biến chưa gán giá trị.",
        "Go to Tools, Compiler Options and add these flags to the compiler command box. `-Wall` catches common mistakes such as uninitialised variables.",
        [[`-std=c++17 -Wall -Wextra -g`, "", "text"]]]
    ]]
];
