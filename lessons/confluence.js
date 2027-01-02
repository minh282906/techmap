LESSONS["confluence"] = [
    ["Dùng Confluence", "Using Confluence", [
      ["Trang ghi quyết định", "A decision page",
        "Ghi lý do quan trọng hơn ghi kết quả: sau này người mới sẽ hỏi vì sao.",
        "The reason matters more than the result: new people will ask why.",
        [[`Title:     Use PostgreSQL for orders
Status:    Accepted, 2026-11-03
Owner:     Backend team
Context:   Orders need transactions and reports
Options:   PostgreSQL, MongoDB
Decision:  PostgreSQL, the team already knows it
Review:    2027-05`, "", "text"]]],
      ["Tìm trang bằng CQL", "Finding pages with CQL",
        "Dùng trong API hoặc công cụ cần lọc trang theo điều kiện.",
        "Used in the API and tools that filter pages by condition.",
        [[`type = page AND space = ENG AND title ~ "deploy" ORDER BY lastmodified DESC`, "", "text"]]]
    ]]
];
