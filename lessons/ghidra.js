LESSONS["ghidra"] = [
    ["Dùng Ghidra", "Using Ghidra", [
      ["Cài và mở", "Installing and opening",
        "Cần JDK bản 64-bit theo yêu cầu ghi trong trang phát hành. Giải nén file zip rồi chạy, không có bộ cài.",
        "You need the 64-bit JDK named on the release page. Unzip and run; there is no installer.",
        [[`./ghidraRun          # Linux, macOS
ghidraRun.bat        # Windows`, "", "sh"]]],
      ["Tập với chương trình của mình", "Practising on your own program",
        "Viết một chương trình C nhỏ, biên dịch rồi mở bằng Ghidra. So code nó dịch ra với bản gốc là cách học nhanh nhất.",
        "Write a small C program, compile it and open it in Ghidra. Comparing its output with your original is the quickest way to learn.",
        [[`#include <stdio.h>

int check(int pin) { return pin * 3 == 3702; }

int main(void) {
    int pin;
    scanf("%d", &pin);
    puts(check(pin) ? "OK" : "No");
}`, "", "c"]]],
      ["Bài học cho người viết app", "The lesson for app developers",
        "Giấu khóa bí mật trong app không có tác dụng, vì ai cũng mở file ra đọc được. Hàm `check` ở trên lộ mã PIN ngay: 3702 chia 3.",
        "Hiding a secret key in an app doesn't work, because anyone can open the file and read it. The `check` function above gives the PIN away at once: 3702 divided by 3.",
        [[`App      holds no secret, sends the user's token
Server   holds the API key, calls the paid service`, "", "text"]]]
    ]]
];
