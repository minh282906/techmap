LESSONS["c"] = [
    ["Cú pháp và kiểu dữ liệu", "Syntax and types", [
      ["Chương trình đầu tiên", "A first program",
        "Preprocessor chép nội dung `#include` vào, compiler dịch từng file `.c` thành file object, linker ghép lại thành file chạy. `main` trả về `0` là thành công. Luôn bật cảnh báo vì compiler C cho qua rất nhiều code sai.",
        "The preprocessor pastes in `#include` files, the compiler turns each `.c` file into an object file, and the linker joins them into an executable. `main` returning `0` means success. Always enable warnings, because C compilers accept a lot of broken code.",
        [[`#include <stdio.h>

int main(void) {
    printf("Hello %s\\n", "C");
    return 0;
}`, `Hello C`],
        [`gcc -std=c17 -Wall -Wextra -g main.c -o main
./main`, "", "sh"]]],
      ["Biến và kiểu số", "Variables and number types",
        "Kích thước `int`, `long` tùy hệ thống; cần chắc chắn thì dùng `int32_t`, `uint64_t` trong `stdint.h`. Biến cục bộ chưa gán chứa giá trị rác. Số có dấu bị tràn là hành vi không xác định, số không dấu thì quay vòng.",
        "The size of `int` and `long` depends on the system; for certainty use `int32_t` and `uint64_t` from `stdint.h`. Uninitialised local variables hold garbage. Signed overflow is undefined behaviour, while unsigned wraps around.",
        [[`#include <stdio.h>
#include <stdint.h>
#include <stdbool.h>

int main(void) {
    int a = 7, b = 2;
    double half = a / (double)b;
    uint8_t byte = 255;
    byte++;
    bool ok = a > b;
    printf("%d %.1f %d %u %d\\n", a / b, half, a % b, byte, ok);
    printf("%zu %zu %zu\\n", sizeof(char), sizeof(int32_t), sizeof(double));
}`, `3 3.5 1 0 1
1 4 8`]]],
      ["printf và scanf", "printf and scanf",
        "Ký hiệu phải khớp kiểu: `%d` int, `%ld` long, `%f` double, `%c` ký tự, `%s` chuỗi, `%p` con trỏ, `%zu` cho `size_t`. Đừng dùng `%s` không giới hạn khi nhập, vì sẽ ghi tràn bộ nhớ; đọc cả dòng bằng `fgets` an toàn hơn.",
        "Format codes must match the types: `%d` int, `%ld` long, `%f` double, `%c` char, `%s` string, `%p` pointer and `%zu` for `size_t`. Never read with an unlimited `%s`, which can overflow memory; reading a line with `fgets` is safer.",
        [[`#include <stdio.h>

int main(void) {
    int day, month;
    if (sscanf("24/12", "%d/%d", &day, &month) == 2)
        printf("[%5d] [%-5d] [%05.1f] [%x]\\n", day, month, 3.14159, 255);
}`, `[   24] [12   ] [003.1] [ff]`]]],
      ["Phép tính, ép kiểu, math.h","Arithmetic, casts, math.h","Chia hai số nguyên sẽ bỏ phần lẻ, muốn giữ thì ép một số sang `double`. `%` lấy phần dư, với số âm thì kết quả cũng âm. `^` không phải lũy thừa, hãy dùng `pow`. Trên Linux cần thêm `-lm` khi biên dịch.","Dividing two integers drops the fraction; cast one to `double` to keep it. `%` gives the remainder, and it is negative for negative numbers. `^` is not a power, use `pow`. On Linux add `-lm` when compiling.",[["#include <stdio.h>\n#include <math.h>\n\nint main(void) {\n    int sum = 17, count = 4;\n    printf(\"%d %.2f\\n\", sum / count, (double)sum / count);\n    printf(\"%d %d\\n\", 17 % 5, -17 % 5);\n\n    double x = 3, y = 4;\n    printf(\"%.1f %.1f\\n\", sqrt(x * x + y * y), pow(2, 10));\n    printf(\"%.0f %.0f %ld\\n\", floor(2.7), ceil(2.1), lround(2.5));\n\n    int n = 5;\n    n += 3;\n    n++;\n    printf(\"%d %d\\n\", n, n > 5 && n % 2 == 1);\n}","4 4.25\n2 -2\n5.0 1024.0\n2 3 3\n9 1"],["gcc -std=c17 main.c -o main -lm","","bash"]]]
    ]],
    ["Điều kiện, vòng lặp, hàm", "Conditions, loops, functions", [
      ["if và switch", "if and switch",
        "Số `0` là sai, khác `0` là đúng. Viết nhầm `=` thay cho `==` vẫn biên dịch được, cảnh báo `-Wall` sẽ bắt lỗi này. `switch` cần `break` ở mỗi nhánh.",
        "`0` is false and anything else is true. Writing `=` instead of `==` still compiles, but `-Wall` catches it. Each `switch` branch needs a `break`.",
        [[`#include <stdio.h>

int main(void) {
    int score = 72;
    char grade;
    if (score >= 80) grade = 'A';
    else if (score >= 65) grade = 'B';
    else grade = 'C';

    switch (grade) {
        case 'A':
        case 'B': puts("pass"); break;
        default: puts("retry");
    }
    puts(score % 2 ? "odd" : "even");
}`, `pass
even`]]],
      ["Vòng lặp", "Loops",
        "Có `for`, `while` và `do while`, dạng cuối luôn chạy ít nhất một lần. C không kiểm tra giới hạn mảng, vòng lặp đi quá một phần tử là lỗi rất hay gặp.",
        "There are `for`, `while` and `do while`, the last of which always runs at least once. C doesn't check array bounds, and looping one element too far is a classic bug.",
        [[`#include <stdio.h>

int main(void) {
    int nums[] = {3, 1, 2};
    size_t len = sizeof nums / sizeof nums[0];
    int sum = 0;
    for (size_t i = 0; i < len; i++) sum += nums[i];

    int n = 27, steps = 0;
    while (n != 1) { n = n % 2 ? 3 * n + 1 : n / 2; steps++; }
    printf("%d %d\\n", sum, steps);
}`, `6 111`]]],
      ["Vòng lặp lồng nhau","Nested loops","Vòng ngoài đi từng dòng, vòng trong in từng cột của dòng đó. Vẽ hình bằng dấu sao là cách luyện quen nhất: với mỗi dòng, hãy tính cần mấy dấu cách và mấy dấu sao.","The outer loop goes through rows and the inner loop prints the columns of that row. Drawing with stars is the classic practice: for each row, work out how many spaces and how many stars.",[["#include <stdio.h>\n\nint main(void) {\n    int n = 4;\n    for (int row = 1; row <= n; row++) {\n        for (int i = 0; i < n - row; i++) printf(\" \");\n        for (int i = 0; i < 2 * row - 1; i++) printf(\"*\");\n        printf(\"\\n\");\n    }\n\n    for (int i = 1; i <= 3; i++) {\n        for (int j = 1; j <= 5; j++) printf(\"%4d\", i * j);\n        printf(\"\\n\");\n    }\n}","   *\n  ***\n *****\n*******\n   1   2   3   4   5\n   2   4   6   8  10\n   3   6   9  12  15"]]],
      ["Hàm và file header", "Functions and header files",
        "Hàm phải được khai báo trước khi gọi. File `.h` chứa khai báo, file `.c` chứa phần thân, và `#pragma once` tránh chép trùng. Tham số luôn được chép. `static` giới hạn hàm trong một file.",
        "A function must be declared before it is called. A `.h` file holds declarations and a `.c` file the bodies, with `#pragma once` preventing double inclusion. Arguments are always copied. `static` limits a function to one file.",
        [[`#include <stdio.h>

int gcd(int a, int b);            // declaration, usually in a .h file

static int square(int x) { return x * x; }

int main(void) {
    printf("%d %d\\n", gcd(48, 18), square(5));
}

int gcd(int a, int b) { return b == 0 ? a : gcd(b, a % b); }`, `6 25`]]],
      ["Đệ quy","Recursion","Hàm đệ quy tự gọi lại chính nó với bài toán nhỏ hơn. Luôn cần điều kiện dừng, thiếu là chạy mãi tới khi hết stack. Tháp Hà Nội là ví dụ mà đệ quy ngắn gọn hơn vòng lặp nhiều.","A recursive function calls itself on a smaller problem. It always needs a stopping condition, or it runs until the stack is full. In the Tower of Hanoi, recursion is far shorter than loops.",[["#include <stdio.h>\n\nlong long factorial(int n) {\n    if (n <= 1) return 1;            // stop here\n    return n * factorial(n - 1);     // a smaller problem\n}\n\nint digits(int n) { return n < 10 ? 1 : 1 + digits(n / 10); }\n\nvoid hanoi(int n, char from, char to, char spare) {\n    if (n == 0) return;\n    hanoi(n - 1, from, spare, to);\n    printf(\"%d: %c -> %c\\n\", n, from, to);\n    hanoi(n - 1, spare, to, from);\n}\n\nint main(void) {\n    printf(\"%lld %d\\n\", factorial(10), digits(2026));\n    hanoi(2, 'A', 'C', 'B');\n}","3628800 4\n1: A -> B\n2: A -> C\n1: B -> C"]]]
    ]],
    ["Mảng", "Arrays", [
      ["Mảng một chiều","One-dimensional arrays","Mảng chứa nhiều giá trị cùng kiểu, đánh số từ `0` tới `n - 1`. Hai bài hay gặp nhất: tìm số lớn nhất và lớn thứ hai chỉ với một lượt duyệt, và đảo ngược mảng bằng cách đổi chỗ hai đầu.","An array holds many values of one type, numbered from `0` to `n - 1`. Two common tasks: finding the largest and second largest in a single pass, and reversing by swapping the two ends.",[["#include <stdio.h>\n\nint main(void) {\n    int a[] = {7, 2, 9, 9, 4};\n    int n = sizeof a / sizeof a[0];\n\n    int max = a[0], second = -1;     // -1: none yet, numbers are >= 0\n    for (int i = 1; i < n; i++) {\n        if (a[i] > max) { second = max; max = a[i]; }\n        else if (a[i] < max && a[i] > second) second = a[i];\n    }\n    printf(\"max %d, second %d\\n\", max, second);\n\n    for (int i = 0; i < n / 2; i++) {\n        int t = a[i];\n        a[i] = a[n - 1 - i];\n        a[n - 1 - i] = t;\n    }\n    for (int i = 0; i < n; i++) printf(\"%d \", a[i]);\n    printf(\"\\n\");\n}","max 9, second 7\n4 9 9 2 7"]]],
      ["Đếm số lần xuất hiện","Counting occurrences","Dùng chính giá trị làm chỉ số của mảng đếm: gặp số 5 thì tăng `count[5]`. Nhanh hơn nhiều so với so từng cặp. Chỉ dùng được khi giá trị không âm và không quá lớn.","Use the value itself as an index into a counting array: on seeing 5, increase `count[5]`. Much faster than comparing every pair. It only works when values are non-negative and not too large.",[["#include <stdio.h>\n\n#define MAX 100\n\nint main(void) {\n    int a[] = {5, 3, 5, 9, 3, 5};\n    int n = sizeof a / sizeof a[0];\n    int count[MAX + 1] = {0};        // every slot starts at 0\n\n    for (int i = 0; i < n; i++) count[a[i]]++;\n\n    int best = 0;\n    for (int v = 0; v <= MAX; v++) {\n        if (count[v]) printf(\"%d appears %d times\\n\", v, count[v]);\n        if (count[v] > count[best]) best = v;\n    }\n    printf(\"most common: %d\\n\", best);\n}","3 appears 2 times\n5 appears 3 times\n9 appears 1 times\nmost common: 5"]]],
      ["Mảng hai chiều và ma trận","Two-dimensional arrays and matrices","`m[i][j]` là dòng `i`, cột `j`. Đường chéo chính có `i == j`, đường chéo phụ có `i + j == N - 1`. Đổi chỗ `m[i][j]` với `m[j][i]` sẽ biến dòng thành cột, gọi là chuyển vị.","`m[i][j]` is row `i`, column `j`. On the main diagonal `i == j`; on the other one `i + j == N - 1`. Swapping `m[i][j]` with `m[j][i]` turns rows into columns, called a transpose.",[["#include <stdio.h>\n\n#define N 3\n\nint main(void) {\n    int m[N][N] = {{1, 2, 3}, {4, 5, 6}, {7, 8, 10}};\n    int main_sum = 0, anti_sum = 0;\n\n    for (int i = 0; i < N; i++) {\n        main_sum += m[i][i];\n        anti_sum += m[i][N - 1 - i];\n    }\n    printf(\"diagonals: %d %d\\n\", main_sum, anti_sum);\n\n    for (int i = 0; i < N; i++)\n        for (int j = i + 1; j < N; j++) {\n            int t = m[i][j];\n            m[i][j] = m[j][i];\n            m[j][i] = t;\n        }\n\n    for (int i = 0; i < N; i++) {\n        for (int j = 0; j < N; j++) printf(\"%d \", m[i][j]);\n        printf(\"\\n\");\n    }\n}","diagonals: 16 15\n1 4 7\n2 5 8\n3 6 10"]]],
      ["Ma trận xoáy ốc","A spiral matrix","Giữ bốn biên trên, dưới, trái, phải. Đi hết một cạnh thì thu biên đó vào một ô, lặp lại tới khi các biên gặp nhau. Bài này luyện cách kiểm soát chỉ số rất tốt.","Keep four borders: top, bottom, left, right. After finishing a side, move that border in by one, and repeat until they meet. Good practice for controlling indexes.",[["#include <stdio.h>\n\n#define N 4\n\nint main(void) {\n    int m[N][N], value = 1;\n    int top = 0, bottom = N - 1, left = 0, right = N - 1;\n\n    while (top <= bottom && left <= right) {\n        for (int j = left; j <= right; j++) m[top][j] = value++;\n        top++;\n        for (int i = top; i <= bottom; i++) m[i][right] = value++;\n        right--;\n        for (int j = right; j >= left && top <= bottom; j--) m[bottom][j] = value++;\n        bottom--;\n        for (int i = bottom; i >= top && left <= right; i--) m[i][left] = value++;\n        left++;\n    }\n\n    for (int i = 0; i < N; i++) {\n        for (int j = 0; j < N; j++) printf(\"%3d\", m[i][j]);\n        printf(\"\\n\");\n    }\n}","  1  2  3  4\n 12 13 14  5\n 11 16 15  6\n 10  9  8  7"]]]
    ]],
    ["Số học", "Number theory", [
      ["Tách chữ số, số đối xứng","Digits and palindromes","`n % 10` lấy chữ số cuối, `n / 10` bỏ chữ số cuối. Lặp tới khi hết là đi qua mọi chữ số. Từ đó tính được tổng chữ số, đảo số, kiểm tra số đọc xuôi ngược như nhau.","`n % 10` takes the last digit and `n / 10` removes it. Repeat until nothing is left to visit every digit. That gives digit sums, reversed numbers and palindrome checks.",[["#include <stdio.h>\n\nint main(void) {\n    int n = 12321, sum = 0, reversed = 0;\n\n    for (int rest = n; rest > 0; rest /= 10) {\n        int digit = rest % 10;\n        sum += digit;\n        reversed = reversed * 10 + digit;\n    }\n    printf(\"sum %d, reversed %d\\n\", sum, reversed);\n    printf(\"%s\\n\", reversed == n ? \"palindrome\" : \"not a palindrome\");\n}","sum 9, reversed 12321\npalindrome"]]],
      ["Số nguyên tố và sàng","Primes and the sieve","Kiểm tra một số thì chỉ cần thử chia tới căn bậc hai của nó. Cần tất cả số nguyên tố trong một khoảng thì dùng sàng Eratosthenes: gặp số nguyên tố nào thì gạch hết các bội của nó.","To test one number, try divisors only up to its square root. To get every prime in a range, use the sieve of Eratosthenes: for each prime, cross out its multiples.",[["#include <stdio.h>\n#include <stdbool.h>\n\n#define MAX 50\n\nbool is_prime(int n) {\n    if (n < 2) return false;\n    for (int d = 2; d <= n / d; d++)\n        if (n % d == 0) return false;\n    return true;\n}\n\nint main(void) {\n    printf(\"%d %d\\n\", is_prime(97), is_prime(91));\n\n    bool composite[MAX + 1] = {false};\n    for (int p = 2; p * p <= MAX; p++)\n        if (!composite[p])\n            for (int k = p * p; k <= MAX; k += p) composite[k] = true;\n\n    for (int i = 2; i <= MAX; i++) if (!composite[i]) printf(\"%d \", i);\n    printf(\"\\n\");\n}","1 0\n2 3 5 7 11 13 17 19 23 29 31 37 41 43 47"]]],
      ["Ước chung lớn nhất, thừa số nguyên tố","GCD and prime factors","Thuật toán Euclid thay `(a, b)` bằng `(b, a % b)` tới khi `b` bằng 0. Bội chung nhỏ nhất tính từ ước chung; chia trước rồi mới nhân để tránh tràn số. Phân tích thừa số thì chia dần cho 2, 3, 4...","Euclid's algorithm replaces `(a, b)` with `(b, a % b)` until `b` is 0. The least common multiple comes from the GCD; divide before multiplying to avoid overflow. To factorise, keep dividing by 2, 3, 4 and so on.",[["#include <stdio.h>\n\nlong long gcd(long long a, long long b) {\n    while (b != 0) {\n        long long r = a % b;\n        a = b;\n        b = r;\n    }\n    return a;\n}\n\nint main(void) {\n    long long a = 48, b = 180;\n    printf(\"gcd %lld, lcm %lld\\n\", gcd(a, b), a / gcd(a, b) * b);\n\n    int n = 360;\n    printf(\"%d =\", n);\n    for (int p = 2; p <= n / p; p++)\n        while (n % p == 0) { printf(\" %d\", p); n /= p; }\n    if (n > 1) printf(\" %d\", n);\n    printf(\"\\n\");\n}","gcd 12, lcm 720\n360 = 2 2 2 3 3 5"]]],
      ["Lũy thừa nhanh","Fast exponentiation","Tính 3 mũ 1 tỷ mà chỉ cần khoảng 30 bước: mỗi bước bình phương cơ số và chia đôi số mũ. Lấy phần dư sau mỗi phép nhân để số không bị tràn. Mã hóa RSA dựa trên phép tính này.","3 to the power of one billion takes only about 30 steps: each one squares the base and halves the exponent. Taking the remainder after each multiplication prevents overflow. RSA encryption relies on this.",[["#include <stdio.h>\n\nlong long power(long long base, long long exp, long long mod) {\n    long long result = 1;\n    base %= mod;\n    while (exp > 0) {\n        if (exp % 2 == 1) result = result * base % mod;\n        base = base * base % mod;\n        exp /= 2;\n    }\n    return result;\n}\n\nint main(void) {\n    const long long MOD = 1000000007;\n    printf(\"%lld\\n\", power(2, 10, MOD));\n    printf(\"%lld\\n\", power(3, 1000000000, MOD));\n}","1024\n235939645"]]]
    ]],
    ["Con trỏ và bộ nhớ", "Pointers and memory", [
      ["Con trỏ", "Pointers",
        "Con trỏ là biến chứa địa chỉ. `&x` lấy địa chỉ, `*p` đọc hoặc ghi tại địa chỉ đó. Muốn hàm sửa được biến của nơi gọi thì truyền con trỏ. Đọc qua con trỏ `NULL` hoặc con trỏ đã giải phóng sẽ hỏng chương trình.",
        "A pointer is a variable holding an address. `&x` takes an address and `*p` reads or writes there. To let a function change the caller's variable, pass a pointer. Reading through `NULL` or a freed pointer breaks the program.",
        [[`#include <stdio.h>

void swap(int *a, int *b) {
    int t = *a;
    *a = *b;
    *b = t;
}

int main(void) {
    int x = 1, y = 2;
    int *p = &x;
    *p = 10;
    swap(&x, &y);
    printf("%d %d %d\\n", x, y, *p);
}`, `2 10 2`]]],
      ["Mảng và con trỏ", "Arrays and pointers",
        "Khi truyền vào hàm, mảng biến thành con trỏ tới phần tử đầu và mất thông tin độ dài, nên phải truyền độ dài kèm theo. `a[i]` chính là `*(a + i)`.",
        "Passed to a function, an array becomes a pointer to its first element and loses its length, so pass the length too. `a[i]` is exactly `*(a + i)`.",
        [[`#include <stdio.h>

int max(const int *a, size_t len) {
    int best = a[0];
    for (size_t i = 1; i < len; i++) if (a[i] > best) best = a[i];
    return best;
}

int main(void) {
    int a[4] = {3, 9, 4, 1};
    int grid[2][3] = {{1, 2, 3}, {4, 5, 6}};
    printf("%d %d %d %d\\n", max(a, 4), *(a + 2), (int)(&a[3] - a), grid[1][2]);
}`, `9 4 3 6`]]],
      ["malloc và free", "malloc and free",
        "Biến cục bộ nằm trên stack và mất khi hàm kết thúc. Dữ liệu sống lâu hơn hoặc kích thước chưa biết thì xin trên heap bằng `malloc`, xong phải `free` đúng một lần. Quên là rò rỉ, dùng sau khi free là lỗ hổng bảo mật.",
        "Local variables live on the stack and vanish when the function ends. For data that outlives it or has an unknown size, ask the heap with `malloc` and `free` it exactly once. Forgetting leaks memory; using it after freeing is a security hole.",
        [[`#include <stdio.h>
#include <stdlib.h>

int main(void) {
    size_t len = 0, cap = 2;
    int *list = malloc(cap * sizeof *list);
    if (!list) return 1;

    for (int i = 0; i < 5; i++) {
        if (len == cap) {
            int *bigger = realloc(list, (cap *= 2) * sizeof *list);
            if (!bigger) { free(list); return 1; }
            list = bigger;
        }
        list[len++] = i * i;
    }
    printf("%zu %zu %d\\n", len, cap, list[4]);
    free(list);
}`, `5 8 16`]]],
      ["calloc và realloc","calloc and realloc","`malloc` đưa vùng nhớ còn nguyên dữ liệu rác. `calloc(số lượng, kích thước)` xóa hết về 0 và từ chối khi phép nhân bị tràn, còn `malloc(n * 4)` có thể xin nhầm một mẩu bé xíu. Hợp cho mảng đếm. `realloc` đổi kích thước và giữ dữ liệu cũ, nhưng phần nới thêm vẫn là rác. Cả ba đều trả lại bằng `free`.","`malloc` hands you memory full of leftover garbage. `calloc(count, size)` clears it to 0 and refuses when the multiplication overflows, while `malloc(n * 4)` may ask for a tiny piece by mistake. It suits counting arrays. `realloc` changes the size and keeps the old data, but the added part is still garbage. All three are returned with `free`.",[["#include <stdio.h>\n#include <stdlib.h>\n#include <stdint.h>\n\nint main(void) {\n    int *count = calloc(10, sizeof *count);          // ten zeros\n    if (!count) return 1;\n    for (const char *p = \"3141592653\"; *p; p++) count[*p - '0']++;\n    for (int d = 0; d < 10; d++) printf(\"%d \", count[d]);\n    printf(\"\\n\");\n\n    int *bigger = realloc(count, 12 * sizeof *count);\n    if (!bigger) { free(count); return 1; }\n    count = bigger;\n    count[10] = count[11] = 0;                       // the new part is garbage\n    printf(\"%d %d\\n\", count[5], count[11]);\n    free(count);\n\n    size_t n = SIZE_MAX / 4 + 2;                     // n * 4 wraps around to 4\n    int *a = malloc(n * 4), *b = calloc(n, 4);\n    printf(\"malloc %s, calloc %s\\n\", a ? \"accepts\" : \"refuses\", b ? \"accepts\" : \"refuses\");\n    free(a);\n    free(b);\n}","0 2 1 2 1 2 1 0 0 1\n2 0\nmalloc accepts, calloc refuses"]]],
      ["Tìm lỗi bộ nhớ", "Finding memory errors",
        "Nhiều lỗi bộ nhớ vẫn chạy bình thường trên máy bạn rồi hỏng ở máy khác. Biên dịch với AddressSanitizer và UBSan khi phát triển để chương trình dừng ngay tại dòng sai. Valgrind làm việc tương tự mà không cần biên dịch lại.",
        "Many memory bugs run fine on your machine and fail on another. During development, compile with AddressSanitizer and UBSan so the program stops at the faulty line. Valgrind does something similar without recompiling.",
        [[`gcc -g -fsanitize=address,undefined main.c -o main && ./main
valgrind --leak-check=full ./main
gdb ./main`, "", "sh"]]]
    ]],
    ["Ký tự và chuỗi", "Characters and strings", [
      ["Ký tự và mã ASCII","Characters and ASCII codes","`char` thật ra là một số nhỏ: chữ `'a'` được lưu là 97. Vì vậy cộng trừ được, `'7' - '0'` cho ra số 7. Nháy đơn là một ký tự, nháy kép là chuỗi. Các hàm trong `ctype.h` cần `unsigned char`.","A `char` is really a small number: `'a'` is stored as 97. So you can do arithmetic, and `'7' - '0'` gives 7. Single quotes hold one character, double quotes a string. Functions in `ctype.h` need an `unsigned char`.",[["#include <stdio.h>\n#include <ctype.h>\n\nint main(void) {\n    char c = 'a';\n    printf(\"%c %d %c\\n\", c, c, c + 1);\n    printf(\"%d\\n\", '7' - '0');\n\n    unsigned char k = 'q';\n    printf(\"%c %d %d\\n\", toupper(k), isalpha(k) != 0, isdigit(k) != 0);\n}","a 97 b\n7\nQ 1 0"]]],
      ["Chuỗi là mảng char","A string is a char array","C không có kiểu chuỗi riêng. Chuỗi là mảng `char` kết thúc bằng ký tự `'\\0'`, nên \"tokyo\" dài 5 nhưng chiếm 6 ô. Khai báo `char a[]` là bản sao sửa được, còn `const char *` trỏ tới chuỗi gốc, không được sửa.","C has no string type of its own. A string is a `char` array ending in `'\\0'`, so \"tokyo\" has length 5 but takes 6 slots. `char a[]` is a copy you can change; `const char *` points at the original text, which you must not change.",[["#include <stdio.h>\n#include <string.h>\n\nint main(void) {\n    char a[] = \"tokyo\";          // a copy you can change\n    const char *b = \"tokyo\";     // points at read-only text\n    a[0] = 'T';\n\n    printf(\"%s %s\\n\", a, b);\n    printf(\"%zu %zu\\n\", strlen(a), sizeof a);\n    printf(\"%d\\n\", a[5] == '\\0');\n}","Tokyo tokyo\n5 6\n1"]]],
      ["Nhập chuỗi từ bàn phím","Reading a string from the keyboard","`scanf(\"%s\")` dừng ở dấu cách và có thể ghi tràn bộ nhớ. Dùng `fgets` để đọc cả dòng và giới hạn độ dài. Nó giữ lại dấu xuống dòng, nên dùng `strcspn` để bỏ đi. Ví dụ này nhập Minh Anh.","`scanf(\"%s\")` stops at a space and can write past the end of memory. `fgets` reads the whole line with a length limit. It keeps the newline, so remove it with `strcspn`. This example types Minh Anh.",[["#include <stdio.h>\n#include <string.h>\n\nint main(void) {\n    char name[32];\n    printf(\"Name: \");\n    if (!fgets(name, sizeof name, stdin)) return 1;\n    name[strcspn(name, \"\\n\")] = '\\0';\n    printf(\"Hello, %s!\\n\", name);\n}","Name: Hello, Minh Anh!"]]],
      ["Duyệt, đếm, đảo ngược","Looping, counting, reversing","Đi từng ký tự cho tới khi gặp `'\\0'`. Hàm nhận `char *` sẽ sửa thẳng vào chuỗi gốc. Đảo chuỗi bằng cách đổi chỗ ký tự đầu với ký tự cuối, rồi tiến dần vào giữa.","Walk through the characters until `'\\0'`. A function taking `char *` changes the original string. Reverse by swapping the first and last characters and moving towards the middle.",[["#include <stdio.h>\n#include <string.h>\n#include <ctype.h>\n\nvoid upper(char *s) {\n    for (; *s; s++) *s = (char)toupper((unsigned char)*s);\n}\n\nvoid reverse(char *s) {\n    size_t n = strlen(s);\n    for (size_t i = 0; i < n / 2; i++) {\n        char t = s[i];\n        s[i] = s[n - 1 - i];\n        s[n - 1 - i] = t;\n    }\n}\n\nint main(void) {\n    char s[] = \"hello world\";\n    int count = 0;\n    for (int i = 0; s[i] != '\\0'; i++)\n        if (s[i] == 'o') count++;\n\n    upper(s);\n    printf(\"%s %d\\n\", s, count);\n    reverse(s);\n    printf(\"%s\\n\", s);\n}","HELLO WORLD 2\nDLROW OLLEH"]]],
      ["Chép, nối, so sánh","Copying, joining, comparing","Không gán hay so sánh chuỗi bằng `=` và `==` được, vì `==` chỉ so địa chỉ. So sánh bằng `strcmp`, trả về `0` là bằng nhau. `strcpy` và `strcat` không kiểm tra độ dài, hãy dùng `snprintf`: nó cắt bớt cho vừa và cho biết độ dài cần có.","You can't assign or compare strings with `=` and `==`, since `==` only compares addresses. Use `strcmp`, where `0` means equal. `strcpy` and `strcat` don't check length, so use `snprintf`: it cuts the text to fit and tells you the length it needed.",[["#include <stdio.h>\n#include <string.h>\n\nint main(void) {\n    char name[] = \"tokyo\";\n    char buf[8];\n    int need = snprintf(buf, sizeof buf, \"%s-%d\", name, 2026);\n    printf(\"%s %d\\n\", buf, need);\n    if (need >= (int)sizeof buf) puts(\"cut off\");\n\n    printf(\"%d %d\\n\", strcmp(name, \"tokyo\") == 0, strcmp(\"an\", \"binh\") < 0);\n}","tokyo-2 10\ncut off\n1 1"]]],
      ["Tìm và tách chuỗi","Searching and splitting","`strchr` tìm một ký tự, `strstr` tìm một đoạn, không thấy thì trả về `NULL`. `strtok` tách theo dấu phân cách nhưng ghi `'\\0'` thẳng vào chuỗi gốc, và bỏ qua phần rỗng như trong \"a,,b\".","`strchr` finds a character and `strstr` finds a piece of text; both return `NULL` if there is none. `strtok` splits on separators, but it writes `'\\0'` into the original string and skips empty parts, as in \"a,,b\".",[["#include <stdio.h>\n#include <string.h>\n\nint main(void) {\n    char line[] = \"An,20,Hanoi\";\n    printf(\"%s\\n\", strstr(line, \"20\"));\n    printf(\"%td\\n\", strchr(line, ',') - line);\n\n    for (char *part = strtok(line, \",\"); part; part = strtok(NULL, \",\"))\n        printf(\"[%s]\\n\", part);\n}","20,Hanoi\n2\n[An]\n[20]\n[Hanoi]"]]],
      ["Đổi chuỗi thành số","Turning a string into a number","`atoi` trả về 0 khi gặp chuỗi sai nên không phân biệt được với số 0 thật. `strtol` cho biết nó dừng ở đâu, nhờ vậy bắt được chuỗi thừa chữ, chuỗi rỗng và số quá lớn.","`atoi` returns 0 for bad text, so you can't tell it from a real 0. `strtol` reports where it stopped, which lets you catch extra letters, empty text and numbers that are too large.",[["#include <stdio.h>\n#include <stdlib.h>\n#include <errno.h>\n\nint parse(const char *s, long *out) {\n    char *end;\n    errno = 0;\n    *out = strtol(s, &end, 10);\n    return end != s && *end == '\\0' && errno == 0;\n}\n\nint main(void) {\n    const char *tests[] = {\"42\", \"42px\", \"\", \"99999999999999999999\"};\n    for (int i = 0; i < 4; i++) {\n        long n;\n        if (parse(tests[i], &n)) printf(\"%ld\\n\", n);\n        else printf(\"\\\"%s\\\" is not a valid number\\n\", tests[i]);\n    }\n}","42\n\"42px\" is not a valid number\n\"\" is not a valid number\n\"99999999999999999999\" is not a valid number"]]],
      ["Chuỗi tiếng Việt và UTF-8","Vietnamese text and UTF-8","Trong UTF-8, chữ có dấu chiếm 2 đến 3 byte, mà `strlen` đếm byte chứ không đếm chữ. Đảo hay cắt chuỗi theo từng `char` sẽ làm hỏng chữ có dấu. Đếm chữ thì bỏ qua các byte nối tiếp. Lưu file code bằng UTF-8, và nếu Windows hiện sai chữ thì gõ `chcp 65001`.","In UTF-8, accented letters take 2 to 3 bytes, and `strlen` counts bytes, not letters. Reversing or cutting char by char breaks them. To count letters, skip the continuation bytes. Save the source as UTF-8, and if Windows shows garbled text, run `chcp 65001`.",[["#include <stdio.h>\n#include <string.h>\n\nint main(void) {\n    const char *s = \"Hà Nội\";\n    int letters = 0;\n    for (const char *p = s; *p; p++)\n        if ((*p & 0xC0) != 0x80) letters++;\n    printf(\"%zu %d\\n\", strlen(s), letters);\n}","9 6"]]]
    ]],
    ["Dữ liệu và file", "Data and files", [
      ["struct, enum, typedef", "struct, enum, typedef",
        "`struct` gom nhiều trường. Gán struct là chép toàn bộ, nên với struct lớn hãy truyền `const` con trỏ. `->` truy cập trường qua con trỏ. `enum` đặt tên cho hằng số nguyên.",
        "A `struct` groups fields. Assigning one copies all of it, so pass large ones by `const` pointer. `->` reaches a field through a pointer. An `enum` names integer constants.",
        [[`#include <stdio.h>

typedef enum { LOW, MID = 5, HIGH } Level;
typedef struct {
    const char *name;
    Level level;
} User;

void promote(User *u) { u->level = HIGH; }

int main(void) {
    User a = {.name = "An", .level = LOW};
    User b = a;
    promote(&b);
    printf("%s %d %d\\n", b.name, a.level, b.level);
}`, `An 0 6`]]],
      ["union","union","Các trường của `struct` nằm cạnh nhau, còn các trường của `union` nằm chung một chỗ, nên mỗi lúc chỉ giữ được một giá trị. Kích thước ít nhất bằng trường lớn nhất. `union` không nhớ đang giữ trường nào, vì vậy thường kèm một `enum` để đánh dấu. Hay gặp trong driver, vi điều khiển, giao thức mạng, trình thông dịch. C++ hiện đại thường dùng `std::variant` thay thế.","Fields of a `struct` sit side by side; fields of a `union` share the same place, so it holds only one value at a time. It is at least as large as its largest field. A `union` doesn't remember which field is in use, so it usually comes with an `enum` tag. Common in drivers, microcontrollers, network protocols and interpreters. Modern C++ usually uses `std::variant` instead.",[["#include <stdio.h>\n\ntypedef struct {\n    enum { INT, REAL, TEXT } type;   // says which field is in use\n    union {\n        int i;\n        double d;\n        const char *s;\n    };\n} Value;\n\nvoid show(Value v) {\n    switch (v.type) {\n        case INT:  printf(\"int %d\\n\", v.i); break;\n        case REAL: printf(\"real %.1f\\n\", v.d); break;\n        case TEXT: printf(\"text %s\\n\", v.s); break;\n    }\n}\n\nint main(void) {\n    Value list[] = {{INT, .i = 42}, {REAL, .d = 3.5}, {TEXT, .s = \"tokyo\"}};\n    for (int k = 0; k < 3; k++) show(list[k]);\n\n    union { int i; double d; char c[8]; } u;\n    printf(\"%zu\\n\", sizeof u);\n}","int 42\nreal 3.5\ntext tokyo\n8"]]],
      ["Mảng struct và sắp xếp","Arrays of structs and sorting","Mảng `struct` giống một bảng: mỗi phần tử là một dòng, mỗi trường là một cột. `qsort` sắp xếp được mọi kiểu, bạn chỉ cần đưa hàm so sánh hai phần tử. C không có class nên dữ liệu nằm trong `struct`, còn hàm viết riêng bên ngoài.","An array of `struct` is like a table: each element is a row, each field a column. `qsort` sorts any type; you supply a function that compares two elements. C has no classes, so data lives in a `struct` and functions are written separately.",[["#include <stdio.h>\n#include <stdlib.h>\n\ntypedef struct {\n    char name[16];\n    double score;\n} Student;\n\nint by_score(const void *a, const void *b) {\n    double x = ((const Student *)a)->score, y = ((const Student *)b)->score;\n    return (x < y) - (x > y);        // highest first\n}\n\nint main(void) {\n    Student list[] = {{\"An\", 7.5}, {\"Binh\", 9.0}, {\"Chi\", 8.2}};\n    size_t n = sizeof list / sizeof list[0];\n\n    qsort(list, n, sizeof list[0], by_score);\n    for (size_t i = 0; i < n; i++)\n        printf(\"%-5s %.1f\\n\", list[i].name, list[i].score);\n}","Binh  9.0\nChi   8.2\nAn    7.5"]]],
      ["Danh sách liên kết", "A linked list",
        "Bài tập kinh điển để hiểu con trỏ: mỗi nút giữ dữ liệu và địa chỉ nút kế tiếp. Khi xóa phải lưu con trỏ kế tiếp trước khi `free`.",
        "The classic exercise for understanding pointers: each node holds data and the address of the next. When deleting, save the next pointer before calling `free`.",
        [[`#include <stdio.h>
#include <stdlib.h>

typedef struct Node { int value; struct Node *next; } Node;

Node *push(Node *head, int value) {
    Node *n = malloc(sizeof *n);
    if (!n) abort();
    *n = (Node){value, head};
    return n;
}

int main(void) {
    Node *head = NULL;
    for (int i = 1; i <= 3; i++) head = push(head, i);
    for (Node *n = head; n; n = n->next) printf("%d ", n->value);
    while (head) { Node *next = head->next; free(head); head = next; }
}`, `3 2 1`]]],
      ["Đọc và ghi file", "Reading and writing files",
        "`fopen` trả về `NULL` khi thất bại, lý do nằm trong `errno`. Luôn `fclose` để dữ liệu được ghi hết xuống đĩa. Thêm `b` vào chế độ mở khi làm việc với file nhị phân.",
        "`fopen` returns `NULL` on failure with the reason in `errno`. Always `fclose` so data reaches the disk. Add `b` to the mode for binary files.",
        [[`#include <stdio.h>
#include <string.h>
#include <errno.h>

int main(void) {
    FILE *f = tmpfile();              // or fopen("notes.txt", "w+")
    if (!f) return 1;
    fputs("line 1\\nline 2\\n", f);
    rewind(f);

    char line[64];
    while (fgets(line, sizeof line, f)) printf("> %s", line);
    fclose(f);

    if (!fopen("missing.txt", "r")) printf("%s\\n", strerror(errno));
}`, `> line 1
> line 2
No such file or directory`]]],
      ["File nhị phân","Binary files","`fwrite` ghi thẳng dữ liệu trong bộ nhớ xuống file, `fseek` nhảy tới đúng bản ghi mà không cần đọc từ đầu. Compiler có thể chèn byte đệm vào `struct`: ở đây 4 + 8 byte thành 16. Vì vậy file kiểu này chỉ nên đọc lại trên cùng loại máy.","`fwrite` writes memory straight to a file, and `fseek` jumps to a record without reading from the start. The compiler may add padding bytes to a `struct`: here 4 + 8 bytes become 16. So read such files back only on the same kind of machine.",[["#include <stdio.h>\n#include <stdint.h>\n\ntypedef struct { int32_t id; double score; } Record;\n\nint main(void) {\n    Record out[] = {{1, 7.5}, {2, 9.0}, {3, 8.2}};\n    FILE *f = fopen(\"data.bin\", \"wb+\");\n    if (!f) return 1;\n    if (fwrite(out, sizeof out[0], 3, f) != 3) return 1;\n\n    Record r;\n    fseek(f, (long)(1 * sizeof r), SEEK_SET);    // jump to the second record\n    if (fread(&r, sizeof r, 1, f) == 1) printf(\"%d %.1f\\n\", (int)r.id, r.score);\n\n    fseek(f, 0, SEEK_END);\n    printf(\"%ld bytes, %zu each\\n\", ftell(f), sizeof r);\n    fclose(f);\n}","2 9.0\n48 bytes, 16 each"]]],
      ["Con trỏ hàm và macro", "Function pointers and macros",
        "Con trỏ hàm cho phép truyền hành vi, như hàm so sánh của `qsort`. Macro chỉ thay thế văn bản trước khi biên dịch, nên phải bọc ngoặc mọi tham số; khi có thể hãy dùng `static inline` hoặc `enum`.",
        "Function pointers let you pass behaviour, such as the comparator for `qsort`. Macros are plain text replacement before compiling, so wrap every parameter in parentheses; prefer `static inline` or `enum` where possible.",
        [[`#include <stdio.h>
#include <stdlib.h>

#define BAD(x) x * 2
#define GOOD(x) ((x) * 2)

int ascending(const void *a, const void *b) {
    int x = *(const int *)a, y = *(const int *)b;
    return (x > y) - (x < y);
}

int main(void) {
    int nums[] = {30, 4, 12};
    qsort(nums, 3, sizeof *nums, ascending);
    printf("%d %d %d\\n", nums[0], nums[1], nums[2]);
    printf("%d %d\\n", BAD(1 + 2), GOOD(1 + 2));
}`, `4 12 30
5 6`]]],
      ["Dự án nhiều file với CMake", "Multi-file projects with CMake",
        "CMake sinh ra file build cho Ninja, Make hoặc Visual Studio. C không có trình quản lý thư viện chính thức, thường dùng vcpkg hoặc Conan.",
        "CMake generates build files for Ninja, Make or Visual Studio. C has no official package manager; vcpkg and Conan are common choices.",
        [[`cmake_minimum_required(VERSION 3.20)
project(app C)
set(CMAKE_C_STANDARD 17)

add_executable(app src/main.c src/list.c)
target_include_directories(app PRIVATE include)
target_compile_options(app PRIVATE -Wall -Wextra)`, ""]]]
    ]],
    ["Thuật toán", "Algorithms", [
      ["Sắp xếp","Sorting","Sắp xếp chèn dễ viết và đủ nhanh với vài chục phần tử. Quicksort chọn một mốc, dồn số nhỏ sang trái, số lớn sang phải rồi làm tiếp từng bên, nên nhanh hơn hẳn với mảng lớn. Khi làm thật hãy dùng `qsort` có sẵn.","Insertion sort is easy to write and fast enough for a few dozen items. Quicksort picks a pivot, moves smaller values left and larger ones right, then repeats on each side, so it is far faster on large arrays. In real code use the built-in `qsort`.",[["#include <stdio.h>\n\nvoid insertion_sort(int *a, int n) {\n    for (int i = 1; i < n; i++) {\n        int x = a[i], j = i - 1;\n        while (j >= 0 && a[j] > x) { a[j + 1] = a[j]; j--; }\n        a[j + 1] = x;\n    }\n}\n\nvoid quick_sort(int *a, int left, int right) {\n    if (left >= right) return;\n    int pivot = a[left + (right - left) / 2], i = left, j = right;\n    while (i <= j) {\n        while (a[i] < pivot) i++;\n        while (a[j] > pivot) j--;\n        if (i <= j) { int t = a[i]; a[i++] = a[j]; a[j--] = t; }\n    }\n    quick_sort(a, left, j);\n    quick_sort(a, i, right);\n}\n\nvoid print(const int *a, int n) {\n    for (int i = 0; i < n; i++) printf(\"%d \", a[i]);\n    printf(\"\\n\");\n}\n\nint main(void) {\n    int a[] = {5, 2, 8, 1, 9}, b[] = {40, 10, 30, 10, 20, 50};\n    insertion_sort(a, 5);\n    quick_sort(b, 0, 5);\n    print(a, 5);\n    print(b, 6);\n}","1 2 5 8 9\n10 10 20 30 40 50"]]],
      ["Tìm kiếm nhị phân","Binary search","Mảng đã sắp xếp thì mỗi lần so với phần tử giữa sẽ bỏ được một nửa: một triệu phần tử chỉ mất khoảng 20 lần so. Hàm này trả về vị trí đầu tiên có giá trị từ `x` trở lên, nên đếm được cả số lần xuất hiện.","In a sorted array, each comparison with the middle item discards half: a million items take about 20 comparisons. This function returns the first position with a value of at least `x`, so it can also count occurrences.",[["#include <stdio.h>\n\n// First position whose value is >= x, or n if there is none.\nint lower_bound(const int *a, int n, int x) {\n    int left = 0, right = n;\n    while (left < right) {\n        int mid = left + (right - left) / 2;\n        if (a[mid] < x) left = mid + 1;\n        else right = mid;\n    }\n    return left;\n}\n\nint main(void) {\n    int a[] = {1, 3, 3, 3, 7, 9};\n    int n = sizeof a / sizeof a[0];\n\n    int i = lower_bound(a, n, 7);\n    printf(\"7 %s\\n\", i < n && a[i] == 7 ? \"found\" : \"missing\");\n    printf(\"first 3 at %d\\n\", lower_bound(a, n, 3));\n    printf(\"3 appears %d times\\n\", lower_bound(a, n, 4) - lower_bound(a, n, 3));\n}","7 found\nfirst 3 at 1\n3 appears 3 times"]]],
      ["Mảng cộng dồn","Prefix sums","Tính sẵn tổng từ đầu tới từng vị trí. Sau đó tổng của một đoạn bất kỳ chỉ là một phép trừ, dù đoạn dài bao nhiêu. Hợp khi mảng không đổi mà phải hỏi tổng nhiều lần.","Compute the running total up to each position once. After that, the sum of any range is a single subtraction, however long it is. Good when the array doesn't change but you ask for many sums.",[["#include <stdio.h>\n\nint main(void) {\n    int a[] = {4, 2, 7, 1, 5};\n    int n = sizeof a / sizeof a[0];\n    long long prefix[6] = {0};       // prefix[i] = sum of the first i numbers\n\n    for (int i = 0; i < n; i++) prefix[i + 1] = prefix[i] + a[i];\n\n    int queries[][2] = {{0, 2}, {1, 3}, {0, 4}};\n    for (int q = 0; q < 3; q++) {\n        int l = queries[q][0], r = queries[q][1];\n        printf(\"sum %d..%d = %lld\\n\", l, r, prefix[r + 1] - prefix[l]);\n    }\n}","sum 0..2 = 13\nsum 1..3 = 10\nsum 0..4 = 19"]]],
      ["Cửa sổ trượt và hai con trỏ","Sliding window and two pointers","Cửa sổ trượt giữ tổng của `k` số liền nhau: tiến một bước thì cộng số mới, trừ số cũ. Hai con trỏ đi từ hai đầu mảng đã sắp xếp để tìm cặp có tổng cho trước. Cả hai chỉ cần duyệt mảng một lượt.","A sliding window keeps the sum of `k` neighbours: each step adds the new number and subtracts the old one. Two pointers move in from both ends of a sorted array to find a pair with a given sum. Both need only one pass.",[["#include <stdio.h>\n\nint main(void) {\n    int a[] = {2, 1, 5, 1, 3, 2};\n    int n = sizeof a / sizeof a[0], k = 3;\n\n    int sum = 0;\n    for (int i = 0; i < k; i++) sum += a[i];\n    int best = sum;\n    for (int i = k; i < n; i++) {\n        sum += a[i] - a[i - k];      // one in, one out\n        if (sum > best) best = sum;\n    }\n    printf(\"best sum of %d in a row: %d\\n\", k, best);\n\n    int sorted[] = {1, 3, 4, 6, 8, 11}, left = 0, right = 5, target = 10;\n    while (left < right) {\n        int s = sorted[left] + sorted[right];\n        if (s == target) break;\n        if (s < target) left++;\n        else right--;\n    }\n    if (left < right) printf(\"%d + %d = %d\\n\", sorted[left], sorted[right], target);\n}","best sum of 3 in a row: 9\n4 + 6 = 10"]]],
      ["Đoạn con có tổng lớn nhất","The largest subarray sum","Thuật toán Kadane: tại mỗi vị trí, nếu tổng đang có là số dương thì nối tiếp, không thì bắt đầu lại từ đây. Nhớ lại giá trị lớn nhất từng gặp. Duyệt đúng một lượt.","Kadane's algorithm: at each position, extend the current sum if it is positive, otherwise start again here. Remember the largest value seen. It takes exactly one pass.",[["#include <stdio.h>\n\nint main(void) {\n    int a[] = {-2, 1, -3, 4, -1, 2, 1, -5, 4};\n    int n = sizeof a / sizeof a[0];\n\n    int current = a[0], best = a[0];\n    for (int i = 1; i < n; i++) {\n        current = current > 0 ? current + a[i] : a[i];\n        if (current > best) best = current;\n    }\n    printf(\"%d\\n\", best);            // 4 - 1 + 2 + 1\n}","6"]]],
      ["Quy hoạch động","Dynamic programming","Chia bài toán lớn thành các bài nhỏ và lưu lại đáp án để dùng tiếp. Ví dụ đổi 10 đồng bằng các đồng 1, 5, 8: cứ lấy đồng to nhất trước thì mất 3 đồng (8 + 1 + 1), cách này tìm ra 2 đồng (5 + 5).","Split a big problem into smaller ones and store their answers for reuse. To make 10 from coins 1, 5 and 8, taking the largest first needs 3 coins (8 + 1 + 1); this method finds 2 (5 + 5).",[["#include <stdio.h>\n\nint main(void) {\n    int coins[] = {1, 5, 8}, amount = 10;\n    int least[11];                   // least[x] = fewest coins that make x\n\n    least[0] = 0;\n    for (int x = 1; x <= amount; x++) {\n        least[x] = x;                // worst case: all ones\n        for (int i = 0; i < 3; i++)\n            if (coins[i] <= x && least[x - coins[i]] + 1 < least[x])\n                least[x] = least[x - coins[i]] + 1;\n    }\n    printf(\"%d coins\\n\", least[amount]);\n}","2 coins"]]]
    ]],
    ["Cấu trúc dữ liệu tự viết", "Data structures by hand", [
      ["Ngăn xếp","Stacks","Vào sau ra trước, như chồng đĩa. Ứng dụng kinh điển là kiểm tra ngoặc: gặp ngoặc mở thì cất ngoặc đóng tương ứng, gặp ngoặc đóng thì lấy ra so. Lời gọi hàm và nút Undo cũng hoạt động theo kiểu này.","Last in, first out, like a pile of plates. The classic use is checking brackets: on an opening one, store its closing partner; on a closing one, take it out and compare. Function calls and Undo work this way too.",[["#include <stdio.h>\n#include <stdbool.h>\n\n#define MAX 100\n\ntypedef struct { char data[MAX]; int size; } Stack;\n\nbool push(Stack *s, char c) {\n    if (s->size == MAX) return false;\n    s->data[s->size++] = c;\n    return true;\n}\n\nchar pop(Stack *s) { return s->size ? s->data[--s->size] : '\\0'; }\n\nbool balanced(const char *text) {\n    Stack s = {.size = 0};\n    for (; *text; text++) {\n        if (*text == '(' && !push(&s, ')')) return false;\n        if (*text == '[' && !push(&s, ']')) return false;\n        if ((*text == ')' || *text == ']') && pop(&s) != *text) return false;\n    }\n    return s.size == 0;\n}\n\nint main(void) {\n    printf(\"%d %d %d\\n\", balanced(\"a[i] + (b)\"), balanced(\"([)]\"), balanced(\"((\"));\n}","1 0 0"]]],
      ["Hàng đợi vòng","Circular queues","Vào trước ra trước, như xếp hàng mua vé. Dùng `%` để quay về đầu mảng, nên không phải dồn phần tử mỗi lần lấy ra. Vi điều khiển hay dùng cấu trúc này để đệm dữ liệu nhận được.","First in, first out, like a ticket queue. `%` wraps back to the start of the array, so nothing has to shift on removal. Microcontrollers often buffer incoming data this way.",[["#include <stdio.h>\n#include <stdbool.h>\n\n#define CAP 3\n\ntypedef struct { int data[CAP]; int head, size; } Queue;\n\nbool enqueue(Queue *q, int x) {\n    if (q->size == CAP) return false;\n    q->data[(q->head + q->size++) % CAP] = x;\n    return true;\n}\n\nbool dequeue(Queue *q, int *out) {\n    if (q->size == 0) return false;\n    *out = q->data[q->head];\n    q->head = (q->head + 1) % CAP;\n    q->size--;\n    return true;\n}\n\nint main(void) {\n    Queue q = {.size = 0};\n    for (int i = 1; i <= 4; i++) printf(\"add %d: %d\\n\", i, enqueue(&q, i));\n\n    int x;\n    dequeue(&q, &x);\n    enqueue(&q, 5);\n    while (dequeue(&q, &x)) printf(\"%d \", x);\n    printf(\"\\n\");\n}","add 1: 1\nadd 2: 1\nadd 3: 1\nadd 4: 0\n2 3 5"]]],
      ["Cây nhị phân tìm kiếm","Binary search trees","Nút bên trái nhỏ hơn, nút bên phải lớn hơn, nên đi từ trái qua phải là ra thứ tự tăng dần. Chèn dữ liệu đã sắp sẵn sẽ làm cây lệch thành một đường dài và chậm đi; cây đỏ đen sinh ra để tránh việc đó.","Left children are smaller and right children larger, so walking left to right gives sorted order. Inserting already sorted data turns the tree into one long, slow line; red-black trees exist to prevent that.",[["#include <stdio.h>\n#include <stdlib.h>\n\ntypedef struct Node { int key; struct Node *left, *right; } Node;\n\nNode *insert(Node *root, int key) {\n    if (!root) {\n        Node *n = malloc(sizeof *n);\n        if (!n) abort();\n        *n = (Node){key, NULL, NULL};\n        return n;\n    }\n    if (key < root->key) root->left = insert(root->left, key);\n    else if (key > root->key) root->right = insert(root->right, key);\n    return root;\n}\n\nconst Node *find(const Node *n, int key) {\n    while (n && n->key != key) n = key < n->key ? n->left : n->right;\n    return n;\n}\n\nvoid print(const Node *n) {\n    if (!n) return;\n    print(n->left);\n    printf(\"%d \", n->key);\n    print(n->right);\n}\n\nvoid destroy(Node *n) {\n    if (!n) return;\n    destroy(n->left);\n    destroy(n->right);\n    free(n);\n}\n\nint main(void) {\n    int keys[] = {5, 2, 8, 1, 9, 2};\n    Node *root = NULL;\n    for (int i = 0; i < 6; i++) root = insert(root, keys[i]);\n    print(root);\n    printf(\"\\n%d %d\\n\", find(root, 8) != NULL, find(root, 7) != NULL);\n    destroy(root);\n}","1 2 5 8 9\n1 0"]]],
      ["Bảng băm","Hash tables","Biến khóa thành một số rồi dùng số đó làm vị trí, nên tìm gần như ngay lập tức. Hai khóa trùng chỗ thì dò sang ô kế tiếp. Bảng phải luôn còn ô trống, bản thật sẽ tự mở rộng. `dict` của Python cũng là bảng băm.","Turn a key into a number and use it as a position, so lookup is almost instant. If two keys collide, try the next slot. The table must always keep empty slots; real ones grow by themselves. Python's `dict` is a hash table too.",[["#include <stdio.h>\n#include <string.h>\n\n#define SIZE 64                      // a power of two, never let it fill up\n\ntypedef struct { const char *key; int value; } Slot;\n\nunsigned hash(const char *s) {\n    unsigned h = 2166136261u;        // FNV-1a\n    for (; *s; s++) h = (h ^ (unsigned char)*s) * 16777619u;\n    return h;\n}\n\nint *get(Slot *table, const char *key) {\n    unsigned i = hash(key) % SIZE;\n    while (table[i].key && strcmp(table[i].key, key) != 0) i = (i + 1) % SIZE;\n    table[i].key = key;\n    return &table[i].value;\n}\n\nint main(void) {\n    Slot table[SIZE] = {0};\n    const char *words[] = {\"to\", \"be\", \"or\", \"not\", \"to\", \"be\"};\n    for (int i = 0; i < 6; i++) ++*get(table, words[i]);\n    printf(\"to %d, or %d\\n\", *get(table, \"to\"), *get(table, \"or\"));\n}","to 2, or 1"]]]
    ]],
    ["C nâng cao", "Advanced C", [
      ["Toán tử bit","Bitwise operators","`&` giữ lại, `|` bật, `^` đảo, `~` lật hết, `<<` và `>>` dịch bit. Nhiều cờ bật tắt gói gọn trong một số, như quyền đọc, ghi, chạy của file. Mẹo hay: `x & (x - 1)` xóa bit 1 cuối cùng, và `a ^ a` luôn bằng 0.","`&` keeps, `|` turns on, `^` toggles, `~` flips everything, `<<` and `>>` shift. Many on/off flags fit in one number, like a file's read, write and execute permissions. Handy tricks: `x & (x - 1)` clears the lowest 1 bit, and `a ^ a` is always 0.",[["#include <stdio.h>\n\nenum { READ = 1 << 0, WRITE = 1 << 1, EXEC = 1 << 2 };\n\nint main(void) {\n    unsigned p = READ | WRITE;       // turn on\n    p |= EXEC;\n    p &= ~WRITE;                     // turn off\n    printf(\"%u %d %d\\n\", p, (p & READ) != 0, (p & WRITE) != 0);\n\n    unsigned n = 44;\n    int ones = 0;\n    for (unsigned x = n; x; x &= x - 1) ones++;\n    for (int i = 7; i >= 0; i--) printf(\"%u\", n >> i & 1);\n    printf(\" = 0x%X, %d ones\\n\", n, ones);\n\n    int a[] = {4, 7, 4, 9, 7}, single = 0;\n    for (int i = 0; i < 5; i++) single ^= a[i];\n    printf(\"only once: %d\\n\", single);\n}","5 1 0\n00101100 = 0x2C, 3 ones\nonly once: 9"]]],
      ["Tham số dòng lệnh","Command-line arguments","`argc` là số tham số, `argv` là mảng chuỗi, trong đó `argv[0]` thường là tên chương trình. In lỗi ra `stderr` và trả về số khác 0 để chương trình gọi nó biết là hỏng.","`argc` is the number of arguments and `argv` an array of strings, where `argv[0]` is usually the program name. Print errors to `stderr` and return a non-zero number so the caller knows it failed.",[["#include <stdio.h>\n#include <stdlib.h>\n\nint main(int argc, char *argv[]) {\n    if (argc < 2) {\n        fprintf(stderr, \"usage: %s number...\\n\", argv[0]);\n        return 1;\n    }\n    double sum = 0;\n    for (int i = 1; i < argc; i++) sum += strtod(argv[i], NULL);\n    printf(\"%d numbers, sum %g\\n\", argc - 1, sum);\n}","3 numbers, sum 17.5"],["gcc -std=c17 main.c -o main\n./main 3 4.5 10","","bash"]]],
      ["Hàm nhận số tham số tùy ý","Functions with any number of arguments","`printf` làm được vậy nhờ `stdarg.h`. Hàm không tự biết có bao nhiêu tham số hay kiểu gì, nên phải truyền số lượng hoặc chuỗi định dạng. Lấy sai kiểu là lỗi mà compiler thường không báo.","`printf` does this with `stdarg.h`. The function can't tell how many arguments there are or their types, so pass a count or a format string. Reading the wrong type is a bug the compiler usually misses.",[["#include <stdio.h>\n#include <stdarg.h>\n\nint sum(int count, ...) {\n    va_list args;\n    va_start(args, count);\n    int total = 0;\n    for (int i = 0; i < count; i++) total += va_arg(args, int);\n    va_end(args);\n    return total;\n}\n\nvoid log_info(const char *format, ...) {\n    va_list args;\n    va_start(args, format);\n    printf(\"[info] \");\n    vprintf(format, args);\n    printf(\"\\n\");\n    va_end(args);\n}\n\nint main(void) {\n    printf(\"%d\\n\", sum(3, 10, 20, 30));\n    log_info(\"%s has %d stations\", \"C\", 1);\n}","60\n[info] C has 1 stations"]]],
      ["Thread và mutex","Threads and mutexes","Bốn luồng cùng tăng một biến. Không có khóa thì hai luồng có thể đọc cùng giá trị cũ và mất lượt cộng. Mutex cho từng luồng vào một. Biên dịch thêm `-pthread`; Visual Studio không có sẵn thư viện này.","Four threads increase the same variable. Without a lock, two may read the same old value and lose an addition. A mutex lets them in one at a time. Compile with `-pthread`; Visual Studio doesn't include this library.",[["#include <stdio.h>\n#include <pthread.h>\n\nstatic long total = 0;\nstatic pthread_mutex_t lock = PTHREAD_MUTEX_INITIALIZER;\n\nstatic void *work(void *arg) {\n    int times = *(const int *)arg;\n    for (int i = 0; i < times; i++) {\n        pthread_mutex_lock(&lock);\n        total++;\n        pthread_mutex_unlock(&lock);\n    }\n    return NULL;\n}\n\nint main(void) {\n    pthread_t threads[4];\n    int times = 10000, started = 0;\n    while (started < 4 &&\n           pthread_create(&threads[started], NULL, work, &times) == 0) started++;\n    for (int i = 0; i < started; i++) pthread_join(threads[i], NULL);\n    printf(\"%ld\\n\", total);\n}","40000"]]]
    ]]
];
