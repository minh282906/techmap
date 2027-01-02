LESSONS["overleaf"] = [
    ["Dùng Overleaf", "Using Overleaf", [
      ["Chỉ dịch một chương", "Building one chapter only",
        "Tách mỗi chương ra một file rồi dùng `\\includeonly`. Dịch nhanh hơn, số trang và tham chiếu vẫn giữ theo lần dịch đầy đủ trước.",
        "Put each chapter in its own file and use `\\includeonly`. Builds get faster, and page numbers and references stay as in the last full build.",
        [[`\\documentclass{report}
\\includeonly{chuong2}
\\begin{document}
\\include{chuong1}
\\include{chuong2}
\\end{document}`, "", "latex"]]],
      ["Gõ tiếng Việt", "Writing Vietnamese",
        "Mở cài đặt của dự án, đổi trình dịch sang XeLaTeX, rồi chọn font có đủ dấu.",
        "Open the project settings, switch the compiler to XeLaTeX, then pick a font with Vietnamese accents.",
        [[`\\documentclass{article}
\\usepackage{fontspec}
\\setmainfont{TeX Gyre Termes}
\\begin{document}
Xin chào, đây là tiếng Việt.
\\end{document}`, "", "latex"]]]
    ]]
];
