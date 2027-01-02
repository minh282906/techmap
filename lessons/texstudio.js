LESSONS["texstudio"] = [
    ["Dùng TeXstudio", "Using TeXstudio", [
      ["File đầu tiên", "A first file",
        "Dán vào, lưu thành `bai.tex`, rồi bấm `F5` để dịch và xem PDF. `F6` chỉ dịch, `F7` chỉ mở phần xem.",
        "Paste this, save it as `bai.tex`, then press `F5` to build and view the PDF. `F6` only compiles and `F7` only opens the viewer.",
        [[`\\documentclass{article}
\\usepackage[utf8]{vietnam}
\\begin{document}
Xin chào, đây là công thức $E = mc^2$.
\\end{document}`, "", "latex"]]],
      ["Nhảy giữa code và PDF", "Moving between code and PDF",
        "Giữ `Ctrl` rồi bấm vào một chỗ trong PDF, con trỏ nhảy về đúng dòng code. Ngược lại, bấm `F7` để PDF cuộn tới chỗ đang gõ.",
        "Hold `Ctrl` and click in the PDF to jump to that line of code. The other way round, `F7` scrolls the PDF to where you are typing.",
        []]
    ]]
];
