LESSONS["word"] = [
    ["Dùng Word cho gọn", "Using Word well", [
      ["Tạo file Word bằng Python", "Creating Word files with Python",
        "Hợp khi cần xuất hàng loạt hợp đồng, phiếu từ dữ liệu. Cài bằng `pip install python-docx`.",
        "Handy for producing many contracts or forms from data. Install with `pip install python-docx`.",
        [[`from docx import Document

doc = Document()
doc.add_heading('Invoice 1042', level=1)
doc.add_paragraph('Customer: Lan Nguyen')
table = doc.add_table(rows=1, cols=2)
table.rows[0].cells[0].text = 'Item'
table.rows[0].cells[1].text = 'Price'
doc.save('invoice-1042.docx')`, "", "python"]]],
      ["Viết Markdown, nộp Word", "Writing Markdown, delivering Word",
        "Dùng Pandoc để đổi qua lại. File mẫu quyết định kiểu chữ của bản Word.",
        "Pandoc converts both ways. A reference file decides how the Word version looks.",
        [[`pandoc report.md -o report.docx
pandoc report.md --reference-doc=company.docx -o report.docx
pandoc -s old.docx -t markdown -o old.md`, "", "sh"]]],
      ["Gõ công thức LaTeX trong Word", "Typing LaTeX formulas in Word",
        "Có trong bản Microsoft 365. Bấm Alt và = để mở ô công thức, chọn LaTeX ở thẻ Equation.",
        "Available in Microsoft 365. Press Alt and = for an equation, then choose LaTeX on the Equation tab.",
        [[`\\frac{a}{b+c}`, "", "latex"]]]
    ]]
];
