LESSONS["matlab"] = [
    ["Cơ bản", "Basics", [
      ["Ma trận và phép tính", "Matrices and operations",
        "Dấu chấm phẩy trong ngoặc là xuống dòng của ma trận, ở cuối lệnh là không in kết quả. `A \\ b` giải hệ phương trình.",
        "A semicolon inside brackets starts a new row; at the end of a command it hides the output. `A \\ b` solves a system of equations.",
        [[`A = [2 1; 1 3];
b = [5; 10];

x = A \\ b        % solve A*x = b
A * A           % matrix product
A .* A          % element by element
A(1, :)         % first row`, "", "text"]]],
      ["Vẽ đồ thị", "Plotting",
        "Tạo trục thời gian, tính một lần cho cả mảng, rồi vẽ.",
        "Create a time axis, compute the whole array at once, then plot.",
        [[`t = linspace(0, 1, 500);
y = sin(2*pi*5*t) .* exp(-3*t);

plot(t, y)
xlabel("Time (s)")
ylabel("Amplitude")
grid on`, "", "text"]]],
      ["Viết hàm", "Writing functions",
        "Hàm trả về được nhiều giá trị. Lưu trong file cùng tên với hàm thì gọi được từ nơi khác.",
        "A function can return several values. Save it in a file with the same name to call it from elsewhere.",
        [[`function [avg, spread] = summarize(x)
    avg = mean(x);
    spread = std(x);
end`, "", "text"],
        [`[m, s] = summarize([3 5 8 13]);
fprintf("%.2f %.2f\\n", m, s)`, "", "text"]]]
    ]]
];
