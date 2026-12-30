LESSONS["latex"] = [
    ["Cơ bản", "Basics", [
      ["Tài liệu đầu tiên", "A first document",
        "Phần trước `\\begin{document}` khai báo loại tài liệu và gói cần dùng, phần sau là nội dung. Có tiếng Việt thì compile bằng LuaLaTeX hoặc XeLaTeX với gói `fontspec` là gọn nhất.",
        "Everything before `\\begin{document}` sets the document type and packages; the content comes after. For Vietnamese text, the simplest route is LuaLaTeX or XeLaTeX with the `fontspec` package.",
        [[`\\documentclass[12pt]{article}
\\usepackage{fontspec}   % Unicode fonts, needs LuaLaTeX or XeLaTeX

\\title{Báo cáo thực tập}
\\author{Nguyễn An}

\\begin{document}
\\maketitle
\\tableofcontents

\\section{Giới thiệu}
Chữ \\textbf{đậm} và \\emph{nghiêng}.
\\end{document}`, "", "text"],
        [`latexmk -lualatex report.tex   # runs as many passes as needed
latexmk -c                     # remove temporary files`, "", "sh"]]],
      ["Công thức toán", "Maths",
        "Công thức trong dòng đặt giữa hai dấu `$`. Công thức đứng riêng dùng môi trường `equation` để có số thứ tự. Cú pháp này cũng dùng được ở KaTeX, MathJax trên web và công thức trong Markdown của GitHub.",
        "Inline maths goes between `$` signs. For a numbered formula on its own line, use the `equation` environment. The same syntax works in KaTeX and MathJax on the web, and in GitHub Markdown.",
        [[`The mean is $\\bar{x} = \\frac{1}{n} \\sum_{i=1}^{n} x_i$.

\\begin{equation}
  \\sigma = \\sqrt{\\frac{1}{n} \\sum_{i=1}^{n} (x_i - \\bar{x})^2}
  \\label{eq:std}
\\end{equation}

Equation~\\ref{eq:std} gives the standard deviation.`, "", "text"]]],
      ["Hình, bảng, trích dẫn", "Figures, tables, citations",
        "Đặt `\\label` ngay sau `\\caption` rồi gọi bằng `\\ref`, số sẽ tự đúng khi bạn thêm bớt hình. Dấu `??` trong PDF nghĩa là cần compile thêm lần nữa hoặc sai tên nhãn. `\\includegraphics` cần gói `graphicx`.",
        "Put `\\label` right after `\\caption` and refer to it with `\\ref`, and numbers stay right as you add or remove figures. `??` in the PDF means you need another pass or the label is misspelt. `\\includegraphics` needs the `graphicx` package.",
        [[`\\begin{figure}[ht]
  \\centering
  \\includegraphics[width=0.8\\linewidth]{loss.pdf}
  \\caption{Training loss}
  \\label{fig:loss}
\\end{figure}

Figure~\\ref{fig:loss} follows the method of~\\cite{vaswani2017}.

\\bibliographystyle{plain}
\\bibliography{refs}   % reads refs.bib`, "", "text"]]]
    ]]
];
