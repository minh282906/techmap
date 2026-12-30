LESSONS["eclipse"] = [
    ["Dùng Eclipse", "Using Eclipse", [
      ["Workspace và perspective", "Workspaces and perspectives",
        "Workspace giữ thiết lập và danh sách project. Perspective là bố cục cho từng việc, ví dụ Java hoặc Debug. Project Maven hay Gradle nên nhập bằng Import để Eclipse tự lấy classpath.",
        "A workspace holds settings and the project list. A perspective is a layout for a job, such as Java or Debug. Bring in Maven or Gradle projects with Import so Eclipse sets the classpath itself.",
        [[`Ctrl+Shift+T   open a type       Ctrl+Shift+R   open a file
F3             declaration       Ctrl+Shift+G   references
Ctrl+1         quick fix         Alt+Shift+R    rename
Ctrl+Shift+O   organize imports  Ctrl+Shift+F   format`, "", "text"]]],
      ["Khi Eclipse báo lỗi lạ", "When Eclipse shows odd errors",
        "Eclipse dùng trình biên dịch riêng, nên lỗi trong IDE có thể khác Maven. Thử lần lượt: Maven, Update Project; rồi Project, Clean; cuối cùng chạy với `-clean`. Tăng bộ nhớ trong `eclipse.ini` nếu workspace lớn.",
        "Eclipse has its own compiler, so IDE errors can differ from Maven's. Try Maven, Update Project; then Project, Clean; and finally start with `-clean`. Raise memory in `eclipse.ini` for large workspaces.",
        [[`-vmargs
-Xms1g
-Xmx4g`, ""]]]
    ]]
];
