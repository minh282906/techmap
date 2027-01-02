LESSONS["powerpoint"] = [
    ["Dùng PowerPoint", "Using PowerPoint", [
      ["Khung một bài nói 10 phút", "A 10-minute talk",
        "Khoảng một phút mỗi slide. Viết dàn ý này trước rồi mới mở PowerPoint.",
        "About a minute per slide. Write this outline before opening PowerPoint.",
        [[`1  The problem, in one sentence
2  Who it hurts and how much
3  What we tried
4  The solution, one picture
5  Demo or screenshot
6  Result in numbers
7  What we need from you`, "", "text"]]],
      ["Tạo slide bằng Python", "Creating slides with Python",
        "Hợp cho báo cáo lặp lại mỗi tuần. Cài bằng `pip install python-pptx`.",
        "Good for reports that repeat weekly. Install with `pip install python-pptx`.",
        [[`from pptx import Presentation

prs = Presentation()
slide = prs.slides.add_slide(prs.slide_layouts[0])
slide.shapes.title.text = "Weekly report"
slide.placeholders[1].text = "Orders: 128"
prs.save('report.pptx')`, "", "python"]]]
    ]]
];
