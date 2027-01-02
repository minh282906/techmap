LESSONS["google-docs"] = [
    ["Dùng Google Docs", "Using Google Docs", [
      ["Dán và xuất Markdown", "Pasting and exporting Markdown",
        "Bật ở Tools > Preferences > Enable Markdown. Tiện khi chuyển bài AI viết vào tài liệu.",
        "Turn it on in Tools > Preferences > Enable Markdown. Handy for moving AI-written text into a document.",
        [[`Right-click > Paste from Markdown
Right-click > Copy as Markdown
File > Download > Markdown (.md)`, "", "text"]]],
      ["Tạo tài liệu bằng Apps Script", "Creating documents with Apps Script",
        "Mở script.google.com, dán đoạn này rồi chạy. Lần đầu Google sẽ hỏi quyền.",
        "Open script.google.com, paste this and run it. Google asks for permission the first time.",
        [[`function createReport() {
  const doc = DocumentApp.create('Weekly report');
  const body = doc.getBody();
  body.appendParagraph('Weekly report').setHeading(DocumentApp.ParagraphHeading.HEADING1);
  body.appendParagraph('Orders this week: 128');
  Logger.log(doc.getUrl());
}`, "", "js"]]]
    ]]
];
