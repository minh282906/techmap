// Ga đã đóng (廃駅): công nghệ từng nổi tiếng nay đã ngừng. Không đánh số, không tính vào số ga đang chạy.
// mã: [mã khâu, tên, katakana, mở, đóng, [loại, là gì, vì sao đóng, để lại gì] vi, [...] en, [ga nên đi thay], nguồn]
const CLOSED = {
  flash: ["giao-dien-web", "Flash Player", "フラッシュ", "1996", "31/12/2020",
    ["Plugin chạy hoạt hình, game và video trong trình duyệt", "Một thời, game web, quảng cáo động và cả YouTube đều chạy bằng Flash.", "Flash hay có lỗ hổng bảo mật, tốn pin, và iPhone chưa bao giờ hỗ trợ. HTML5 làm được phần lớn việc đó mà không cần plugin.", "Cả một thời game web. Dự án Ruffle giúp chạy lại nhiều file Flash cũ ngay trong trình duyệt."],
    ["A plugin for animation, games and video in the browser", "Web games, animated ads and even YouTube once ran on Flash.", "Flash had frequent security holes, drained batteries, and never ran on the iPhone. HTML5 took over most of its work with no plugin.", "A whole era of web games. The Ruffle project plays many old Flash files right in the browser."],
    ["html", "javascript", "threejs"], "https://www.adobe.com/products/flashplayer/end-of-life.html"],
  angularjs: ["giao-dien-web", "AngularJS", "アンギュラージェイエス", "2010", "31/12/2021",
    ["Framework giao diện web đời đầu của Google", "Bản Angular 1.x, từng là lựa chọn số một để làm web một trang.", "Google viết lại từ đầu thành Angular 2 vào năm 2016. Hai bản khác nhau nhiều tới mức phải chuyển đổi chứ không nâng cấp thẳng được.", "Ý tưởng dữ liệu đổi thì giao diện tự đổi theo. Nhiều hệ thống cũ trong công ty vẫn còn chạy."],
    ["Google's first web UI framework", "Angular 1.x, once the top choice for single-page apps.", "Google rewrote it from scratch as Angular 2 in 2016. The two differ so much that you migrate rather than upgrade.", "The idea that the page updates itself when data changes. Many older company systems still run it."],
    ["angular", "react", "vue"], "https://docs.angularjs.org/misc/version-support-status"],
  atom: ["editor", "Atom", "アトム", "2014", "15/12/2022",
    ["Trình soạn code của GitHub, sửa được mọi thứ", "Editor viết bằng công nghệ web, cho người dùng chỉnh tới từng chi tiết.", "Vài năm cuối gần như không có tính năng mới. GitHub dừng Atom để tập trung vào VS Code và Codespaces.", "Electron, bộ khung làm ra cho Atom, nay chạy VS Code và Discord. Một số người làm Atom sau đó làm ra Zed."],
    ["GitHub's hackable code editor", "An editor built with web technology that users could change down to the details.", "It had seen little new development for years. GitHub ended it to focus on VS Code and Codespaces.", "Electron, the framework made for Atom, now powers VS Code and Discord. Some of its makers went on to build Zed."],
    ["vscode", "zed"], "https://github.blog/news-insights/product-news/sunsetting-atom/"],
  centos: ["he-dieu-hanh", "CentOS Linux", "セントオーエス", "2004", "30/06/2024",
    ["Bản miễn phí dựng lại từ Red Hat Enterprise Linux", "Nhiều năm liền là lựa chọn quen thuộc cho server: giống Red Hat mà không mất tiền.", "Red Hat dừng CentOS Linux để dồn sức cho CentOS Stream. Bản 8 dừng cuối năm 2021, bản 7 là bản cuối cùng, dừng tháng 6/2024.", "Một người sáng lập CentOS lập ra Rocky Linux để thay thế. AlmaLinux cũng ra đời vì lý do này."],
    ["A free rebuild of Red Hat Enterprise Linux", "For years a default choice for servers: like Red Hat, at no cost.", "Red Hat ended CentOS Linux to focus on CentOS Stream. Version 8 stopped at the end of 2021, and version 7, the last one, in June 2024.", "A CentOS co-founder started Rocky Linux to replace it. AlmaLinux was born for the same reason."],
    ["redhat", "debian", "linux"], "https://www.centos.org/centos-linux-eol/"]
};
