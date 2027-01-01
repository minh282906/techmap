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
\\bibliography{refs}   % reads refs.bib`, "", "text"]]],
      ["Cài gì để viết LaTeX", "What to install",
        "Cần hai thứ: một bộ cài LaTeX và một chỗ để gõ. TeX Live và MiKTeX là bộ cài, chọn một. latexmk tự biên dịch đủ số lần. Nó viết bằng Perl: TeX Live trên Windows kèm sẵn Perl, còn MiKTeX thì phải cài thêm Strawberry Perl. LaTeX Workshop (VS Code) và VimTeX (Vim, Neovim) chỉ là phần nối editor với bộ cài. Overleaf có sẵn tất cả trên web.",
        "You need two things: a LaTeX distribution and somewhere to type. TeX Live and MiKTeX are distributions; pick one. latexmk compiles as many times as needed. It is written in Perl: TeX Live on Windows includes Perl, but MiKTeX needs Strawberry Perl as well. LaTeX Workshop (VS Code) and VimTeX (Vim, Neovim) only connect an editor to the distribution. Overleaf has everything on the web.",
        [[`Overleaf          no install, easy to share
TeX Live          Linux, Windows; the full version is several GB
MacTeX            TeX Live packaged for macOS
MiKTeX            downloads packages when a document needs them
                  MiKTeX Console = its window for updates and packages`, "", "text"],
        [`latexmk --version
lualatex --version
kpsewhich tikz.sty      # prints a path if the package is installed`, "", "sh"]]],
      ["File phụ là gì, cất đi đâu", "Helper files and where to put them",
        "LaTeX ghi ghi chú ra ổ cứng để lần chạy sau đọc lại. Đừng xóa sau mỗi lần biên dịch, vì lần sau sẽ phải chạy lại từ đầu. Cho chúng vào thư mục \`build\` là gọn. Nếu dùng LaTeX Workshop, hai dòng cài đặt dưới đây giữ PDF ở chỗ cũ, chỉ dời file phụ.",
        "LaTeX writes notes to disk for its next run. Don't delete them after every build, or the next one starts from scratch. Put them in a \`build\` folder instead. With LaTeX Workshop, the two settings below leave the PDF where it is and move only the helper files.",
        [[`.aux               labels, page numbers, citations
.toc .lof .lot     table of contents, figures, tables
.bbl .blg          formatted references, and their log
.log               everything that happened, including errors
.out               PDF bookmarks (hyperref)
.synctex.gz        jump between the PDF and the source
.fls .fdb_latexmk  how latexmk knows what changed

.bib is yours: the list of sources. Keep it.`, "", "text"],
        [`{
  "latex-workshop.latex.outDir": "%DIR%",
  "latex-workshop.latex.auxDir": "%DIR%/build"
}`, "", "json"],
        [`latexmk -lualatex -auxdir=build report.tex
echo "build/" >> .gitignore`, "", "sh"]]]
    ]]
];
