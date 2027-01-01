LESSONS["kiro"] = [
    ["Dùng Kiro", "Using Kiro", [
      ["Ba file của một tính năng", "Three files per feature",
        "Duyệt lần lượt từng file rồi mới cho viết code.",
        "Approve each file in turn before any code is written.",
        [[`.kiro/
  specs/
    discount-codes/
      requirements.md   what it must do
      design.md         how it will work
      tasks.md          steps, ticked off one by one
  steering/
    tech.md             rules for the whole project`, "", "text"]]],
      ["Yêu cầu viết ra sao", "How requirements are written",
        "Mỗi dòng theo mẫu WHEN ... THE SYSTEM SHALL ..., nên kiểm tra được.",
        "Each line follows WHEN ... THE SYSTEM SHALL ..., so it can be checked.",
        [[`WHEN a customer enters a valid code
THE SYSTEM SHALL reduce the total by the code's percentage

WHEN a code has expired
THE SYSTEM SHALL keep the total and show "Code expired"`, "", "text"]]],
      ["File steering", "A steering file",
        "Ghi công cụ và quy ước một lần để không phải nhắc lại.",
        "Write tools and conventions once so you don't repeat them.",
        [[`# Technology
- Python 3.13, FastAPI, PostgreSQL
- Tests with pytest; every endpoint needs one
- No new dependency without asking`, "", "text"]]]
    ]]
];
