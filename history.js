// Lịch sử ngắn của từng ngôn ngữ và ga AI: mã ga: [tiếng Việt, tiếng Anh].
const HISTORY = {
  sketch: ["Bohemian Coding ra mắt Sketch năm 2010. Nhờ nhẹ và tập trung vào giao diện, Sketch lấy dần chỗ của Photoshop trong việc vẽ màn hình, rồi đến lượt mình bị Figma vượt qua khi cả nhóm cần sửa chung trên trình duyệt.",
    "Bohemian Coding launched Sketch in 2010. Light and focused on interfaces, it gradually replaced Photoshop for drawing screens, then was itself overtaken by Figma once teams wanted to edit together in a browser."],
  xd: ["Adobe giới thiệu XD năm 2015 với tên Project Comet, bản thử ra năm 2016. Năm 2022 Adobe thỏa thuận mua Figma với giá khoảng 20 tỷ USD rồi hủy cuối năm 2023 vì vướng cơ quan quản lý. XD chuyển sang chế độ bảo trì trong thời gian đó và không được phát triển trở lại.",
    "Adobe announced XD in 2015 as Project Comet, with a preview in 2016. In 2022 it agreed to buy Figma for about $20 billion, then dropped the deal in late 2023 over regulators' objections. XD went into maintenance mode during that time and development never resumed."],
  photoshop: ["Hai anh em Thomas và John Knoll bắt đầu viết Photoshop năm 1987, Adobe phát hành bản 1.0 cho máy Mac năm 1990. Từ năm 2013 các bản mới chỉ bán theo thuê bao Creative Cloud. Tên phần mềm phổ biến tới mức \"photoshop\" thành động từ chỉ việc sửa ảnh.",
    "Brothers Thomas and John Knoll started writing Photoshop in 1987, and Adobe released version 1.0 for the Mac in 1990. Since 2013 new versions have been sold only through Creative Cloud subscriptions. The name is so common that \"to photoshop\" became a verb."],
  illustrator: ["Adobe phát hành Illustrator năm 1987 cho máy Mac, trước cả Photoshop. Phần mềm xuất phát từ công cụ nội bộ để vẽ hình cho PostScript, ngôn ngữ mô tả trang in của chính Adobe.",
    "Adobe released Illustrator for the Mac in 1987, before Photoshop. It grew out of in-house tools for making graphics in PostScript, Adobe's own page description language."],
  gimp: ["Spencer Kimball và Peter Mattis viết GIMP khi còn là sinh viên Đại học California, Berkeley, công bố năm 1996. Bộ thư viện giao diện GTK ra đời từ chính dự án này, sau thành nền của môi trường desktop GNOME. Bản 3.0 phát hành tháng 3/2025.",
    "Spencer Kimball and Peter Mattis wrote GIMP as students at the University of California, Berkeley, and released it in 1996. The GTK interface toolkit was born in this project and later became the base of the GNOME desktop. Version 3.0 arrived in March 2025."],
  photopea: ["Ivan Kuckir, một lập trình viên ở Cộng hòa Séc, ra mắt Photopea năm 2013 và tự phát triển gần như một mình trong nhiều năm. Trang sống nhờ quảng cáo và gói Premium.",
    "Ivan Kuckir, a developer based in Czechia, launched Photopea in 2013 and built it almost alone for many years. The site is funded by ads and a Premium plan."],
  inkscape: ["Bốn lập trình viên tách Inkscape ra từ dự án Sodipodi năm 2003, đặt mục tiêu theo sát chuẩn SVG. Phải tới tháng 5/2020 bản 1.0 mới ra mắt.",
    "Four developers forked Inkscape from the Sodipodi project in 2003, aiming to follow the SVG standard closely. Version 1.0 didn't arrive until May 2020."],
  krita: ["Krita bắt đầu năm 1999 trong bộ ứng dụng văn phòng của KDE, ban đầu định làm phần mềm chỉnh ảnh. Tới năm 2009 nhóm phát triển chuyển hẳn sang phục vụ người vẽ. Tên lấy từ tiếng Thụy Điển, nghĩa là phấn, sáp màu.",
    "Krita began in 1999 inside KDE's office suite, first meant as an image editor. In 2009 the team refocused it on painters. The name comes from the Swedish for chalk or crayon."],
  canva: ["Melanie Perkins, Cliff Obrecht và Cameron Adams mở Canva tại Úc năm 2013. Năm 2024 Canva mua lại Serif, hãng làm bộ phần mềm đồ họa Affinity.",
    "Melanie Perkins, Cliff Obrecht and Cameron Adams launched Canva in Australia in 2013. In 2024 it bought Serif, maker of the Affinity graphics suite."],
  maya: ["Alias|Wavefront phát hành Maya năm 1998, gộp công nghệ từ nhiều phần mềm 3D trước đó. Autodesk mua lại hãng này năm 2006. Maya từng nhận giải Oscar kỹ thuật vì đóng góp cho ngành phim.",
    "Alias|Wavefront released Maya in 1998, combining technology from several earlier 3D packages. Autodesk bought the company in 2006. Maya has won a technical Academy Award for its contribution to film."],
  "3dsmax": ["Khởi đầu là 3D Studio chạy trên DOS, ra mắt năm 1990. Năm 1996 phần mềm được viết lại cho Windows NT với tên 3D Studio MAX, rồi đổi thành 3ds Max.",
    "It began as 3D Studio for DOS in 1990. In 1996 it was rewritten for Windows NT as 3D Studio MAX, later renamed 3ds Max."],
  python: ["Guido van Rossum bắt đầu viết Python cuối năm 1989 tại viện CWI (Hà Lan) và công bố bản đầu năm 1991. Tên lấy từ nhóm hài Monty Python, không phải con trăn. Python 3 ra năm 2008, cố ý không tương thích với Python 2, và Python 2 ngừng hỗ trợ từ đầu năm 2020. Bản 3.15 phát hành tháng 10/2026. Bản mặc định, CPython, viết bằng C.",
    "Guido van Rossum started Python in late 1989 at CWI in the Netherlands and released it in 1991. The name comes from Monty Python, not the snake. Python 3 arrived in 2008, deliberately incompatible with Python 2, whose support ended at the start of 2020. Version 3.15 came out in October 2026. The default implementation, CPython, is written in C."],
  html: ["Tim Berners-Lee tạo ra HTML tại CERN và công bố mô tả đầu tiên năm 1991, để các nhà khoa học chia sẻ tài liệu có link. HTML5 thành chuẩn của W3C năm 2014, thêm video, audio, canvas và các thẻ có nghĩa. Giờ HTML không còn đánh số phiên bản: WHATWG giữ một bản chuẩn cập nhật liên tục. Logo khiên cam số 5 do W3C công bố tháng 1/2011, đến nay vẫn được dùng.",
    "Tim Berners-Lee created HTML at CERN and published the first description in 1991 so scientists could share linked documents. HTML5 became a W3C standard in 2014, adding video, audio, canvas and meaningful tags. HTML no longer has version numbers: WHATWG keeps one living standard. W3C released the orange shield with the 5 in January 2011, and it is still in use."],
  css: ["Håkon Wium Lie đề xuất CSS năm 1994, khi còn làm cùng Tim Berners-Lee ở CERN, để tách hình thức khỏi nội dung. CSS1 thành chuẩn năm 1996. Từ CSS3, chuẩn được chia thành nhiều phần phát triển riêng. Grid có mặt trên các trình duyệt lớn từ năm 2017. Khiên xanh số 3 quen thuộc chưa từng là logo chính thức. Logo tím hiện nay ra cuối năm 2024, lấy màu rebeccapurple để tưởng nhớ Rebecca, con gái của chuyên gia CSS Eric Meyer.",
    "Håkon Wium Lie proposed CSS in 1994, while working with Tim Berners-Lee at CERN, to separate looks from content. CSS1 became a standard in 1996. Since CSS3 the standard has been split into modules that evolve separately. Grid reached the major browsers in 2017. The familiar blue shield with the 3 was never an official logo. The purple one dates from late 2024 and uses rebeccapurple in memory of Rebecca, the daughter of CSS expert Eric Meyer."],
  nodejs: ["Trước đây JavaScript gần như chỉ chạy trong trình duyệt. Netscape có thử đưa nó lên server từ giữa thập niên 1990 nhưng không phổ biến. Năm 2009 Ryan Dahl lấy V8 từ Chrome ra làm Node.js, cho JavaScript chạy thẳng trên máy tính, nên viết được cả server và công cụ dòng lệnh. npm ra đời năm 2010 rồi được cài kèm Node.js. Năm 2018 Ryan Dahl công bố Deno để làm lại những điều tiếc nuối.",
    "JavaScript used to run almost only inside browsers. Netscape tried it on servers in the mid-1990s, but it never caught on. In 2009 Ryan Dahl took V8 out of Chrome to make Node.js, running JavaScript straight on a computer, so it could be used for servers and command-line tools. npm arrived in 2010 and later shipped with Node.js. In 2018 Dahl announced Deno to redo the parts he regretted."],
  javascript: ["Brendan Eich viết bản đầu tiên trong khoảng 10 ngày vào tháng 5/1995 tại Netscape. Tên gọi ăn theo Java vì lý do tiếp thị, hai ngôn ngữ gần như không liên quan. Chuẩn hóa thành ECMAScript năm 1997, thay đổi lớn nhất là ES2015. Node.js (2009) đưa JavaScript ra ngoài trình duyệt. Engine phổ biến nhất, V8, viết bằng C++.",
    "Brendan Eich wrote the first version in about 10 days in May 1995 at Netscape. The name borrowed from Java for marketing; the two are barely related. It was standardised as ECMAScript in 1997, with ES2015 the largest update. Node.js (2009) took it out of the browser. The most common engine, V8, is written in C++."],
  typescript: ["Microsoft công bố năm 2012, do Anders Hejlsberg (cha đẻ C#) dẫn dắt, để viết ứng dụng JavaScript lớn dễ hơn. Compiler ban đầu viết bằng chính TypeScript. Tháng 7/2026, bản 7.0 ra mắt với compiler viết lại bằng Go, Microsoft cho biết build đầy đủ thường nhanh hơn 8 đến 12 lần.",
    "Microsoft announced it in 2012, led by Anders Hejlsberg, the creator of C#, to make large JavaScript apps manageable. The compiler was first written in TypeScript itself. In 2025 Microsoft announced a rewrite in Go that compiles around 10 times faster."],
  php: ["Rasmus Lerdorf viết một bộ công cụ bằng C năm 1994 để theo dõi lượt xem trang cá nhân, nên tên gốc là Personal Home Page. Zeev Suraski và Andi Gutmans viết lại phần lõi cho PHP 3 (1998). PHP 7 (2015) nhanh gấp đôi bản trước, PHP 8 (2020) thêm JIT.",
    "Rasmus Lerdorf wrote a set of C tools in 1994 to track visits to his page, hence Personal Home Page. Zeev Suraski and Andi Gutmans rewrote the core for PHP 3 (1998). PHP 7 (2015) doubled the speed and PHP 8 (2020) added a JIT."],
  ruby: ["Yukihiro Matsumoto (Matz) phát hành năm 1995 tại Nhật, với mục tiêu làm lập trình viên thấy vui khi viết code. Ruby nổi tiếng toàn cầu nhờ Ruby on Rails (2004). Bản chính, CRuby, viết bằng C.",
    "Yukihiro Matsumoto (Matz) released it in Japan in 1995, aiming to make programmers happy. Ruby became known worldwide through Ruby on Rails (2004). The main implementation, CRuby, is written in C."],
  lua: ["Ra đời năm 1993 tại đại học PUC-Rio, Brazil. Lua nghĩa là mặt trăng trong tiếng Bồ Đào Nha. Viết bằng ANSI C thuần để nhúng được ở mọi nơi, nên có mặt trong World of Warcraft, Redis, Nginx, Neovim.",
    "Created in 1993 at PUC-Rio in Brazil. Lua means moon in Portuguese. It is written in plain ANSI C so it embeds anywhere, which put it in World of Warcraft, Redis, Nginx and Neovim."],
  go: ["Robert Griesemer, Rob Pike và Ken Thompson (đồng tác giả Unix) bắt đầu tại Google năm 2007, vì chán cảnh chờ C++ biên dịch. Mở mã nguồn năm 2009, bản 1.0 năm 2012, thêm generics năm 2022. Compiler ban đầu viết bằng C, từ bản 1.5 viết bằng chính Go.",
    "Robert Griesemer, Rob Pike and Ken Thompson, co-creator of Unix, started it at Google in 2007, tired of waiting for C++ builds. Open-sourced in 2009, 1.0 in 2012, generics in 2022. The compiler began in C and has been written in Go since version 1.5."],
  java: ["James Gosling và nhóm tại Sun Microsystems bắt đầu năm 1991 với tên Oak, dành cho thiết bị điện tử gia dụng. Ra mắt năm 1995 cùng khẩu hiệu \"viết một lần, chạy mọi nơi\". Oracle mua Sun năm 2010. Từ 2018, mỗi sáu tháng có một bản mới. Máy ảo HotSpot viết bằng C++.",
    "James Gosling's team at Sun Microsystems started it in 1991 as Oak, for consumer electronics. It launched in 1995 with the slogan \"write once, run anywhere\". Oracle bought Sun in 2010. Since 2018 there is a release every six months. The HotSpot virtual machine is written in C++."],
  aspnet: ["Đời đầu tên là ASP (Active Server Pages), nay hay gọi là Classic ASP: ra tháng 12/1996, file đuôi .asp, chạy trên IIS và thường viết bằng VBScript. Tháng 1/2002 ASP.NET thay thế, viết bằng C# trên .NET Framework. Năm 2016 có ASP.NET Core, viết lại để chạy cả trên Linux và macOS. Classic ASP vẫn chạy được trên IIS nhưng chỉ còn ở hệ thống cũ, và Microsoft đang loại dần VBScript.", "It began as ASP (Active Server Pages), now often called Classic ASP: released in December 1996, with .asp files running on IIS, usually written in VBScript. ASP.NET replaced it in January 2002, using C# on the .NET Framework. ASP.NET Core followed in 2016, rebuilt to run on Linux and macOS too. Classic ASP still runs on IIS but survives only in old systems, and Microsoft is phasing VBScript out."],
  dotnet: ["Microsoft ra mắt .NET Framework 1.0 năm 2002, chỉ chạy trên Windows. Năm 2016 có .NET Core, viết lại để chạy cả trên Linux và macOS, mã nguồn mở. Năm 2020, bản 5 bỏ chữ Core, từ đó chỉ còn gọi là .NET và mỗi tháng 11 có một bản mới.", "Microsoft released .NET Framework 1.0 in 2002, for Windows only. .NET Core followed in 2016, rebuilt to run on Linux and macOS too, and open source. In 2020 version 5 dropped the word Core; since then it is just .NET, with a new version every November."],
  csharp: ["Microsoft giới thiệu năm 2000 cùng .NET, do Anders Hejlsberg thiết kế. Ban đầu chỉ chạy trên Windows, tới .NET Core (2016) mới đa nền tảng và mã nguồn mở. async/await xuất hiện ở C# 5 (2012), sau đó nhiều ngôn ngữ khác học theo. Compiler Roslyn viết bằng C#.",
    "Microsoft introduced it in 2000 with .NET, designed by Anders Hejlsberg. It ran only on Windows until .NET Core (2016) made it cross-platform and open source. async/await arrived in C# 5 (2012) and was later adopted by many languages. The Roslyn compiler is written in C#."],
  scala: ["Martin Odersky thiết kế tại EPFL (Thụy Sĩ) từ 2001, phát hành khoảng 2004. Tên ghép từ \"scalable language\". Phổ biến nhờ Twitter và Apache Spark, vốn viết bằng Scala. Scala 3 (2021) thay compiler và làm gọn cú pháp.",
    "Martin Odersky designed it at EPFL in Switzerland from 2001 and released it around 2004. The name comes from \"scalable language\". Twitter and Apache Spark, itself written in Scala, made it popular. Scala 3 (2021) brought a new compiler and cleaner syntax."],
  elixir: ["José Valim, từng ở nhóm phát triển Rails, bắt đầu năm 2011 và ra bản 1.0 năm 2014. Elixir chạy trên máy ảo của Erlang, thứ Ericsson làm từ thập niên 1980 cho tổng đài điện thoại, nên thừa hưởng khả năng chịu lỗi.",
    "José Valim, a former Rails core member, started it in 2011 and shipped 1.0 in 2014. It runs on the virtual machine of Erlang, built by Ericsson in the 1980s for telephone switches, and inherits its fault tolerance."],
  apache: ["Ra đời năm 1995 từ các bản vá mà một nhóm quản trị web viết thêm cho NCSA HTTPd. Chỉ khoảng một năm sau, nó thành web server được dùng nhiều nhất và giữ vị trí đó rất lâu. Nhóm này lập ra Apache Software Foundation năm 1999, nay quản lý hàng trăm dự án như Tomcat, Kafka, Maven, nên chữ Apache đứng trước tên phần mềm chỉ cho biết nó thuộc tổ chức này.", "It began in 1995 as a set of patches that a group of webmasters wrote for NCSA HTTPd. Within about a year it was the most used web server, a place it held for a long time. The group founded the Apache Software Foundation in 1999, which now looks after hundreds of projects such as Tomcat, Kafka and Maven, so Apache in front of a name only tells you which organisation it belongs to."],
  tomcat: ["James Duncan Davidson viết tại Sun Microsystems từ cuối năm 1998 làm bản mẫu cho chuẩn Servlet. Sun tặng code cho Apache Software Foundation năm 1999, bản Apache Tomcat đầu tiên mang số 3.0. Từ Tomcat 10, tên gói đổi từ javax sang jakarta vì Java EE được chuyển cho Eclipse Foundation và đổi tên thành Jakarta EE.", "James Duncan Davidson wrote it at Sun Microsystems from late 1998 as the reference implementation of the Servlet standard. Sun donated the code to the Apache Software Foundation in 1999, and the first Apache Tomcat release was 3.0. Tomcat 10 renamed packages from javax to jakarta after Java EE moved to the Eclipse Foundation and became Jakarta EE."],
  thonny: ["Aivar Annamaa làm Thonny từ năm 2014 tại Đại học Tartu ở Estonia, để sinh viên thấy được chương trình chạy ra sao. Từ tháng 6/2017 nó có sẵn trong hệ điều hành của Raspberry Pi, nên rất quen với người học lập trình trên bo mạch này.", "Aivar Annamaa began Thonny in 2014 at the University of Tartu in Estonia, so students could see how a program runs. Since June 2017 it has shipped with the Raspberry Pi's operating system, making it familiar to people learning on that board."],
  colab: ["Google làm Colab để dùng nội bộ rồi mở cho mọi người năm 2017. Nó dựa trên Jupyter, và nhờ có GPU miễn phí nên thành chỗ quen thuộc của người học deep learning.", "Google built Colab for internal use and opened it to everyone in 2017. It is based on Jupyter, and free GPUs made it a familiar place for people learning deep learning."],
  spyder: ["Pierre Raybaut viết và phát hành bản 1.0 tháng 10/2009, để người làm khoa học có một môi trường Python tiện như MATLAB. Từ năm 2012 cộng đồng cùng duy trì. Nhiều người biết tới Spyder vì nó đi kèm Anaconda.", "Pierre Raybaut wrote it and released version 1.0 in October 2009, to give scientists a Python environment as handy as MATLAB. The community has maintained it since 2012. Many people first meet it through Anaconda."],
  rstudio: ["Ra mắt tháng 2/2011, do công ty RStudio của J.J. Allaire làm, khi người dùng R phần lớn còn gõ lệnh trong cửa sổ console đơn giản. Năm 2022 công ty đổi tên thành Posit để nói rõ họ làm cả Python, còn IDE vẫn giữ tên RStudio. Cùng năm đó bản desktop chuyển từ Qt sang Electron.", "Released in February 2011 by J.J. Allaire's company RStudio, when most R users still typed into a plain console window. In 2022 the company renamed itself Posit to show that it also works on Python, while the IDE kept the name RStudio. That same year the desktop version moved from Qt to Electron."],
  pascal: ["Niklaus Wirth công bố năm 1970 tại Thụy Sĩ để dạy lập trình có cấu trúc, tên theo nhà toán học Blaise Pascal. Turbo Pascal của Borland (1983) đưa nó lên máy tính cá nhân, rồi Delphi (1995) thêm giao diện kéo thả. Ở Việt Nam, nó từng là ngôn ngữ trong sách Tin học phổ thông và các kỳ thi học sinh giỏi, nay phần lớn đã nhường chỗ cho Python và C++. Delphi và Free Pascal vẫn được phát triển.", "Niklaus Wirth published it in 1970 in Switzerland to teach structured programming, naming it after the mathematician Blaise Pascal. Borland's Turbo Pascal (1983) brought it to personal computers, and Delphi (1995) added drag-and-drop interfaces. In Vietnam it was long the language of school textbooks and programming contests, and has mostly given way to Python and C++. Delphi and Free Pascal are still developed."],
  haskell: ["Một ủy ban học thuật lập ra năm 1987 để thống nhất các ngôn ngữ hàm lazy đang phân tán, bản đặc tả đầu tiên ra năm 1990. Tên theo nhà logic học Haskell Curry. Compiler chính, GHC, chủ yếu viết bằng Haskell. Ý tưởng của nó ảnh hưởng tới Rust, Swift, Scala.",
    "An academic committee formed in 1987 to unify the scattered lazy functional languages, publishing the first report in 1990. It is named after the logician Haskell Curry. The main compiler, GHC, is mostly written in Haskell. Its ideas influenced Rust, Swift and Scala."],
  c: ["Dennis Ritchie tạo ra tại Bell Labs khoảng 1972, phát triển từ ngôn ngữ B, để viết lại Unix. Cuốn sách của Kernighan và Ritchie (1978) là chuẩn không chính thức cho tới khi có ANSI C năm 1989. Bản chuẩn mới nhất là C23. Linux, CPython và SQLite đều viết bằng C.",
    "Dennis Ritchie created it at Bell Labs around 1972, evolving the B language, to rewrite Unix. Kernighan and Ritchie's 1978 book was the informal standard until ANSI C in 1989. The latest standard is C23. Linux, CPython and SQLite are all written in C."],
  cpp: ["Bjarne Stroustrup bắt đầu năm 1979 tại Bell Labs với tên \"C with Classes\", đổi tên thành C++ năm 1983. Chuẩn ISO đầu tiên năm 1998. C++11 thay đổi lớn cách viết với auto, lambda, smart pointer, và từ đó cứ ba năm có một chuẩn mới.",
    "Bjarne Stroustrup started it in 1979 at Bell Labs as \"C with Classes\", renamed C++ in 1983. The first ISO standard came in 1998. C++11 changed the style with auto, lambdas and smart pointers, and a new standard has followed every three years."],
  rust: ["Graydon Hoare bắt đầu như dự án cá nhân năm 2006, Mozilla tài trợ từ 2009, bản 1.0 ra tháng 5/2015. Compiler đầu tiên viết bằng OCaml, sau đó viết lại bằng chính Rust. Rust Foundation lập năm 2021, và nhân Linux bắt đầu nhận code Rust từ cuối 2022.",
    "Graydon Hoare began it as a personal project in 2006, Mozilla sponsored it from 2009, and 1.0 shipped in May 2015. The first compiler was written in OCaml, then rewritten in Rust. The Rust Foundation formed in 2021, and the Linux kernel has accepted Rust code since late 2022."],
  assembly: ["Ra đời cuối thập niên 1940 để người ta khỏi phải viết mã máy bằng số. Kathleen Booth thường được nhắc tới là người đầu tiên đưa ra ý tưởng này, khoảng năm 1947 ở London. Tới năm 1973, Unix được viết lại phần lớn bằng C, mở đầu cho việc viết hệ điều hành bằng ngôn ngữ bậc cao hơn.", "It appeared in the late 1940s so people no longer had to write machine code as numbers. Kathleen Booth is often credited with the idea, around 1947 in London. In 1973 Unix was largely rewritten in C, opening the way for operating systems in higher-level languages."],
  wasm: ["Mozilla, Google, Microsoft và Apple cùng công bố năm 2015, thay cho asm.js, một tập con của JavaScript dùng làm đích biên dịch cho C++. Cuối năm 2017 cả bốn trình duyệt lớn đều chạy được, và W3C nhận làm chuẩn web năm 2019.", "Mozilla, Google, Microsoft and Apple announced it together in 2015 to replace asm.js, a JavaScript subset used as a compile target for C++. All four major browsers supported it by the end of 2017, and it became a W3C standard in 2019."],
  blood: ["Anomaly, nhóm làm OpenCode, công bố tháng 12/2026. Compiler và thư viện chuẩn đều viết bằng chính Blood. Chỉ sau vài ngày kho mã đã được rất nhiều người đánh dấu sao, nhưng số bản phát hành vẫn ở mức 0.0.x.", "Anomaly, the team behind OpenCode, announced it in December 2026. Its compiler and standard library are written in Blood itself. The repository gathered many stars within days, though releases are still numbered 0.0.x."],
  rattle: ["Anthropic đưa mã nguồn lên GitHub ngày 17/12/2026 dưới dạng bản nghiên cứu. Cú pháp và cách quản lý bộ nhớ theo Rust, phần chứng minh dựa trên nhiều năm nghiên cứu của giới học thuật như RustBelt và Iris.", "Anthropic put the source on GitHub on 17 December 2026 as a research preview. Its syntax and memory rules follow Rust, and its proofs build on years of academic work such as RustBelt and Iris."],
  zig: ["Andrew Kelley công bố năm 2016, mong có một ngôn ngữ thay C mà không có macro và hành vi ngầm. Zig Software Foundation, tổ chức phi lợi nhuận, lập năm 2020. Compiler ban đầu viết bằng C++, nay viết bằng Zig. TigerBeetle và Ghostty là hai dự án nổi tiếng viết bằng Zig. Bun cũng từng viết bằng Zig, tới bản 1.4 thì chuyển sang Rust.",
    "Andrew Kelley announced it in 2016, wanting a replacement for C without macros or hidden behaviour. The nonprofit Zig Software Foundation formed in 2020. The compiler began in C++ and is now written in Zig. TigerBeetle and Ghostty are two well-known projects written in it. Bun was too, until version 1.4 moved to Rust."],
  swift: ["Chris Lattner, tác giả LLVM, bắt đầu tại Apple năm 2010. Apple công bố ở WWDC 2014 để thay Objective-C và mở mã nguồn cuối năm 2015. Từ Swift 5 (2019) ABI đã ổn định. Compiler viết bằng C++ và Swift, dùng LLVM.",
    "Chris Lattner, author of LLVM, started it at Apple in 2010. Apple announced it at WWDC 2014 to replace Objective-C and open-sourced it in late 2015. The ABI has been stable since Swift 5 (2019). The compiler is written in C++ and Swift on LLVM."],
  kotlin: ["JetBrains công bố năm 2011 vì muốn một ngôn ngữ gọn hơn Java cho chính sản phẩm của họ. Tên theo đảo Kotlin gần Saint Petersburg. Bản 1.0 ra năm 2016, Google hỗ trợ chính thức trên Android từ 2017 và ưu tiên Kotlin từ 2019.",
    "JetBrains announced it in 2011, wanting something more concise than Java for its own products. It is named after Kotlin Island near Saint Petersburg. Version 1.0 came in 2016; Google made it official for Android in 2017 and preferred it from 2019."],
  dart: ["Lars Bak và Kasper Lund giới thiệu tại Google năm 2011 với tham vọng thay JavaScript trong trình duyệt. Mục tiêu đó không thành, nhưng Dart sống lại nhờ Flutter. Dart 3 (2023) bắt buộc null safety.",
    "Lars Bak and Kasper Lund introduced it at Google in 2011, hoping to replace JavaScript in the browser. That failed, but Flutter gave Dart a second life. Dart 3 (2023) made null safety mandatory."],
  r: ["Ross Ihaka và Robert Gentleman viết tại đại học Auckland (New Zealand) đầu thập niên 1990, dựa trên ngôn ngữ S của Bell Labs. Tên lấy từ chữ cái đầu tên hai tác giả và cũng chơi chữ với S. Bản 1.0 ra năm 2000. Lõi viết bằng C, Fortran và R.",
    "Ross Ihaka and Robert Gentleman wrote it at the University of Auckland in the early 1990s, based on Bell Labs' S language. The name takes the authors' initials and plays on S. Version 1.0 came in 2000. The core is written in C, Fortran and R."],
  julia: ["Jeff Bezanson, Stefan Karpinski, Viral Shah và Alan Edelman bắt đầu tại MIT năm 2009, công bố năm 2012, bản 1.0 năm 2018. Mục tiêu là bỏ cảnh viết thử bằng Python rồi viết lại bằng C++ cho nhanh. Chữ \"Ju\" trong tên Jupyter lấy từ Julia.",
    "Jeff Bezanson, Stefan Karpinski, Viral Shah and Alan Edelman started it at MIT in 2009, announced it in 2012 and shipped 1.0 in 2018. The goal was to stop prototyping in Python and rewriting in C++ for speed. The \"Ju\" in Jupyter comes from Julia."],
  markdown: ["John Gruber công bố năm 2004, có Aaron Swartz góp ý, với mục tiêu viết văn bản đọc được ngay mà vẫn đổi thành HTML. Mỗi nơi hiểu cú pháp một kiểu, nên năm 2014 CommonMark ra đời để thống nhất. GitHub dựa vào đó làm bản GFM có thêm bảng và checklist.",
    "John Gruber released it in 2004 with input from Aaron Swartz, aiming for text that reads well as is and still converts to HTML. Tools disagreed on the syntax, so CommonMark appeared in 2014 to settle it. GitHub built GFM on top, adding tables and checklists."],
  json: ["Douglas Crockford đặt tên và mô tả JSON đầu những năm 2000, lấy từ cách viết object có sẵn trong JavaScript. Nó dần thay XML trong web API vì gọn hơn. Hiện có hai chuẩn cùng mô tả một cú pháp: ECMA-404 và RFC 8259 (2017).", "Douglas Crockford named and described JSON in the early 2000s, based on the object syntax JavaScript already had. It gradually replaced XML in web APIs because it is more compact. Two standards describe the same syntax: ECMA-404 and RFC 8259 (2017)."],
  "openclaw": ["Peter Steinberger, lập trình viên người Áo, công bố tháng 11/2025 với tên Warelay. Đầu năm 2026 dự án đổi tên thành Moltbot sau khi Anthropic phản đối vì tên cũ giống Claude, ba ngày sau đổi tiếp thành OpenClaw. Tháng 2/2026 tác giả sang OpenAI, dự án giao cho một quỹ phi lợi nhuận.", "Austrian developer Peter Steinberger released it in November 2025 as Warelay. In early 2026 it became Moltbot after a trademark complaint from Anthropic over a name close to Claude, then OpenClaw three days later. In February 2026 he joined OpenAI and the project passed to a non-profit foundation."],
  "hermes": ["Nous Research, công ty Mỹ nổi tiếng với dòng model mở cũng tên Hermes, phát hành tháng 2/2026. Bản desktop cho Windows, macOS, Linux ra sau đó.", "Released in February 2026 by Nous Research, a US company known for its open models, also called Hermes. A desktop app for Windows, macOS and Linux followed."],
  cursor: ["Cursor do công ty Anysphere ở San Francisco làm. SpaceX mua lại, hoàn tất ngày 14/8/2026. Từ 30/11/2026 app đổi tên thành Grok Build, vẫn giữ logo khối lập phương.", "Cursor was made by Anysphere in San Francisco. SpaceX completed its purchase on 14 August 2026. On 30 November 2026 the app was renamed Grok Build and kept its cube logo."],
  grok: ["Ra đời với tên Grok Build, chỉ chạy trong terminal. Từ 30/11/2026 tên này dùng chung với app desktop, trước là Cursor, và bản terminal được gộp với CLI cũ của Cursor.", "It began as Grok Build, a terminal-only tool. Since 30 November 2026 it shares that name with the desktop app, formerly Cursor, and has been merged with the old Cursor CLI."],
  "grok-bot": ["Mở bản beta ngày 11/8/2026, sớm nhất trong bốn agent cá nhân của các hãng lớn ra cùng năm: Grok Bot, Muse, Dots, Claude Duet.", "Opened in beta on 11 August 2026, the first of four personal agents from large companies that year: Grok Bot, Muse, Dots and Claude Duet."],
  "muse-agent": ["Meta ra mắt ngày 8/9/2026. Đến tháng 12/2026 đã mở thêm ở Anh, EU và Ấn Độ.", "Launched by Meta on 8 September 2026. By December 2026 it had also opened in the UK, the EU and India."],
  "claude-duet": ["Anthropic giới thiệu bản thử nghiệm ngày 21/10/2026 cho người dùng Mỹ, có ngay trên web, iOS và Android. Ngày 10/12/2026 hết giai đoạn thử nghiệm, có thêm app cho Mac.", "Anthropic introduced it as a US research preview on 21 October 2026, on the web, iOS and Android. It left preview on 10 December 2026, with a Mac app added."],
  "dots": ["OpenAI ra mắt ngày 29/9/2026, lúc đầu chỉ cho gói cao. Từ 14/12/2026 mở cho cả gói Plus trên toàn cầu, gồm EEA, Anh và Thụy Sĩ.", "Launched by OpenAI on 29 September 2026 for higher plans only. From 14 December 2026 it also covers Plus worldwide, including the EEA, the UK and Switzerland."],
  n8n: ["Jan Oberhauser làm ra ở Berlin và công bố năm 2019. Tên viết tắt của nodemation, giữa chữ n đầu và n cuối có 8 chữ cái. Từ năm 2022 dùng giấy phép Sustainable Use License.", "Created in Berlin by Jan Oberhauser and released in 2019. The name shortens nodemation: eight letters sit between the first and last n. It has used the Sustainable Use License since 2022."],
  make: ["Ra đời ở Cộng hòa Séc với tên Integromat. Công ty Celonis mua lại năm 2020 và đổi tên thành Make năm 2022, nên bài hướng dẫn cũ vẫn gọi là Integromat.", "It began in the Czech Republic as Integromat. Celonis bought it in 2020 and renamed it Make in 2022, so older tutorials still say Integromat."],
  zapier: ["Wade Foster, Bryan Helmig và Mike Knoop lập ra năm 2011 tại Mỹ. Đây là một trong những dịch vụ đầu tiên giúp người không viết code nối các app web với nhau.", "Founded in the US in 2011 by Wade Foster, Bryan Helmig and Mike Knoop. It was one of the first services to let non-programmers connect web apps."],
  "gnu-make": ["Stuart Feldman viết bản Make đầu tiên năm 1976 tại Bell Labs, sau khi một đồng nghiệp mất cả buổi tìm lỗi trong chương trình chưa được build lại. GNU Make là bản của dự án GNU, do Richard Stallman và Roland McGrath viết, và là bản phổ biến nhất hiện nay.", "Stuart Feldman wrote the first Make in 1976 at Bell Labs, after a colleague spent a morning debugging a program that simply hadn't been rebuilt. GNU Make is the GNU project's version, written by Richard Stallman and Roland McGrath, and the most widely used today."],
  xml: ["W3C công bố XML 1.0 tháng 2/1998, rút gọn từ SGML, chuẩn đánh dấu tài liệu có từ thập niên 1980. Những năm 2000 nó là định dạng chính của web service, rồi nhường chỗ cho JSON trong web API. Bản đang dùng là XML 1.0 lần sửa thứ năm (2008).", "The W3C published XML 1.0 in February 1998 as a simplified form of SGML, a document markup standard from the 1980s. In the 2000s it was the main format for web services, then gave way to JSON in web APIs. The version in use is the fifth edition of XML 1.0 (2008)."],
  svg: ["W3C bắt đầu làm từ năm 1999 và công bố bản 1.0 tháng 9/2001. Nhiều năm đầu trình duyệt hỗ trợ kém, Internet Explorer tới bản 9 (2011) mới hiện được. Màn hình độ phân giải cao phổ biến thì SVG thành cách làm icon quen thuộc.", "The W3C started work in 1999 and published version 1.0 in September 2001. Browser support was poor for years; Internet Explorer only displayed it from version 9 (2011). As high-resolution screens spread, SVG became the usual way to make icons."],
  yaml: ["Clark Evans, Ingy döt Net và Oren Ben-Kiki làm ra từ năm 2001. Tên đọc là YAML Ain't Markup Language, ý nói nó chứa dữ liệu chứ không đánh dấu văn bản. Bản 1.2 (2009) bỏ kiểu đoán yes, no thành true, false, nhưng nhiều thư viện như PyYAML vẫn theo bản 1.1. Bản sửa mới nhất là 1.2.2, tháng 10/2021.", "Created from 2001 by Clark Evans, Ingy döt Net and Oren Ben-Kiki. The name stands for YAML Ain't Markup Language: it holds data rather than marking up text. Version 1.2 (2009) stopped reading yes and no as true and false, but many libraries, such as PyYAML, still follow 1.1. The latest revision is 1.2.2, from October 2021."],
  toml: ["Tom Preston-Werner, đồng sáng lập GitHub, công bố năm 2013. Tên viết tắt của Tom's Obvious, Minimal Language. Bản 1.0 ra tháng 1/2021, bản 1.1 ra tháng 12/2025. Python đọc được TOML mà không cần cài thêm từ bản 3.11 (2022).", "Published in 2013 by Tom Preston-Werner, a co-founder of GitHub. The name stands for Tom's Obvious, Minimal Language. Version 1.0 came out in January 2021 and 1.1 in December 2025. Python has read TOML without extra packages since 3.11 (2022)."],
  csv: ["Cách ghi bảng bằng dấu phẩy đã có từ thập niên 1970, trước cả máy tính cá nhân, nên không có tác giả hay chuẩn gốc. Tới tháng 10/2005 RFC 4180 mới ghi lại cách viết phổ biến nhất. Vì vậy mỗi phần mềm vẫn có khác biệt nhỏ.", "Writing tables with commas dates back to the 1970s, before personal computers, so it has no single author or original standard. RFC 4180 only wrote down the most common form in October 2005, which is why programs still differ in small ways."],
  latex: ["Donald Knuth làm ra TeX từ năm 1978 vì không hài lòng với bản in sách của mình. Đầu thập niên 1980, Leslie Lamport viết LaTeX trên TeX để người dùng lo nội dung thay vì dàn trang. LaTeX2e ra năm 1994 và vẫn là bản đang dùng.",
    "Donald Knuth began TeX in 1978, unhappy with how his own book was printed. In the early 1980s Leslie Lamport wrote LaTeX on top of it, so authors could think about content rather than layout. LaTeX2e came out in 1994 and is still the version in use."],
  typst: ["Laurenz Mädje và Martin Haug bắt đầu làm từ năm 2019, rồi viết thành luận văn thạc sĩ ở Đại học Kỹ thuật Berlin. Tháng 3/2023, compiler được mở mã nguồn cùng lúc web app ra bản beta.", "Laurenz Mädje and Martin Haug started it in 2019 and wrote their master's theses on it at TU Berlin. In March 2023 the compiler became open source, alongside the beta of the web app."],
  perl: ["Larry Wall viết Perl năm 1987 để xử lý báo cáo trên Unix. Thập niên 1990, phần lớn script CGI của web viết bằng Perl. Perl 6 tách thành ngôn ngữ riêng, đổi tên là Raku năm 2019.", "Larry Wall wrote Perl in 1987 to process reports on Unix. In the 1990s most CGI scripts on the web were in Perl. Perl 6 became its own language and was renamed Raku in 2019."],
  sql: ["Donald Chamberlin và Raymond Boyce ở IBM thiết kế năm 1974, dựa trên mô hình quan hệ của Edgar Codd. Tên ban đầu là SEQUEL. Thành chuẩn ANSI năm 1986 và ISO năm 1987.", "Donald Chamberlin and Raymond Boyce designed it at IBM in 1974, based on Edgar Codd's relational model. It was first named SEQUEL. It became an ANSI standard in 1986 and an ISO standard in 1987."],
  matlab: ["Cleve Moler viết bản đầu cuối thập niên 1970 để sinh viên dùng thư viện Fortran mà không phải học Fortran. Năm 1984, ông cùng Jack Little lập MathWorks để bán nó.", "Cleve Moler wrote the first version in the late 1970s so students could use Fortran libraries without learning Fortran. In 1984 he and Jack Little founded MathWorks to sell it."],
  fortran: ["Nhóm của John Backus ở IBM làm từ năm 1954, phát hành năm 1957. Đây là ngôn ngữ bậc cao đầu tiên được dùng rộng rãi, chứng minh compiler viết mã máy nhanh gần bằng người.", "John Backus's team at IBM began in 1954 and released it in 1957. It was the first widely used high-level language and showed that a compiler could write machine code nearly as fast as a person's."],
  cobol: ["Một ủy ban do Bộ Quốc phòng Mỹ bảo trợ thiết kế năm 1959, dựa nhiều vào ngôn ngữ FLOW-MATIC của Grace Hopper. Cuối thập niên 1990, sự cố Y2K khiến cả thế giới phải tìm lại người biết COBOL.", "A committee backed by the US Department of Defense designed it in 1959, drawing heavily on Grace Hopper's FLOW-MATIC. In the late 1990s the Y2K problem sent the world looking for COBOL programmers again."],
  clojure: ["Rich Hickey làm một mình hơn hai năm rồi phát hành năm 2007, bản 1.0 ra năm 2009. Công ty Cognitect của nhóm phát triển được ngân hàng Nubank mua năm 2020.", "Rich Hickey worked on it alone for over two years and released it in 2007, with version 1.0 in 2009. Cognitect, the company behind it, was bought by the bank Nubank in 2020."],
  erlang: ["Joe Armstrong, Robert Virding và Mike Williams tạo ra ở Ericsson năm 1986. Ericsson mở mã nguồn năm 1998.", "Joe Armstrong, Robert Virding and Mike Williams created it at Ericsson in 1986. Ericsson made it open source in 1998."],
  "objective-c": ["Brad Cox và Tom Love tạo ra đầu thập niên 1980. NeXT của Steve Jobs chọn nó năm 1988, rồi Apple mua NeXT và đưa nó vào Mac OS X, iPhone. Swift ra mắt năm 2014 để thay thế.", "Brad Cox and Tom Love created it in the early 1980s. Steve Jobs's NeXT adopted it in 1988, and when Apple bought NeXT it came to Mac OS X and the iPhone. Swift arrived in 2014 to replace it."],
  "oracle-db": ["Larry Ellison, Bob Miner và Ed Oates lập công ty năm 1977, bán Oracle V2 năm 1979. Đây là một trong những database SQL thương mại đầu tiên.", "Larry Ellison, Bob Miner and Ed Oates founded the company in 1977 and sold Oracle V2 in 1979, one of the first commercial SQL databases."],
  valkey: ["Tháng 3/2024, Redis bỏ giấy phép BSD. Chỉ vài ngày sau, nhiều người từng phát triển Redis lập Valkey từ bản 7.2.4. Redis thêm lại một giấy phép mở là AGPL vào năm 2025.", "In March 2024 Redis dropped its BSD licence. Within days, several Redis maintainers started Valkey from version 7.2.4. Redis added an open licence, AGPL, back in 2025."],
  duckdb: ["Mark Raasveldt và Hannes Mühleisen làm ở viện nghiên cứu CWI tại Amsterdam, công bố năm 2019. Bản 1.0 ra tháng 6/2024.", "Mark Raasveldt and Hannes Mühleisen built it at the CWI research institute in Amsterdam and presented it in 2019. Version 1.0 came out in June 2024."],
  spark: ["Matei Zaharia bắt đầu ở Đại học California, Berkeley năm 2009, nhanh hơn Hadoop MapReduce nhờ giữ dữ liệu trong RAM. Dự án chuyển sang Apache năm 2013, cùng năm nhóm lập Databricks.", "Matei Zaharia began it at the University of California, Berkeley in 2009; keeping data in memory made it faster than Hadoop MapReduce. It moved to Apache in 2013, the year the team founded Databricks."],
  airflow: ["Maxime Beauchemin làm ở Airbnb từ tháng 10/2014. Dự án vào Apache năm 2016, bản 3.0 ra tháng 4/2025.", "Maxime Beauchemin started it at Airbnb in October 2014. It joined Apache in 2016, and version 3.0 came out in April 2025."],
  "linux-mint": ["Clément Lefèbvre phát hành bản đầu năm 2006. Nhóm làm ra giao diện Cinnamon để giữ kiểu bàn làm việc truyền thống sau khi GNOME 3 đổi hẳn cách dùng.", "Clément Lefèbvre released the first version in 2006. The team created the Cinnamon desktop to keep a traditional layout after GNOME 3 changed how the desktop worked."],
  fedora: ["Bắt đầu năm 2003 khi Red Hat ngừng bản Red Hat Linux miễn phí và tách thành hai: RHEL trả phí cho doanh nghiệp, Fedora cho cộng đồng.", "It began in 2003 when Red Hat ended the free Red Hat Linux and split it in two: paid RHEL for companies and Fedora for the community."],
  wsl: ["Microsoft giới thiệu năm 2016, lúc đầu dịch lệnh Linux sang Windows. WSL 2 năm 2019 chuyển sang kernel Linux thật. Tháng 5/2025, Microsoft mở mã nguồn WSL.", "Microsoft introduced it in 2016, at first translating Linux calls to Windows. WSL 2 switched to a real Linux kernel in 2019. Microsoft made WSL open source in May 2025."],
  yolo: ["Joseph Redmon và cộng sự công bố YOLO năm 2015. Redmon ngừng nghiên cứu thị giác máy tính năm 2020 vì lo cách công nghệ bị dùng, các nhóm khác làm tiếp. Ultralytics phát hành YOLOv5 năm 2020.", "Joseph Redmon and colleagues introduced YOLO in 2015. Redmon stopped computer vision research in 2020 over how it was being used, and other groups carried on. Ultralytics released YOLOv5 in 2020."],
  mcp: ["Anthropic công bố tháng 11/2024. OpenAI và Google nhận dùng trong năm 2025. Tháng 12/2025, Anthropic trao MCP cho Agentic AI Foundation, thuộc Linux Foundation.", "Anthropic released it in November 2024. OpenAI and Google adopted it during 2025. In December 2025 Anthropic donated it to the Agentic AI Foundation, part of the Linux Foundation."],
  mqtt: ["Andy Stanford-Clark ở IBM và Arlen Nipper viết bản đầu năm 1999 để theo dõi đường ống dầu qua vệ tinh. Trở thành chuẩn OASIS năm 2014.", "Andy Stanford-Clark of IBM and Arlen Nipper wrote the first version in 1999 to monitor oil pipelines over satellite. It became an OASIS standard in 2014."],
  stripe: ["Anh em Patrick và John Collison lập công ty năm 2010, ra mắt công khai tháng 9/2011, nổi tiếng nhờ gắn thanh toán chỉ bằng vài dòng code.", "Brothers Patrick and John Collison founded it in 2010 and launched publicly in September 2011, becoming known for adding payments in a few lines of code."],
  shopify: ["Tobias Lütke, Daniel Weinand và Scott Lake mở cửa hàng bán ván trượt tuyết Snowdevil năm 2004, không ưng phần mềm có sẵn nên tự viết. Năm 2006 họ bán luôn phần mềm đó thành Shopify.", "Tobias Lütke, Daniel Weinand and Scott Lake opened a snowboard shop, Snowdevil, in 2004 and, unhappy with existing software, wrote their own. In 2006 they turned it into Shopify."],
  pygame: ["Pete Shinners viết pygame năm 2000. Năm 2023 một nhóm người đóng góp tách ra làm pygame-ce.", "Pete Shinners wrote pygame in 2000. In 2023 a group of contributors forked it as pygame-ce."],
  raylib: ["Ramon Santamaria viết từ năm 2013 để dạy sinh viên học thiết kế làm quen với lập trình game.", "Ramon Santamaria began it in 2013 to teach game programming to art students."],
  aseprite: ["David Capello bắt đầu viết từ năm 2001. Từ năm 2016 giấy phép đổi từ GPL sang bản riêng, nhóm khác giữ bản GPL cũ thành LibreSprite.", "David Capello began it in 2001. In 2016 the licence changed from GPL to its own terms, and others continued the old GPL version as LibreSprite."],
  junit: ["Kent Beck và Erich Gamma viết bản đầu trên một chuyến bay năm 1997. Từ đó nhiều ngôn ngữ làm theo thành họ xUnit.", "Kent Beck and Erich Gamma wrote the first version on a flight in 1997. Many languages copied it, forming the xUnit family."],
  biome: ["Tiếp nối dự án Rome của Sebastian McKenzie. Công ty Rome Tools đóng cửa năm 2023, những người đóng góp tách ra thành Biome.", "It continues Rome, started by Sebastian McKenzie. Rome Tools closed in 2023 and contributors carried on as Biome."],
  opentofu: ["Tháng 8/2023 HashiCorp đổi giấy phép Terraform từ MPL sang BSL. Cộng đồng tách ra làm OpenTofu, vào Linux Foundation tháng 9 cùng năm.", "In August 2023 HashiCorp moved Terraform from MPL to BSL. The community forked it as OpenTofu, which joined the Linux Foundation that September."],
  gunicorn: ["Benoît Chesneau viết năm 2010, lấy ý tưởng từ Unicorn của Ruby. Tên là viết tắt của Green Unicorn.", "Benoît Chesneau wrote it in 2010, inspired by Ruby's Unicorn. The name is short for Green Unicorn."],
  jaeger: ["Uber viết năm 2015, đặt theo từ tiếng Đức nghĩa là thợ săn. Vào CNCF năm 2017. Bản 2 dựng lại trên OpenTelemetry Collector.", "Built at Uber in 2015 and named after the German word for hunter. It joined the CNCF in 2017. Version 2 was rebuilt on the OpenTelemetry Collector."],
  gcc: ["Richard Stallman phát hành năm 1987 với tên GNU C Compiler. Sau thêm nhiều ngôn ngữ nên đổi nghĩa thành GNU Compiler Collection.", "Richard Stallman released it in 1987 as the GNU C Compiler. As languages were added, the name came to mean GNU Compiler Collection."],
  llvm: ["Chris Lattner bắt đầu LLVM năm 2000 ở Đại học Illinois. Apple tuyển ông năm 2005, Clang ra mã nguồn mở năm 2007.", "Chris Lattner began LLVM in 2000 at the University of Illinois. Apple hired him in 2005, and Clang was open-sourced in 2007."],
  "gemini-notebook": ["Google giới thiệu tại I/O 2023 với tên Project Tailwind, rồi đổi thành NotebookLM cùng năm. Ngày 16/07/2026 đổi tên thành Gemini Notebook và bắt đầu chạy được code.", "Google showed it at I/O 2023 as Project Tailwind and renamed it NotebookLM that year. On 16 July 2026 it became Gemini Notebook and began running code."],
  gemini: ["Google mở Bard trên web tháng 3/2023 và đổi tên thành Gemini tháng 2/2024. App native cho macOS ra tháng 4/2026, sau đó mới có bản Windows.", "Google opened Bard on the web in March 2023 and renamed it Gemini in February 2024. The native macOS app came in April 2026, followed by Windows."],
  cargo: ["Yehuda Katz và Carl Lerche, hai người từng làm Bundler của Ruby, viết Cargo năm 2014. Kho crates.io mở cuối năm đó.", "Yehuda Katz and Carl Lerche, who had built Ruby's Bundler, wrote Cargo in 2014. The crates.io registry opened late that year."],
  composer: ["Nils Adermann và Jordi Boggiano phát hành năm 2012, lấy ý tưởng từ npm và Bundler. Trước đó PHP dùng PEAR, cài chung cho cả máy.", "Nils Adermann and Jordi Boggiano released it in 2012, inspired by npm and Bundler. PHP had used PEAR before, which installed for the whole machine."],
  nuget: ["Ra mắt năm 2010 với tên NuPack rồi đổi thành NuGet vì trùng tên phần mềm khác. Từ Visual Studio 2012 có sẵn trong IDE.", "Launched in 2010 as NuPack, then renamed NuGet because the name was taken. It has shipped with the IDE since Visual Studio 2012."],
  bundler: ["Bản 1.0 ra năm 2010. Từ Ruby 2.6 (2018) được cài kèm Ruby. Cuối năm 2025 nhảy từ bản 2.7 lên 4.0 để cùng số với RubyGems.", "Version 1.0 came out in 2010, and it has shipped with Ruby since 2.6 (2018). In late 2025 it jumped from 2.7 to 4.0 to match RubyGems."],
  swiftpm: ["Ra cùng lúc Swift mở mã nguồn cuối năm 2015, có trong Xcode từ bản 11 (2019). CocoaPods ra trước, từ năm 2011, và là cách chính suốt nhiều năm.", "Released when Swift was open-sourced in late 2015 and built into Xcode since version 11 (2019). CocoaPods came earlier, in 2011, and was the main way for many years."],
  vcpkg: ["Microsoft ra mắt năm 2016 cho Windows, năm 2018 thêm Linux và macOS.", "Microsoft launched it for Windows in 2016 and added Linux and macOS in 2018."],
  vmware: ["Công ty VMware lập năm 1998, ra Workstation năm 1999, một trong những phần mềm đầu tiên chạy được máy ảo mượt trên PC thường. Broadcom mua lại cuối 2023. Tháng 11/2024 Workstation và Fusion thành miễn phí cho tất cả.", "VMware was founded in 1998 and released Workstation in 1999, among the first products to run virtual machines well on ordinary PCs. Broadcom bought the company in late 2023. In November 2024 Workstation and Fusion became free for everyone."],
  "hyper-v": ["Ra mắt năm 2008 cùng Windows Server 2008, tới Windows 8 (2012) thì có trên máy cá nhân.", "Released in 2008 with Windows Server 2008, and brought to personal computers with Windows 8 in 2012."],
  cline: ["Ra năm 2024 với tên Claude Dev. Tháng 12/2026 thông báo về chung nhà với Replit, phần mã nguồn mở vẫn dùng được.", "Released in 2024 as Claude Dev. In December 2026 it announced it was joining Replit, and the open-source tools keep working."],
  copilot: ["Ra bản thử năm 2021 dưới dạng extension gợi ý code trong VS Code, mở cho mọi người năm 2022. Tháng 6/2026 có app desktop chính thức.", "Previewed in 2021 as a VS Code extension that suggested code, and opened to everyone in 2022. The desktop app became generally available in June 2026."],
  qemu: ["Fabrice Bellard, cũng là người tạo FFmpeg, viết QEMU năm 2003. KVM do công ty Qumranet làm, vào nhân Linux đầu năm 2007.", "Fabrice Bellard, who also created FFmpeg, wrote QEMU in 2003. KVM came from the company Qumranet and joined the Linux kernel in early 2007."],
  parallels: ["Ra mắt năm 2006, ngay khi Apple chuyển Mac sang chip Intel. Bản cho Mac chip Apple ra năm 2021.", "Launched in 2006, just as Apple moved Macs to Intel chips. The version for Apple silicon arrived in 2021."],
  "copilot-cli": ["Ra bản thử tháng 9/2025, thay cho gh copilot, tiện ích cũ chỉ gợi ý và giải thích lệnh.", "Previewed in September 2025, replacing gh copilot, an older add-on that only suggested and explained commands."],
  "ms-copilot": ["Bắt đầu là Bing Chat tháng 2/2023, đổi tên thành Copilot tháng 11/2023. Cuối 2026, Microsoft gộp bản cá nhân với app Microsoft 365 Copilot thành một app.", "It began as Bing Chat in February 2023 and was renamed Copilot in November 2023. In late 2026 Microsoft merged the personal version and the Microsoft 365 Copilot app into one."],
  lean: ["Leonardo de Moura bắt đầu viết Lean năm 2013. Lean 4 được làm từ năm 2018, bản 4.0 chính thức ra tháng 9/2023. Cũng năm 2023, tổ chức phi lợi nhuận Lean FRO ra đời để phát triển Lean. AWS dùng Lean để kiểm chứng Cedar, ngôn ngữ phân quyền của họ, còn AlphaProof của Google DeepMind dùng Lean để giải toán.", "Leonardo de Moura started Lean in 2013. Work on Lean 4 began in 2018, and version 4.0 was officially released in September 2023. The non-profit Lean FRO was founded that same year to develop it. AWS uses Lean to verify Cedar, its authorisation language, and Google DeepMind's AlphaProof uses Lean to solve maths problems."],
  burpsuite: ["Dafydd Stuttard viết Burp từ đầu những năm 2000, sau đó lập công ty PortSwigger để phát triển nó.", "Dafydd Stuttard wrote Burp in the early 2000s and later founded PortSwigger to develop it."],
  zap: ["Simon Bennetts ra mắt ZAP năm 2010 và dự án nhiều năm thuộc OWASP. Năm 2023 ZAP rời OWASP, từ năm 2024 được Checkmarx hỗ trợ nên giờ ghi là ZAP by Checkmarx.", "Simon Bennetts released ZAP in 2010 and it spent years as an OWASP project. It left OWASP in 2023 and has been backed by Checkmarx since 2024, hence the name ZAP by Checkmarx."],
  sqlmap: ["Dự án bắt đầu năm 2006, do Bernardo Damele và Miroslav Stampar phát triển.", "The project began in 2006 and was developed by Bernardo Damele and Miroslav Stampar."],
  nmap: ["Gordon Lyon, biệt danh Fyodor, công bố Nmap năm 1997 trên tạp chí Phrack.", "Gordon Lyon, known as Fyodor, published Nmap in Phrack magazine in 1997."],
  wireshark: ["Gerald Combs phát hành năm 1998 với tên Ethereal, đổi thành Wireshark năm 2006 vì vướng quyền thương hiệu.", "Gerald Combs released it in 1998 as Ethereal. It became Wireshark in 2006 because of trademark rights."],
  metasploit: ["HD Moore bắt đầu dự án năm 2003. Rapid7 mua lại năm 2009 và tiếp tục duy trì bản mã nguồn mở.", "HD Moore started the project in 2003. Rapid7 bought it in 2009 and still maintains the open-source version."],
  hashcat: ["Jens Steube phát triển hashcat và mở mã nguồn cuối năm 2015.", "Jens Steube developed hashcat and made it open source at the end of 2015."],
  ghidra: ["Cơ quan An ninh Quốc gia Mỹ (NSA) viết để dùng nội bộ, công bố miễn phí tháng 3/2019 rồi mở mã nguồn.", "The US National Security Agency wrote it for internal use, released it free in March 2019 and then opened the source."],
  semgrep: ["Bắt nguồn từ một công cụ nội bộ của Facebook. Công ty r2c phát triển thành Semgrep từ năm 2020, sau đổi tên công ty theo sản phẩm.", "It grew out of an internal Facebook tool. The company r2c turned it into Semgrep in 2020 and later took the product's name."],
  codeql: ["Do công ty Semmle, tách ra từ Đại học Oxford, làm ra. GitHub mua Semmle năm 2019.", "Built by Semmle, a spin-off from the University of Oxford. GitHub bought Semmle in 2019."],
  snyk: ["Thành lập năm 2015, Guy Podjarny là một trong các nhà sáng lập.", "Founded in 2015, with Guy Podjarny among the founders."],
  trivy: ["Teppei Fukuda viết Trivy năm 2019, Aqua Security nhận về phát triển. Ngày 19/3/2026 kẻ tấn công phát hành bản 0.69.4 chứa mã độc và đổi các tag của GitHub Action, sau vài giờ thì bị gỡ.", "Teppei Fukuda wrote Trivy in 2019 and Aqua Security took over development. On 19 March 2026 attackers published a malicious version 0.69.4 and moved the GitHub Action's tags. Both were removed within hours."],
  gitleaks: ["Zach Rice viết Gitleaks năm 2018. Giờ tác giả coi nó đã đủ tính năng, chỉ phát hành bản vá bảo mật và chuyển sức sang Betterleaks.", "Zach Rice wrote Gitleaks in 2018. He now considers it feature complete, ships only security patches and has moved his effort to Betterleaks."],
  wazuh: ["Tách ra từ dự án OSSEC năm 2015. Bản 5.0 ra tháng 12/2026.", "Forked from the OSSEC project in 2015. Version 5.0 came out in December 2026."],
  fail2ban: ["Cyril Jaquier viết bản đầu năm 2004, nay do cộng đồng duy trì.", "Cyril Jaquier wrote the first version in 2004. The community maintains it now."],
  letsencrypt: ["Tổ chức phi lợi nhuận ISRG công bố năm 2014, mở cho công chúng cuối năm 2015. Trước đó chứng chỉ thường phải mua.", "The non-profit ISRG announced it in 2014 and opened it to the public at the end of 2015. Before that, certificates usually cost money."],
  openssl: ["Ra đời năm 1998 từ thư viện SSLeay. Lỗ hổng Heartbleed năm 2014 làm lộ bộ nhớ của rất nhiều server và khiến thế giới chú ý tới việc tài trợ cho mã nguồn mở.", "It began in 1998 from the SSLeay library. The Heartbleed bug of 2014 exposed the memory of a great many servers and drew attention to funding open source."],
  wireguard: ["Jason Donenfeld thiết kế. Được đưa vào nhân Linux từ bản 5.6, tháng 3/2020.", "Designed by Jason Donenfeld. It has been part of the Linux kernel since version 5.6 in March 2020."],
  tailscale: ["Công ty thành lập năm 2019 ở Toronto, các nhà sáng lập từng làm ở Google.", "Founded in Toronto in 2019 by former Google employees."],
  oauth: ["OAuth 1.0 ra năm 2007, bản 2.0 thành chuẩn RFC 6749 năm 2012, OpenID Connect ra năm 2014. OAuth 2.1 gom các khuyến nghị bảo mật vào một bản, hiện vẫn là bản nháp.", "OAuth 1.0 appeared in 2007, 2.0 became RFC 6749 in 2012 and OpenID Connect followed in 2014. OAuth 2.1, which folds in the security advice, is still a draft."],
  passkey: ["WebAuthn thành chuẩn W3C năm 2019. Năm 2022 Apple, Google và Microsoft cùng cam kết hỗ trợ, tên passkey phổ biến từ đó.", "WebAuthn became a W3C standard in 2019. In 2022 Apple, Google and Microsoft jointly committed to support it, and the name passkey caught on."],
  bitwarden: ["Kyle Spearrin ra mắt năm 2016.", "Kyle Spearrin launched it in 2016."],
  hostinger: ["Bắt đầu tháng 11/2004 ở Kaunas, Litva với tên Hosting Media. Trụ sở nay ở Vilnius. Công cụ Hostinger Horizons đã gộp vào Hostinger AI Builder.", "It started in November 2004 in Kaunas, Lithuania, as Hosting Media and is now based in Vilnius. Its Hostinger Horizons tool has been merged into Hostinger AI Builder."],
  arduino: ["Ra đời năm 2005 ở Ivrea, Ý, để sinh viên thiết kế làm được đồ điện tử. Tháng 10/2025 Qualcomm công bố thỏa thuận mua lại Arduino.", "Born in 2005 in Ivrea, Italy, so design students could build electronics. In October 2025 Qualcomm announced a deal to acquire Arduino."],
  esp32: ["Espressif ra ESP8266 năm 2014, gây sốt vì quá rẻ. ESP32 ra năm 2016.", "Espressif released the ESP8266 in 2014, a hit for its tiny price. The ESP32 followed in 2016."],
  "raspberry-pi": ["Máy đầu tiên bán tháng 2/2012, nhằm giúp trẻ em Anh học lập trình. Năm 2024 công ty niêm yết ở London.", "The first went on sale in February 2012 to help British children learn to code. The company listed in London in 2024."],
  stm32: ["STMicroelectronics ra dòng STM32 năm 2007.", "STMicroelectronics launched the STM32 family in 2007."],
  jetson: ["Board đầu tiên là Jetson TK1 năm 2014.", "The first board was the Jetson TK1 in 2014."],
  "esp-idf": ["Espressif phát triển cùng ESP32 từ năm 2016. Bản 6.1 hiện hành đổi cách cài sang ESP-IDF Installation Manager.", "Espressif has developed it alongside the ESP32 since 2016. The current 6.1 release installs through the ESP-IDF Installation Manager."],
  micropython: ["Damien George gọi vốn trên Kickstarter năm 2013 và phát hành năm 2014.", "Damien George funded it on Kickstarter in 2013 and released it in 2014."],
  platformio: ["Ivan Kravets bắt đầu dự án năm 2014.", "Ivan Kravets started the project in 2014."],
  freertos: ["Richard Barry viết năm 2003. AWS nhận quản lý dự án từ năm 2017.", "Richard Barry wrote it in 2003. AWS has looked after the project since 2017."],
  zephyr: ["Linux Foundation công bố năm 2016, từ mã nguồn do Wind River góp.", "Announced by the Linux Foundation in 2016, based on code contributed by Wind River."],
  ros: ["Bắt đầu năm 2007 từ nghiên cứu ở Stanford và phòng lab Willow Garage. ROS 2 viết lại từ đầu, bản đầu tiên ra cuối năm 2017.", "It began in 2007 with research at Stanford and the Willow Garage lab. ROS 2 is a rewrite, first released at the end of 2017."],
  gazebo: ["Bắt đầu năm 2002 ở Đại học Nam California. Bản cũ, nay gọi là Gazebo Classic, dừng hỗ trợ tháng 1/2025. Bản viết lại từng mang tên Ignition.", "It began in 2002 at the University of Southern California. The old version, now called Gazebo Classic, reached end of life in January 2025. The rewrite was once named Ignition."],
  "home-assistant": ["Paulus Schoutsen bắt đầu năm 2013. Từ năm 2024 dự án thuộc quỹ phi lợi nhuận Open Home Foundation.", "Paulus Schoutsen started it in 2013. Since 2024 it has belonged to the non-profit Open Home Foundation."],
  esphome: ["Otto Winter bắt đầu năm 2018. Nay thuộc Open Home Foundation, cùng nhà với Home Assistant.", "Otto Winter started it in 2018. It now belongs to the Open Home Foundation, like Home Assistant."],
  "node-red": ["Nick O'Leary và Dave Conway-Jones làm ra ở IBM năm 2013. Nay là dự án của OpenJS Foundation.", "Nick O'Leary and Dave Conway-Jones created it at IBM in 2013. It is now an OpenJS Foundation project."],
  kicad: ["Jean-Pierre Charras phát hành lần đầu năm 1992. CERN từng góp nhiều công sức và kinh phí.", "Jean-Pierre Charras first released it in 1992. CERN later contributed much work and funding."],
  sse: ["Trình duyệt Opera thử nghiệm đầu tiên năm 2006, sau đó thành một phần của chuẩn HTML. Từ khi chat AI phổ biến, cách này được dùng nhiều trở lại.", "Opera was the first browser to try it, in 2006, and it later became part of the HTML standard. AI chats have made it popular again."],
  webhook: ["Jeff Lindsay đặt ra tên webhook năm 2007, mượn từ chữ hook trong lập trình.", "Jeff Lindsay coined the name in 2007, borrowing the programming term hook."],
  jwt: ["Thành chuẩn RFC 7519 tháng 5/2015, do người của Microsoft, Ping Identity và NRI viết. Năm 2020 có thêm RFC 8725 chỉ cách dùng cho an toàn.", "It became RFC 7519 in May 2015, written by people from Microsoft, Ping Identity and NRI. RFC 8725 followed in 2020 with advice on using it safely."],
  webgpu: ["Nhóm GPU for the Web của W3C bắt đầu năm 2017, có Apple, Google, Mozilla và Microsoft. Chrome bật sẵn đầu tiên vào năm 2023, tới năm 2025 thì có thêm Safari và Firefox.", "The W3C's GPU for the Web group began in 2017 with Apple, Google, Mozilla and Microsoft. Chrome turned it on first, in 2023; Safari and Firefox followed in 2025."],
  "antigravity-app": ["Ra mắt ngày 19/5/2026 cùng dịp Google I/O với tên Antigravity 2.0, là app desktop riêng, tách khỏi Antigravity IDE. Nay trang chủ, trang tải và docs của Google đều gọi là Antigravity App, nên gặp tên nào cũng là một app.", "Launched on 19 May 2026, around Google I/O, as Antigravity 2.0: a desktop app of its own, separate from Antigravity IDE. Google's home page, download page and docs now call it Antigravity App, so both names mean the same app."],
  nod: ["n8n Labs, nhóm thử nghiệm của n8n, công bố ngày 10/11/2026. Mã nguồn mở theo Apache 2.0, thoáng hơn giấy phép của chính n8n.", "Announced on 10 November 2026 by n8n Labs, the experimental team at n8n. It is open source under Apache 2.0, a freer licence than the one n8n itself uses."],
  "gemini-agent": ["Google ra công cụ thử nghiệm Gemini Agent tháng 11/2025 cho gói Ultra ở Mỹ, rồi Gemini Spark tháng 5/2026, sau đổi tên thành Tasks in Gemini. Ngày 14/12/2026 ra bản Gemini Agent mới, miễn phí.", "Google released an experimental Gemini Agent in November 2025 for Ultra subscribers in the US, then Gemini Spark in May 2026, later renamed Tasks in Gemini. The new, free Gemini Agent arrived on 14 December 2026."],
  openmausbot: ["Milind Soni mở kho mã ngày 11/8/2026, đúng ngày Grok Bot ra bản beta. Tên đầu là OpenGrokBot, sau đổi thành OpenMausBot. Đến 1/2027 có gần 34.000 sao trên GitHub.", "Milind Soni opened the repository on 11 August 2026, the day Grok Bot entered beta. It was first called OpenGrokBot. By January 2027 it had nearly 34,000 GitHub stars."],
  almalinux: ["Ra bản đầu năm 2021, do CloudLinux khởi xướng sau khi Red Hat ngừng CentOS Linux, rồi giao cho AlmaLinux OS Foundation.", "First released in 2021, started by CloudLinux after Red Hat ended CentOS Linux, then handed to the AlmaLinux OS Foundation."],
  rocky: ["Công bố tháng 12/2020, bản ổn định đầu tiên 8.4 ra ngày 21/6/2021.", "Announced in December 2020; the first stable release, 8.4, came out on 21 June 2021."],
  cloudlinux: ["Ra mắt năm 2010. Đây cũng là công ty khởi xướng AlmaLinux năm 2021.", "Launched in 2010. The same company started AlmaLinux in 2021."],
  opensuse: ["Dự án openSUSE mở năm 2005 từ dòng SUSE Linux của Đức, vốn có từ những năm 1990.", "The openSUSE project opened in 2005 from the German SUSE Linux line, which dates to the 1990s."],
  turbopack: ["Vercel công bố ngày 25/10/2022 cùng Next.js 13, do Tobias Koppers, người tạo ra webpack, dẫn dắt. Ổn định cho dev từ Next.js 15, rồi thành mặc định cho cả dev lẫn build từ Next.js 16.", "Vercel announced it on 25 October 2022 with Next.js 13, led by Tobias Koppers, who created webpack. It became stable for dev in Next.js 15 and the default for dev and build in Next.js 16."],
  rspack: ["Ra mắt tháng 3/2023. Bản 1.0 phát hành ngày 28/8/2024, bản 2.0 ngày 22/4/2026.", "Released in March 2023. Version 1.0 came out on 28 August 2024 and 2.0 on 22 April 2026."],
  esbuild: ["Evan Wallace, người đồng sáng lập Figma, làm ra năm 2020 để cho thấy công cụ build web có thể nhanh hơn nhiều.", "Evan Wallace, a co-founder of Figma, made it in 2020 to show that web build tools could be far faster."],
  powerbi: ["Microsoft phát hành rộng rãi ngày 24/7/2015. Nay là một phần của Microsoft Fabric.", "Microsoft released it to the public on 24 July 2015. It is now part of Microsoft Fabric."],
  tableau: ["Lập năm 2003 từ một dự án nghiên cứu ở Đại học Stanford. Salesforce mua lại, hoàn tất ngày 1/8/2019.", "Founded in 2003 out of a research project at Stanford University. Salesforce completed its acquisition on 1 August 2019."],
  superset: ["Maxime Beauchemin, người cũng tạo ra Apache Airflow, khởi đầu tại Airbnb. Vào Apache Incubator năm 2017, thành dự án cấp cao của Apache ngày 21/1/2021.", "Started at Airbnb by Maxime Beauchemin, who also created Apache Airflow. It entered the Apache Incubator in 2017 and became a top-level Apache project on 21 January 2021."],
  excel: ["Ra mắt năm 1985 trên máy Mac, năm 1987 mới có bản cho Windows.", "It came out in 1985 on the Mac, and reached Windows in 1987."],
  obsidian: ["Shida Li và Erica Xu phát hành bản beta đầu tiên ngày 30/3/2020, bản 1.0 ra tháng 10/2022.", "Shida Li and Erica Xu released the first beta on 30 March 2020, and version 1.0 in October 2022."],
  notion: ["Công ty lập năm 2013, Ivan Zhao là một trong những người sáng lập. Bản 1.0 ra tháng 8/2016.", "The company was founded in 2013, with Ivan Zhao among the founders. Version 1.0 came out in August 2016."],
  onenote: ["Ra mắt cùng bộ Office 2003. Từ năm 2014 miễn phí trên mọi nền tảng.", "It launched with Office 2003 and has been free on every platform since 2014."],
  confluence: ["Atlassian phát hành bản 1.0 ngày 25/3/2004.", "Atlassian released version 1.0 on 25 March 2004."],
  jira: ["Atlassian ra mắt năm 2002. Tên lấy từ Gojira, tên tiếng Nhật của Godzilla, chơi chữ với công cụ theo dõi lỗi Bugzilla.", "Atlassian launched it in 2002. The name comes from Gojira, Japanese for Godzilla, a play on the bug tracker Bugzilla."],
  linear: ["Karri Saarinen, Jori Lallo và Tuomas Artman lập năm 2019.", "Founded in 2019 by Karri Saarinen, Jori Lallo and Tuomas Artman."],
  trello: ["Fog Creek Software ra mắt ngày 13/9/2011. Atlassian công bố mua lại tháng 1/2017.", "Fog Creek Software released it on 13 September 2011. Atlassian announced the acquisition in January 2017."],
  word: ["Bản đầu ra ngày 25/10/1983 với tên Multi-Tool Word, chạy trên Xenix rồi DOS. Năm 1985 có bản cho Mac.", "The first version came out on 25 October 1983 as Multi-Tool Word, for Xenix and then DOS. A Mac version followed in 1985."],
  "google-docs": ["Bắt đầu từ Writely, trình soạn văn bản trên web ra năm 2005. Google mua công ty làm ra nó tháng 3/2006.", "It began as Writely, a web word processor launched in 2005. Google bought its maker in March 2006."],
  powerpoint: ["Robert Gaskins, Dennis Austin và Tom Rudkin làm ở công ty Forethought, ra ngày 20/4/1987 cho máy Mac. Ba tháng sau Microsoft mua lại.", "Robert Gaskins, Dennis Austin and Tom Rudkin built it at Forethought and released it for the Mac on 20 April 1987. Microsoft bought it three months later."],
  slidev: ["Anthony Fu viết và phát hành mã nguồn mở năm 2021.", "Written by Anthony Fu and released as open source in 2021."],
  vitepress: ["Evan You, tác giả Vue và Vite, làm ra để kế tiếp VuePress.", "Made by Evan You, the author of Vue and Vite, as the successor to VuePress."],
  sphinx: ["Georg Brandl viết cho tài liệu của Python, phát hành ngày 21/3/2008.", "Georg Brandl wrote it for the Python documentation and released it on 21 March 2008."],
  mermaid: ["Knut Sveidqvist tạo ra.", "Created by Knut Sveidqvist."],
  access: ["Bản 1.0 ra ngày 16/11/1992. Định dạng .accdb có từ Access 2007.", "Version 1.0 was released on 16 November 1992. The .accdb format arrived with Access 2007."],
  defender: ["Bắt đầu là Microsoft AntiSpyware năm 2005, rồi Windows Defender năm 2006. Từ Windows 8 mới thành phần mềm chống virus đầy đủ, tên hiện nay có từ bản Windows 10 2004.", "It began as Microsoft AntiSpyware in 2005 and became Windows Defender in 2006. Windows 8 made it a full antivirus, and the current name came with Windows 10 version 2004."],
  "power-automate": ["Ra mắt ngày 1/11/2016 với tên Microsoft Flow, đổi tên tháng 11/2019.", "It launched on 1 November 2016 as Microsoft Flow and was renamed in November 2019."],
  "google-chrome": ["Google ra bản thử ngày 2/9/2008, bản chính thức ngày 11/12/2008. Từ năm 2025, Chrome ngừng chạy tiện ích đời cũ Manifest V2.", "Google released a beta on 2 September 2008 and the stable version on 11 December 2008. In 2025 Chrome stopped running older Manifest V2 extensions."],
  edge: ["Bản đầu ra cùng Windows 10 năm 2015 với nhân EdgeHTML. Ngày 15/1/2020 Microsoft phát hành bản làm lại trên Chromium.", "The first version shipped with Windows 10 in 2015 on the EdgeHTML engine. Microsoft released the Chromium rebuild on 15 January 2020."],
  brave: ["Brendan Eich, người tạo ra JavaScript, và Brian Bondy lập công ty năm 2015. Trình duyệt ra mắt tháng 1/2016.", "Brendan Eich, creator of JavaScript, and Brian Bondy founded the company in 2015. The browser appeared in January 2016."],
  opera: ["Ra đời năm 1995 ở Na Uy, từng có nhân riêng tên Presto. Chuyển sang Chromium năm 2013, Opera GX ra năm 2019.", "Born in Norway in 1995, it once had its own engine, Presto. It moved to Chromium in 2013, and Opera GX followed in 2019."],
  "coc-coc": ["Ra mắt ngày 14/5/2013 với tên Cờ Rôm+, đổi tên thành Cốc Cốc ngày 2/4/2014.", "Launched on 14 May 2013 as Cờ Rôm+ and renamed Cốc Cốc on 2 April 2014."],
  comet: ["Perplexity ra bản Windows và macOS ngày 9/7/2025, Android tháng 11/2025 và iOS tháng 3/2026.", "Perplexity launched it for Windows and macOS on 9 July 2025, Android in November 2025 and iOS in March 2026."],
  "safari-browser": ["Apple giới thiệu ngày 7/1/2003. Từng có bản Windows từ năm 2007, bỏ năm 2012.", "Apple introduced it on 7 January 2003. A Windows version existed from 2007 and was dropped in 2012."],
  "firefox-browser": ["Bản 1.0 ra ngày 9/11/2004, kế thừa từ Netscape qua dự án Mozilla.", "Version 1.0 came out on 9 November 2004, descended from Netscape through the Mozilla project."],
  "tor-browser": ["Mạng Tor có bản thử đầu tiên ngày 20/9/2002, nay do tổ chức phi lợi nhuận The Tor Project phát triển.", "The Tor network's first alpha dates from 20 September 2002. The non-profit Tor Project develops it today."],
  "centos-stream": ["Công bố ngày 24/9/2019 cùng lúc với CentOS Linux 8. Tháng 12/2020, CentOS Project thông báo dồn sức cho Stream và dừng CentOS Linux.", "Announced on 24 September 2019 alongside CentOS Linux 8. In December 2020 the CentOS Project said it would focus on Stream and end CentOS Linux."],
  harmonyos: ["Huawei ra mắt ngày 9/8/2019, đầu tiên trên TV. Bản bỏ hết code Android ra mắt ngày 22/10/2024, nay gọi là HarmonyOS 5.", "Huawei launched it on 9 August 2019, first on TVs. The version without Android code arrived on 22 October 2024 and is now called HarmonyOS 5."],
  "mistral-vibe": ["Mistral ra mắt ngày 9/12/2025 cùng model Devstral 2, lúc đầu chỉ có bản terminal.", "Mistral released it on 9 December 2025 together with the Devstral 2 model, at first only for the terminal."],
  openhands: ["Bắt đầu tháng 3/2024 với tên OpenDevin, lấy cảm hứng từ Devin của Cognition, đổi tên thành OpenHands ngay trong năm đó. Agent Canvas ra mắt tháng 6/2026.", "Started in March 2024 as OpenDevin, inspired by Devin from Cognition, and renamed OpenHands later that year. Agent Canvas arrived in June 2026."],
  "kilo-code": ["Ra năm 2025, bắt đầu từ mã nguồn của Roo Code, mà Roo Code lại bắt đầu từ Cline. Năm 2026 extension được dựng lại trên nền OpenCode.", "Released in 2025 from the source code of Roo Code, which itself started from Cline. In 2026 the extension was rebuilt on OpenCode."],
  "remote-desktop": ["Có từ năm 1998 trong Windows NT 4.0 Terminal Server Edition, tới Windows XP Professional (2001) thì lên máy cá nhân. Tên lệnh mstsc là viết tắt của Microsoft Terminal Services Client.", "It began in 1998 with Windows NT 4.0 Terminal Server Edition and reached personal computers with Windows XP Professional in 2001. The command name mstsc stands for Microsoft Terminal Services Client."],
  ruff: ["Charlie Marsh bắt đầu năm 2022, rồi lập công ty Astral. Astral cũng làm uv. Tháng 3/2026, Astral công bố về đội Codex của OpenAI và vẫn tiếp tục làm Ruff, uv.", "Started by Charlie Marsh in 2022, who went on to found Astral. Astral also makes uv. In March 2026 it announced it was joining OpenAI's Codex team, and said work on Ruff and uv would continue."],
  scoop: ["Luke Sampson bắt đầu năm 2013, nay do cộng đồng ScoopInstaller tiếp tục.", "Started by Luke Sampson in 2013 and now continued by the ScoopInstaller community."],
  texstudio: ["Tách ra từ Texmaker với tên TeXMakerX, bản đầu ra năm 2009. Đổi tên thành TeXstudio năm 2011 để khỏi nhầm với Texmaker.", "Split from Texmaker under the name TeXMakerX, first released in 2009. Renamed TeXstudio in 2011 to avoid confusion with Texmaker."],
  texmaker: ["Có từ năm 2003. Năm 2009, một nhánh tách ra từ Texmaker, sau này đổi tên thành TeXstudio.", "Around since 2003. In 2009 a version split from it, later renamed TeXstudio."],
  texworks: ["Jonathan Kew khởi xướng, lấy TeXShop trên máy Mac làm mẫu để người dùng Windows và Linux cũng có một editor đơn giản như vậy.", "Started by Jonathan Kew and modelled on TeXShop for the Mac, to give Windows and Linux users an equally simple editor."],
  overleaf: ["John Hammersley và John Lees-Miller làm ra từ năm 2011. Năm 2014 về với Digital Science, năm 2017 gộp với ShareLaTeX.", "Created by John Hammersley and John Lees-Miller in 2011. It joined Digital Science in 2014 and merged with ShareLaTeX in 2017."],
  "typst-app": ["Ra bản beta công khai tháng 3/2023, cùng lúc trình dịch Typst mở mã nguồn.", "The public beta arrived in March 2023, when the Typst compiler became open source."],
  solidity: ["Gavin Wood đề xuất năm 2014, sau đó Christian Reitwiessner và nhóm Ethereum phát triển, kịp dùng khi mạng Ethereum chạy năm 2015. Cú pháp mượn từ JavaScript và C++. Vụ tấn công The DAO năm 2016 khiến reentrancy thành bài học đầu tiên của mọi người viết smart contract.",
    "Gavin Wood proposed it in 2014, and Christian Reitwiessner and the Ethereum team developed it in time for Ethereum's launch in 2015. Its syntax borrows from JavaScript and C++. The DAO attack of 2016 made reentrancy the first lesson for smart contract developers."],
  numpy: ["Travis Oliphant gộp hai thư viện cũ là Numeric và Numarray thành NumPy năm 2006, chấm dứt cảnh cộng đồng Python khoa học dùng hai loại mảng khác nhau. Bản 2.0 ra năm 2024 là lần thay đổi lớn đầu tiên về API sau 18 năm.", "Travis Oliphant merged the older Numeric and Numarray libraries into NumPy in 2006, ending a split between two array types in scientific Python. Version 2.0 in 2024 was the first major API change in 18 years."],
  matplotlib: ["John D. Hunter viết năm 2003 khi phân tích tín hiệu não (EEG), vì muốn vẽ được như MATLAB mà lập trình bằng Python. Bộ lệnh pyplot giống MATLAB là do vậy. Ông mất năm 2012, cộng đồng tiếp tục phát triển.", "John D. Hunter wrote it in 2003 while analysing brain signals (EEG), wanting MATLAB-like plots with Python as the language. That is why pyplot resembles MATLAB. He died in 2012 and the community has carried it on."],
  seaborn: ["Michael Waskom bắt đầu viết năm 2012 và ra bản 0.1 tháng 10/2013, để vẽ biểu đồ thống kê bằng Matplotlib đỡ tốn công. Tên lấy từ Sam Seaborn, nhân vật trong phim The West Wing, nên mọi người viết tắt là sns.", "Michael Waskom started it in 2012 and released version 0.1 in October 2013, to make statistical charts with Matplotlib less work. The name comes from Sam Seaborn, a character in The West Wing, hence the short name sns."],
  scipy: ["Travis Oliphant, Eric Jones và Pearu Peterson gộp các module khoa học rời rạc của Python lại thành SciPy năm 2001. Mãi tới năm 2017 mới có bản 1.0. Về sau Oliphant còn tạo ra NumPy.", "Travis Oliphant, Eric Jones and Pearu Peterson merged Python's scattered scientific modules into SciPy in 2001. Version 1.0 only came in 2017. Oliphant later created NumPy too."],
  pandas: ["Wes McKinney bắt đầu viết năm 2008 khi làm ở quỹ đầu tư AQR, mở mã nguồn năm 2009. Tên lấy từ \"panel data\", thuật ngữ kinh tế lượng.", "Wes McKinney began it in 2008 at the investment firm AQR and open-sourced it in 2009. The name comes from \"panel data\", a term in econometrics."],
  pytorch: ["Kế thừa Torch, thư viện viết bằng Lua. Nhóm AI của Facebook công bố bản Python đầu năm 2017 và nhanh chóng được giới nghiên cứu ưa chuộng vì viết như Python thường. Từ năm 2022 dự án thuộc PyTorch Foundation, trực thuộc Linux Foundation.", "The successor to Torch, a Lua library. Facebook's AI group released the Python version in early 2017, and researchers adopted it quickly because it reads like ordinary Python. Since 2022 it has belonged to the PyTorch Foundation, part of the Linux Foundation."],
  tensorflow: ["Google Brain phát triển để thay hệ thống nội bộ DistBelief, mở mã nguồn tháng 11 năm 2015. Bản 1 bắt dựng graph trước rồi mới chạy; bản 2.0 năm 2019 chuyển sang chạy từng lệnh ngay và lấy Keras làm API chính.", "Built by Google Brain to replace its internal DistBelief system and open-sourced in November 2015. Version 1 required building a graph before running it; version 2.0 in 2019 switched to immediate execution with Keras as the main API."],
  keras: ["François Chollet phát hành năm 2015, ban đầu chạy trên Theano. Sau đó Keras được đưa vào TensorFlow. Keras 3 cuối năm 2023 quay lại hướng nhiều backend: TensorFlow, JAX, PyTorch.", "Released by François Chollet in 2015, first running on Theano. It later became part of TensorFlow. Keras 3 in late 2023 returned to supporting several backends: TensorFlow, JAX and PyTorch."],
  jax: ["Nhóm nghiên cứu ở Google phát hành năm 2018, nối tiếp Autograd, thư viện tính đạo hàm cho code NumPy. Google DeepMind dùng JAX cho nhiều nghiên cứu lớn.", "Released in 2018 by researchers at Google as a follow-up to Autograd, a library that differentiated NumPy code. Google DeepMind uses JAX for much of its research."],
  huggingface: ["Thành lập năm 2016 để làm chatbot cho thiếu niên, tên lấy từ emoji ôm. Năm 2018 nhóm phát hành bản PyTorch của BERT, thứ sau này thành thư viện Transformers, rồi chuyển hẳn sang làm nền tảng chia sẻ model.", "Founded in 2016 to build a chatbot for teenagers and named after the hugging emoji. In 2018 the team released a PyTorch version of BERT that grew into the Transformers library, and the company turned to hosting models."],
  sklearn: ["Khởi đầu là dự án Google Summer of Code của David Cournapeau năm 2007. Viện INRIA của Pháp tiếp quản và ra bản công khai đầu tiên năm 2010.", "It began as David Cournapeau's Google Summer of Code project in 2007. France's INRIA took it over and made the first public release in 2010."],
  opencv: ["Gary Bradski khởi xướng tại Intel năm 1999, công bố năm 2000. Dự án do cộng đồng và tổ chức phi lợi nhuận OpenCV.org duy trì.", "Started by Gary Bradski at Intel in 1999 and made public in 2000. It is maintained by the community and the non-profit OpenCV.org."],
  cuda: ["NVIDIA giới thiệu tháng 11 năm 2006 và phát hành bộ công cụ năm 2007, cho phép dùng GPU để tính toán thay vì chỉ vẽ hình. Năm 2012, AlexNet huấn luyện trên hai GPU GeForce thắng cuộc thi ImageNet và mở đầu làn sóng deep learning.", "NVIDIA introduced it in November 2006 and released the toolkit in 2007, opening GPUs to general computing rather than graphics alone. In 2012 AlexNet, trained on two GeForce GPUs, won the ImageNet contest and started the deep learning wave."],
  cudnn: ["NVIDIA phát hành năm 2014 để các framework thời đó như Caffe không phải tự viết kernel cho từng đời GPU.", "NVIDIA released it in 2014 so that frameworks of the time, such as Caffe, needn't write kernels for each GPU generation."],
  "alibaba-cloud": ["Alibaba lập ra tháng 9/2009, một phần để tự gánh lượng truy cập rất lớn của các trang mua sắm của mình. Từ giữa thập niên 2010 họ mở region ở nước ngoài. Nay đây là cloud lớn nhất Trung Quốc, và cũng là nơi phát triển họ model Qwen.", "Alibaba founded it in September 2009, partly to carry the huge traffic of its own shopping sites. It began opening regions abroad in the mid-2010s. It is now the largest cloud in China, and also develops the Qwen models."],
  "oracle-cloud": ["Ra mắt tháng 10/2016 với tên Oracle Bare Metal Cloud Services, đổi thành Oracle Cloud Infrastructure năm 2018. Oracle vào cuộc muộn hơn AWS mười năm nên cạnh tranh bằng giá, database và máy vật lý. Gần đây họ tăng nhanh nhờ cho thuê GPU để train AI.", "Launched in October 2016 as Oracle Bare Metal Cloud Services and renamed Oracle Cloud Infrastructure in 2018. Arriving ten years after AWS, Oracle competed on price, databases and physical machines. It has grown quickly of late by renting out GPUs for AI training."],
  "ibm-cloud": ["Bắt đầu từ việc IBM mua SoftLayer năm 2013, cùng nền tảng Bluemix cho lập trình viên. Năm 2017 tất cả gộp lại dưới tên IBM Cloud. IBM mua Red Hat năm 2019 với giá khoảng 34 tỷ đô la, rồi chuyển hướng sang hybrid cloud dựa trên OpenShift.", "It grew from IBM's purchase of SoftLayer in 2013, alongside the Bluemix platform for developers. In 2017 everything was brought together as IBM Cloud. IBM bought Red Hat in 2019 for about 34 billion dollars and turned towards hybrid cloud built on OpenShift."],
  rocm: ["AMD phát hành năm 2016 để có nền tảng tính toán mở đối lại CUDA. Tên ban đầu là viết tắt của Radeon Open Compute, sau này AMD chỉ dùng ROCm như một cái tên riêng. Từ khi nhu cầu GPU cho AI tăng mạnh, PyTorch có bản build chính thức cho ROCm.", "AMD released it in 2016 as an open computing platform to answer CUDA. The name first stood for Radeon Open Compute; AMD now uses ROCm simply as a name. As demand for AI GPUs grew, PyTorch gained official ROCm builds."],
  openvino: ["Intel phát hành tháng 5/2018, ban đầu nhắm vào xử lý ảnh và camera. Tên ghép từ Open Visual Inference and Neural network Optimization. Về sau nó mở rộng sang LLM và NPU trên laptop đời mới.", "Intel released it in May 2018, first for computer vision and cameras. The name comes from Open Visual Inference and Neural network Optimization. It later expanded to LLMs and the NPUs in newer laptops."],
  tensorrt: ["NVIDIA công bố năm 2016, ban đầu mang tên GPU Inference Engine. Phần cho LLM tách thành dự án riêng TensorRT-LLM năm 2023.", "NVIDIA announced it in 2016, first as the GPU Inference Engine. The LLM part became a separate project, TensorRT-LLM, in 2023."],
  llamaindex: ["Jerry Liu bắt đầu dự án cuối năm 2022 với tên GPT Index, để LLM trả lời được từ dữ liệu riêng, rồi đổi tên thành LlamaIndex. Công ty thành lập năm 2023. Nay hãng tập trung vào LlamaParse, dịch vụ đọc và trích dữ liệu từ tài liệu, còn framework vẫn mở cho mọi người dùng.", "Jerry Liu started the project in late 2022 as GPT Index, so LLMs could answer from private data, and later renamed it LlamaIndex. A company followed in 2023. It now focuses on LlamaParse, a service for reading and extracting data from documents, while the framework stays open for anyone to use."],
  miniconda: ["Anaconda đầy đủ rất nặng, nên công ty làm thêm bản chỉ có conda và Python để người dùng tự chọn gói. Về sau cộng đồng conda-forge làm Miniforge theo cách tương tự, dùng kho gói của họ.", "Full Anaconda is very large, so the company also made a version with only conda and Python, leaving the packages to you. The conda-forge community later made Miniforge in the same way, using its own repository."],
  conda: ["Công ty Continuum Analytics, nay là Anaconda, viết năm 2012 vì pip khi đó khó cài các gói khoa học có code C và Fortran. Sau này conda được tách thành dự án riêng, mã nguồn mở. Từ bản 23.10 năm 2023, nó dùng solver libmamba nên tìm phiên bản nhanh hơn nhiều.", "Continuum Analytics, now Anaconda, wrote it in 2012 because pip then struggled with scientific packages containing C and Fortran. conda later became a separate open source project. Since version 23.10 in 2023 it uses the libmamba solver, which resolves versions much faster."],
  rest: ["Roy Fielding, một trong những người viết chuẩn HTTP, đặt ra tên REST trong luận án tiến sĩ năm 2000. Trước đó các hệ thống doanh nghiệp hay dùng SOAP với XML khá nặng. REST gọn hơn nên dần thành cách làm API phổ biến nhất trên web.", "Roy Fielding, one of the authors of the HTTP standard, named REST in his doctoral dissertation in 2000. Business systems then often used SOAP with heavy XML. REST was lighter and became the most common way to build web APIs."],
  openapi: ["Bắt đầu với tên Swagger, do Tony Tam làm tại Wordnik. Cuối năm 2015 SmartBear trao bản đặc tả cho OpenAPI Initiative thuộc Linux Foundation, và nó đổi tên thành OpenAPI.", "It began as Swagger, made by Tony Tam at Wordnik. In late 2015 SmartBear gave the specification to the OpenAPI Initiative under the Linux Foundation, and it was renamed OpenAPI."],
  grpc: ["Google dùng hệ thống nội bộ tên Stubby nhiều năm để các service gọi nhau. Năm 2015 hãng mở mã nguồn bản làm lại trên HTTP/2, gọi là gRPC, và ra bản 1.0 tháng 8/2016. Nay dự án thuộc CNCF, cùng nhà với Kubernetes.", "For years Google used an internal system named Stubby for services to call each other. In 2015 it open-sourced a rebuilt version on HTTP/2 named gRPC, reaching 1.0 in August 2016. The project now belongs to the CNCF, like Kubernetes."],
  websocket: ["Trước đây muốn có tin mới, trang web phải hỏi server liên tục. Ý tưởng WebSocket ra đời năm 2008, Chrome 4 hỗ trợ đầu tiên cuối năm 2009, và IETF công bố thành chuẩn RFC 6455 tháng 12/2011.", "Web pages used to ask the server again and again for news. The WebSocket idea appeared in 2008, Chrome 4 was first to support it in late 2009, and the IETF published it as RFC 6455 in December 2011."],
  venv: ["Trước đó mọi người dùng virtualenv, một công cụ ngoài do Ian Bicking viết. PEP 405, đề xuất năm 2011, đưa ý tưởng này vào Python 3.3 thành module venv. Từ Python 3.4, môi trường mới có sẵn luôn pip.", "People used to rely on virtualenv, a separate tool by Ian Bicking. PEP 405, proposed in 2011, brought the idea into Python 3.3 as the venv module. Since Python 3.4, new environments include pip."],
  anaconda: ["Travis Oliphant và Peter Wang lập công ty Continuum Analytics năm 2012 để việc cài các gói khoa học đỡ khổ, rồi đổi tên công ty thành Anaconda năm 2017.", "Travis Oliphant and Peter Wang founded Continuum Analytics in 2012 to make scientific packages less painful to install, and renamed the company Anaconda in 2017."]
};

// Bảng thêm trong trang đọc kỹ: mã ga: [[tên bảng Việt, tên bảng Anh, [[mục, Việt, Anh]…]]…].
// Ba ga nhân trình duyệt dùng chung bảng này.
const ENGINES = ["Browser engine: phần dựng trang", "Browser engines: the part that draws the page", [
  ["Browser engine", "Đọc HTML, CSS rồi vẽ thành trang. Mỗi engine đi kèm một engine JavaScript riêng. Cùng một trang có thể hiện hơi khác nhau giữa các engine, nên phải thử trên cả ba.", "Reads HTML and CSS and draws the page. Each comes with its own JavaScript engine. The same page can look slightly different from one engine to another, so test on all three."],
  ["Blink", "Google tách từ WebKit năm 2013. Chạy trong Chrome, Edge, Opera, Brave và các app Electron, đi cùng V8.", "Forked from WebKit by Google in 2013. Runs in Chrome, Edge, Opera, Brave and Electron apps, alongside V8."],
  ["WebKit", "Của Apple, tách từ KHTML của dự án KDE. Chạy trong Safari, đi cùng JavaScriptCore.", "Apple's engine, forked from KHTML of the KDE project. Runs in Safari, alongside JavaScriptCore."],
  ["Gecko", "Của Mozilla, không chung gốc với hai engine kia. Chạy trong Firefox, đi cùng SpiderMonkey.", "Mozilla's engine, with no shared origin with the other two. Runs in Firefox, alongside SpiderMonkey."],
  ["Trên iPhone, iPad", "Chrome, Firefox, Edge cũng chạy WebKit, nên lỗi ở Safari thường có ở cả các trình duyệt đó. Apple đã cho phép engine khác ở EU (từ iOS 17.4) và Nhật (từ iOS 26.2), nhưng tới cuối năm 2026 chưa thấy trình duyệt lớn nào phát hành.", "Chrome, Firefox and Edge run WebKit too, so a Safari bug usually shows up in them as well. Apple allows other engines in the EU (since iOS 17.4) and Japan (since iOS 26.2), but as of late 2026 no major browser appears to have shipped one."],
  ["Engine đã ngừng", "Trident chạy trong Internet Explorer. EdgeHTML là bản tách từ Trident cho Edge đời đầu, tới năm 2020 Edge chuyển sang Chromium. Presto là của Opera, tới năm 2013 Opera cũng chuyển sang Chromium.", "Trident ran in Internet Explorer. EdgeHTML was forked from Trident for the first Edge, until Edge moved to Chromium in 2020. Presto was Opera's own, until Opera moved to Chromium in 2013."]
]];
const BROWSERS = (rows) => ["Trình duyệt dùng nhân này", "Browsers on this engine", rows];
// Assembly và WebAssembly dùng chung bảng này.
const APIS = ["Các kiểu API", "Kinds of API", [
  ["REST", "Mỗi thứ một địa chỉ, dùng phương thức HTTP, thường trả JSON. Phổ biến nhất.", "One address per thing, HTTP methods, usually JSON. The most common."],
  ["GraphQL", "Client viết câu truy vấn, nhận đúng field đã hỏi.", "Clients write a query and get exactly the fields they asked for."],
  ["gRPC", "Gọi hàm từ xa, dữ liệu nhị phân. Hay dùng giữa các service.", "Remote function calls with binary data. Common between services."],
  ["WebSocket", "Kết nối giữ mở, hai bên cùng gửi.", "An open connection where both sides send."],
  ["Server-Sent Events", "Server gửi một chiều qua HTTP thường. Chữ hiện dần khi chat với AI hay dùng cách này.", "One-way updates from the server over plain HTTP. AI chats often stream text this way."],
  ["Webhook", "Chiều ngược lại: có sự kiện thì dịch vụ gọi vào địa chỉ của bạn, ví dụ báo đã thanh toán.", "The other way round: when something happens, a service calls your address, for example to report a payment."],
  ["tRPC", "Client và server cùng viết TypeScript, dùng chung kiểu, không cần schema riêng.", "Client and server both in TypeScript, sharing types with no separate schema."],
  ["SOAP", "Đời trước, dùng XML và chuẩn chặt chẽ. Vẫn còn trong ngân hàng, bảo hiểm, cơ quan nhà nước.", "The older generation, with XML and strict standards. Still found in banks, insurers and government."]
]];
const AGENT_RULES = ["Thế nào thì tính là agent cá nhân", "What counts as a personal agent", [
  ["Chatbot", "Hỏi gì trả lời nấy, xong là dừng. Ví dụ app chat ChatGPT, Gemini.", "Answers what you ask, then stops. Examples: the ChatGPT and Gemini chat apps."],
  ["Agent viết code", "Cũng làm nhiều bước, nhưng chuyên sửa code trong dự án và thường đợi bạn giao việc. Nằm ở tuyến AI viết code: Claude Code, Codex, Antigravity, Grok Build.", "Also works in many steps, but on the code in a project, and usually waits for you to hand it work. Found on the AI coding line: Claude Code, Codex, Antigravity, Grok Build."],
  ["Công cụ tự động hóa", "Chạy đúng các bước bạn vẽ sẵn. Ví dụ n8n, Zapier.", "Runs exactly the steps you drew. Examples: n8n, Zapier."],
  ["Agent cá nhân", "Nhận cả việc đời thường, tự tìm cách làm trong email, lịch, app của bạn, và chạy tiếp được khi bạn đi vắng.", "Takes on everyday tasks, works out the steps in your email, calendar and apps, and can keep going while you are away."],
  ["Một trợ lý hay cả nhóm", "Đều tính. Nod, Dots, Claude Duet, Gemini Agent là một trợ lý. Grok Bot, OpenMausBot là nhóm bot bạn tự lập và chia vai.", "Both count. Nod, Dots, Claude Duet and Gemini Agent are one assistant. Grok Bot and OpenMausBot are teams of bots you set up with roles."],
  ["Có chủ động nhắn trước không", "Điểm hay gặp ở agent cá nhân nhưng không bắt buộc, mỗi ga một mức.", "Common in personal agents but not required, and it varies by station."]
]];
// Theo docs của từng hãng, tháng 1/2027.
const AGENT_SDK = ["Khi nào cần Agent SDK", "When you need an Agent SDK", [
  ["App, CLI, IDE","Bạn tự ngồi giao việc cho agent: viết tính năng, sửa bug, đọc code. Đa số dev chỉ cần tới đây.","You sit and give the agent work yourself: features, bugs, reading code. Most developers need nothing more."],
  ["CLI chạy headless","Một việc lặp lại trong script hoặc CI, như xem qua mỗi pull request. Ví dụ claude -p, codex exec, agy -p.","A repeated job in a script or CI, such as looking over each pull request. Examples: claude -p, codex exec, agy -p."],
  ["Agent SDK","Phần mềm bạn làm cho người khác dùng có agent bên trong. Code của bạn mở phiên, thêm tool, duyệt từng bước.","Software you build for others has an agent inside. Your code opens sessions, adds tools and approves steps."],
  ["API của model","App chỉ cần hỏi model rồi nhận câu trả lời. Agent SDK làm thêm phần đọc file, chạy lệnh, lặp tới khi xong.","The app only asks a model and gets an answer. An Agent SDK adds reading files, running commands and looping until done."]
]];
const AGENT_SDKS = ["Agent SDK của các hãng", "Agent SDKs by vendor", [
  ["Hai loại","Loại đầu cho code của bạn điều khiển một agent viết code có sẵn. Loại sau là framework để bạn tự dựng agent: tự định nghĩa tool và các bước.","The first kind lets your code drive an existing coding agent. The second is a framework for building your own agent, with your own tools and steps."],
  ["Claude Agent SDK","Agent có sẵn: Claude Code. Python, TypeScript.","Existing agent: Claude Code. Python, TypeScript."],
  ["Codex SDK","Agent có sẵn: Codex. TypeScript, Python.","Existing agent: Codex. TypeScript, Python."],
  ["Antigravity SDK","Agent có sẵn: cùng bộ máy với Antigravity App và CLI. Python, còn ở bản alpha. Chạy model Gemini hoặc model trên máy.","Existing agent: the same engine as the Antigravity App and CLI. Python, still in alpha. Runs Gemini or local models."],
  ["GitHub Copilot SDK","Agent có sẵn: Copilot CLI. TypeScript, Python, Go, .NET, Java, Rust. Đang đổi tên thành Microsoft Copilot SDK.","Existing agent: Copilot CLI. TypeScript, Python, Go, .NET, Java, Rust. Being renamed Microsoft Copilot SDK."],
  ["Grok Build SDK","Agent có sẵn: Grok Build. TypeScript. Tên gói vẫn là @cursor/sdk từ thời Cursor.","Existing agent: Grok Build. TypeScript. The package is still called @cursor/sdk from the Cursor days."],
  ["Muse Code SDK","Agent có sẵn: Muse Code của Meta. TypeScript, bản xem trước.","Existing agent: Muse Code from Meta. TypeScript, in preview."],
  ["Qwen Code SDK, Kimi Agent SDK","Agent có sẵn: Qwen Code (TypeScript, Python, Java) và Kimi CLI (Node.js, Python, Go).","Existing agents: Qwen Code (TypeScript, Python, Java) and Kimi CLI (Node.js, Python, Go)."],
  ["SDK của OpenCode, Pi, Cline","Agent có sẵn, mã nguồn mở, không thuộc hãng làm model nào. TypeScript.","Existing open-source agents that belong to no model maker. TypeScript."],
  ["OpenAI Agents SDK","Framework tự dựng agent, khác với Codex SDK. Python, TypeScript.","A framework for building agents, separate from the Codex SDK. Python, TypeScript."],
  ["Google ADK","Framework tự dựng agent, tên đủ là Agent Development Kit. Python, TypeScript, Go, Java, Kotlin.","A framework for building agents, in full the Agent Development Kit. Python, TypeScript, Go, Java, Kotlin."],
  ["Microsoft Agent Framework","Framework tự dựng agent, thay cho Semantic Kernel và AutoGen. .NET, Python, bản Go đang xem trước.","A framework for building agents that succeeds Semantic Kernel and AutoGen. .NET, Python, with Go in preview."],
  ["Strands Agents","Framework tự dựng agent, bắt đầu từ AWS. Python, TypeScript, Rust.","A framework for building agents that began at AWS. Python, TypeScript, Rust."],
  ["Cloudflare Agents SDK, smolagents","Framework tự dựng agent: một cái để chạy trên Cloudflare (TypeScript), một cái của Hugging Face (Python).","Frameworks for building agents: one runs on Cloudflare (TypeScript), the other is from Hugging Face (Python)."]
]];
const AGENTS = ["Agent cá nhân: tự làm chủ hay mở lên là dùng", "Personal agents: run your own or just open one", [
  ["OpenClaw, Hermes Agent, Nod, OpenMausBot", "Chạy trên máy hoặc VPS của bạn, tự chọn model. Phần mềm miễn phí, bạn trả tiền model và tiền thuê VPS nếu có.", "Run on your computer or VPS with a model you choose. The software is free; you pay for the model, and for a VPS if you rent one."],
  ["Dots", "Chạy trên máy tính cloud của OpenAI. Có trong gói ChatGPT Plus, Pro và Business.", "Runs on a cloud computer from OpenAI. Included in ChatGPT Plus, Pro and Business."],
  ["Gemini Agent", "Việc trên web chạy trong máy ảo của Google, model cố định là Gemini 4 Hydrogen. Miễn phí, nhưng mới có ở Mỹ, Canada, Úc, Hàn Quốc.", "Web tasks run on a virtual machine from Google, always with Gemini 4 Hydrogen. Free, but only in the US, Canada, Australia and South Korea so far."],
  ["Claude Duet", "Chạy trên máy tính cloud của Anthropic, tự chọn được model Claude. Có trong gói Claude Pro, Max, Ultra và Team.", "Runs on a cloud computer from Anthropic, with a choice of Claude models. Included in Claude Pro, Max, Ultra and Team."],
  ["Grok Bot", "Chạy trên máy tính cloud của xAI, model do Grok Bot tự chọn. Người mới cần The X Subscription từ gói Premium trở lên, gói Plus không có.", "Runs on a cloud computer from xAI, and Grok Bot picks the model itself. New customers need The X Subscription at Premium or above; Plus does not include it."],
  ["Muse", "Chạy trên máy ảo riêng của Meta. Dùng miễn phí trong một hạn mức, muốn nhiều hơn thì mua gói.", "Runs on a private virtual machine from Meta. Free up to a usage limit, with paid plans for more."],
  ["Chủ động đến đâu", "Dots, Claude Duet, Grok Bot đều tự xem app đã nối rồi đề xuất việc. Gemini Agent gửi tóm tắt mỗi sáng. Ở Grok Bot và OpenMausBot, chỉ bot chính tự tìm đến bạn, các bot còn lại làm theo việc được giao hoặc theo lịch.", "Dots, Claude Duet and Grok Bot all look through your connected apps and suggest work. Gemini Agent sends a summary every morning. In Grok Bot and OpenMausBot only the main bot reaches out to you; the others work on what they are given or on a schedule."],
  ["Giao được việc viết code không", "Claude Duet mở được phiên Claude Code và nhắn vào phiên đang chạy, mặc định hỏi bạn trước. Dots tạo được việc trong Codex. Grok Bot giao cho agent cloud của Grok Build. OpenMausBot chạy thẳng bằng Claude Code hoặc Codex.", "Claude Duet can start a Claude Code session or message a running one, and asks you first by default. Dots can create Codex tasks. Grok Bot hands work to Grok Build cloud agents. OpenMausBot runs directly on Claude Code or Codex."],
  ["Mở ở đâu trên máy tính", "Dots: ngay trong app ChatGPT. Gemini Agent: trong app Gemini, không phải Antigravity. Claude Duet: mục Claude Duet trong Claude Desktop, hoặc bản web. Mac còn có app riêng.", "Dots: inside the ChatGPT app. Gemini Agent: inside the Gemini app, not Antigravity. Claude Duet: the Claude Duet item in Claude Desktop, or the web. Macs also have a separate app."]
]];
const GRPC_REST = ["gRPC có nhanh hơn REST không", "Is gRPC faster than REST", [
  ["Kích thước", "Thường nhỏ hơn. Một sản phẩm gồm id, tên, giá: JSON 32 byte, Protocol Buffers 9 byte.", "Usually smaller. A product with id, name and price takes 32 bytes in JSON and 9 in Protocol Buffers."],
  ["Kết nối", "gRPC luôn dùng HTTP/2, gửi nhiều lời gọi trên một kết nối. REST cũng chạy được trên HTTP/2.", "gRPC always uses HTTP/2 and sends many calls over one connection. REST can run on HTTP/2 too."],
  ["Khi nào thấy rõ", "Service gọi nhau hàng nghìn lần mỗi giây.", "When services call each other thousands of times a second."],
  ["Khi nào không đáng kể", "Khi phần lớn thời gian nằm ở database. Thêm cache hay index lúc đó lợi hơn đổi sang gRPC.", "When most of the time goes to the database. Caching or an index then helps more than moving to gRPC."],
  ["Cái giá", "Trình duyệt không gọi trực tiếp được, khó xem dữ liệu bằng mắt, phải sinh code.", "Browsers can't call it directly, data is hard to read by eye, and code must be generated."]
]];
const NOTEBOOKS = ["Jupyter Notebook, JupyterLab, Colab khác nhau thế nào", "How Jupyter Notebook, JupyterLab and Colab differ", [
  ["Jupyter Notebook", "Giao diện gọn, mỗi tab một notebook. Mở bằng lệnh jupyter notebook. Chạy trên máy bạn.", "The simple interface, one notebook per tab. Opened with jupyter notebook. Runs on your machine."],
  ["JupyterLab", "Giao diện đầy đủ hơn: nhiều file cạnh nhau, có terminal và cây thư mục. Mở bằng lệnh jupyter lab. Chạy trên máy bạn.", "The fuller interface: several files side by side, a terminal and a file tree. Opened with jupyter lab. Runs on your machine."],
  ["Google Colab", "Dịch vụ của Google dựa trên Jupyter, chạy trên máy của họ, có GPU miễn phí.", "Google's service based on Jupyter, running on their machines with free GPUs."],
  ["Kaggle Notebooks", "Tương tự Colab, gắn với kho dữ liệu và các cuộc thi của Kaggle, cũng thuộc Google.", "Similar to Colab, tied to Kaggle's datasets and competitions. Also owned by Google."],
  ["VS Code", "Mở và chạy file .ipynb khi cài extension Jupyter.", "Opens and runs .ipynb files with the Jupyter extension."],
  ["Điểm chung", "Đều dùng file .ipynb, nên chép qua lại được.", "All use .ipynb files, so notebooks move between them."],
  ["Gemini Notebook", "Tên gần giống nhưng khác loại: là nơi chứa tài liệu để hỏi AI, không phải file .ipynb. Tên cũ là NotebookLM.", "A similar name but a different thing: a set of documents to ask AI about, not an .ipynb file. Formerly NotebookLM."]
]];
const CONDAS = ["conda, Miniconda, Anaconda khác nhau thế nào", "How conda, Miniconda and Anaconda differ", [
  ["conda", "Công cụ dòng lệnh (CLI), tức lệnh bạn gõ: tạo environment, cài package. Mã nguồn mở. Không phải bộ cài, nên thường có được nhờ cài Miniconda, Miniforge hoặc Anaconda.", "The command-line tool (CLI), the command you type: it creates environments and installs packages. Open source. It isn't an installer, so you usually get it through Miniconda, Miniforge or Anaconda."],
  ["Miniconda", "Bộ cài nhỏ: conda và Python, cùng các gói chúng cần.", "A small installer: conda and Python, plus the packages they need."],
  ["Anaconda", "Bộ cài lớn: conda, Python, hơn 600 gói và app Navigator. Đây cũng là tên công ty làm ra cả ba.", "A large installer: conda, Python, over 600 packages and the Navigator app. Also the name of the company behind all three."],
  ["Điểm chung", "Cài bằng cách nào thì sau đó cũng gõ cùng một lệnh conda.", "Whichever you install, you type the same conda commands afterwards."]
]];
const NAVIGATOR = ["App có giao diện, không cần gõ lệnh", "Graphical apps, no commands needed", [
  ["Anaconda Navigator", "Đi kèm Anaconda, với Miniconda thì phải cài thêm. Tạo environment, cài gói và mở các app như JupyterLab, Spyder, PyCharm, RStudio bằng nút bấm. Anaconda đã xếp tài liệu của nó vào mục cũ (legacy), nhưng vẫn ra bản 2.7.4 tháng 10/2026.", "Comes with Anaconda; with Miniconda you install it yourself. Create environments, install packages and open apps such as JupyterLab, Spyder, PyCharm and RStudio with buttons. Anaconda now files its docs under legacy, though version 2.7.4 came out in October 2026."],
  ["Anaconda Desktop", "App mới hơn Navigator, thêm phần tải và chạy LLM trên máy. Tính tới tháng 12/2026, trang tài liệu báo app này đang chuyển sang Kilo Desktop.", "Newer than Navigator, and adds downloading and running LLMs locally. As of December 2026, its docs say it is moving to Kilo Desktop."]
]];
const SHELLS = ["Cửa sổ khác shell thế nào", "The window and the shell", [
  ["Windows Terminal", "Cửa sổ: vẽ chữ, nhận phím, có tab và chia ô. Tự nó không hiểu lệnh nào.", "The window: it draws text, takes key presses, and has tabs and split panes. It understands no commands itself."],
  ["cmd", "Tên đầy đủ là Command Prompt. Đây là shell cũ của Windows, chương trình đọc và chạy lệnh như dir, cd. Mở được trong một tab của Windows Terminal.", "Its full name is Command Prompt. This is the old Windows shell, the program that reads and runs commands such as dir and cd. It can run in a Windows Terminal tab."],
  ["PowerShell", "Shell mới hơn cmd, viết script mạnh hơn. Cũng chạy trong một tab.", "A newer shell than cmd, with much stronger scripting. It also runs in a tab."],
  ["Cửa sổ đen cũ", "Tên là Windows Console Host (conhost). Trước khi có Windows Terminal, gõ cmd là nó hiện ra, nên nhiều người tưởng cửa sổ đó chính là cmd.", "It's called Windows Console Host (conhost). Before Windows Terminal it appeared whenever you ran cmd, so many people take that window for cmd itself."],
  ["Oh My Posh, Oh My Zsh", "Không phải shell. Oh My Posh trang trí dòng nhắc lệnh, dùng được với nhiều shell. Oh My Zsh thêm theme và plugin, chỉ cho Zsh.", "Not shells. Oh My Posh decorates the prompt and works with many shells. Oh My Zsh adds themes and plugins, for Zsh only."]
]];
const CONDAPROMPT = ["Anaconda có terminal riêng không", "Does Anaconda have its own terminal", [
  ["Anaconda Prompt", "Vẫn là cmd, chỉ là lối tắt đã bật sẵn conda. Nhờ vậy gõ conda, python là chạy ngay.", "Still cmd, just a shortcut with conda already activated, so conda and python work straight away."],
  ["Anaconda PowerShell Prompt", "Giống trên, nhưng chạy PowerShell.", "The same, but running PowerShell."],
  ["Nút Terminal trong Navigator", "Mở shell của máy với environment bạn chọn đã được bật sẵn.", "Opens your computer's own shell with the environment you picked already activated."],
  ["Muốn dùng trong Windows Terminal", "Mở Anaconda Prompt, gõ conda init powershell một lần, rồi mở tab PowerShell mới.", "Open Anaconda Prompt, run conda init powershell once, then open a new PowerShell tab."]
]];
const ENVS = ["Chọn cách nào cho dự án Python", "Which setup for a Python project", [
  ["venv + pip", "Có sẵn trong Python, nhẹ nhất. Đủ cho phần lớn dự án.", "Comes with Python and is the lightest. Enough for most projects."],
  ["uv", "Tải thêm một công cụ nhỏ, được lockfile, cài nhanh và tự lo phiên bản Python.", "One small extra tool gives you a lockfile, fast installs and Python versions."],
  ["Miniconda", "Khoảng 900 MB. Cài được cả thư viện ngoài Python như CUDA, GDAL.", "About 900 MB. Also installs non-Python libraries such as CUDA and GDAL."],
  ["Miniforge", "Giống Miniconda, dùng kho conda-forge miễn phí cho mọi tổ chức.", "Like Miniconda, with the conda-forge repository, free for every organisation."],
  ["Anaconda", "Khoảng 9,7 GB, có sẵn hơn 600 gói và giao diện Navigator. Hợp với người mới học data science.", "About 9.7 GB, with over 600 packages and the Navigator app. Suits data science beginners."]
]];
const CLOUDS = [
  ["Chọn cloud nào", "Which cloud to pick", [
    ["AWS", "Nhiều dịch vụ nhất, dễ tìm người biết dùng.", "The most services, and the easiest to hire for."],
    ["Microsoft Azure", "Công ty đã dùng Microsoft 365, Windows Server, .NET.", "Companies already on Microsoft 365, Windows Server and .NET."],
    ["Google Cloud", "Phân tích dữ liệu, Kubernetes, AI.", "Data analysis, Kubernetes and AI."],
    ["Alibaba Cloud", "Có khách ở Trung Quốc, Đông Nam Á.", "Users in China and Southeast Asia."],
    ["Oracle Cloud", "Dùng Oracle Database, hoặc cần máy ảo miễn phí.", "Oracle Database, or a free virtual machine."],
    ["IBM Cloud", "Ngân hàng, hệ thống IBM và OpenShift có sẵn.", "Banks, and existing IBM or OpenShift systems."],
    ["Thị phần", "Quý 3/2026 theo Synergy Research: AWS 26%, Microsoft 19%, Google 16%, Alibaba và Oracle mỗi hãng khoảng 4%.", "Q3 2026, by Synergy Research: AWS 26%, Microsoft 19%, Google 16%, Alibaba and Oracle about 4% each."]
  ]],
  ["Các nhà cung cấp khác", "Other providers", [
    ["Tencent Cloud", "Cloud lớn của Trung Quốc, mạnh về game và video.", "A large Chinese cloud, strong in games and video."],
    ["DigitalOcean, Hetzner", "Máy ảo giá rẻ, dễ dùng, ít dịch vụ hơn. Hợp với ga VPS.", "Cheap, simple virtual machines with fewer services. See the VPS station."],
    ["Cloud Việt Nam", "Viettel, VNG, FPT, VNPT. Dữ liệu nằm trong nước, thanh toán và hỗ trợ bằng tiếng Việt.", "Viettel, VNG, FPT, VNPT. Data stays in Vietnam, with local payment and support."]
  ]]
];
const CHIPS = ["Chip hãng nào, dùng phần mềm nào", "Which software for which chip", [
  ["GPU NVIDIA", "CUDA để viết và train, cuDNN chạy phía dưới, TensorRT để chạy model nhanh nhất.", "CUDA for writing and training, cuDNN underneath, TensorRT for the fastest inference."],
  ["GPU AMD", "ROCm, viết code bằng HIP.", "ROCm, with code written in HIP."],
  ["Chip Intel", "OpenVINO để chạy model trên CPU, GPU, NPU. oneAPI để viết code tính toán.", "OpenVINO to run models on CPU, GPU and NPU. oneAPI to write compute code."],
  ["Máy Mac chip Apple", "Metal để viết code GPU, MLX và Core ML cho AI.", "Metal for GPU code, MLX and Core ML for AI."],
  ["Nhiều hãng cùng lúc", "ONNX Runtime chạy một file trên nhiều chip. Vulkan và WebGPU cho đồ họa và tính toán chung.", "ONNX Runtime runs one file on many chips. Vulkan and WebGPU cover graphics and general compute."]
]];
const OS_RTOS = ["Hệ điều hành thời gian thực khác OS thường thế nào", "How a real-time OS differs from an ordinary one", [
  ["Mục tiêu", "OS thường (Windows, Linux, Android) chia máy cho nhiều chương trình sao cho mượt. RTOS (FreeRTOS, Zephyr) lo việc gấp được làm trước thời hạn.", "An ordinary OS (Windows, Linux, Android) shares the machine so everything feels smooth. An RTOS (FreeRTOS, Zephyr) makes sure urgent work meets its deadline."],
  ["Thứ tự chạy", "OS thường chia lượt để chương trình nào cũng được chạy. RTOS luôn chạy task ưu tiên cao nhất đang sẵn sàng.", "An ordinary OS takes turns so every program runs. An RTOS always runs the highest-priority task that is ready."],
  ["Thời gian thực có phải là nhanh", "Không hẳn. Quan trọng là biết trước chậm nhất bao lâu thì xong.", "Not quite. What counts is knowing the longest it can take."],
  ["Máy chạy", "OS thường cần bộ nhớ lớn. RTOS nằm vừa trong vi điều khiển chỉ có vài chục tới vài trăm KB RAM.", "An ordinary OS needs plenty of memory. An RTOS fits on a microcontroller with tens to hundreds of KB of RAM."],
  ["Cài app", "OS thường cho cài thêm chương trình lúc nào cũng được. RTOS thường được build chung với code của bạn thành một firmware.", "An ordinary OS lets you install programs any time. An RTOS is usually built together with your code into one firmware."],
  ["Ví dụ dùng", "Điều khiển motor, máy bay không người lái, thiết bị đeo, cảm biến.", "Motor control, drones, wearables and sensors."],
  ["Linux làm được không", "Được, khi bật PREEMPT_RT trong kernel. Nhưng vẫn cần máy đủ mạnh để chạy Linux.", "Yes, with PREEMPT_RT enabled in the kernel, though the device must still be powerful enough for Linux."]
]];
const HARNESS = ["Model, harness và agent khác nhau thế nào", "Model, harness and agent: what is the difference", [
  ["Model", "Bộ não: đọc yêu cầu, nghĩ, chọn bước tiếp theo. Ví dụ: Claude, GPT, Gemini.", "The brain: reads the request, thinks, picks the next step. Examples: Claude, GPT, Gemini."],
  ["Harness", "Tay chân: đọc file, sửa code, chạy lệnh, hỏi ý bạn. Ví dụ: OpenCode, Pi, Cline.", "The hands: reads files, edits code, runs commands, asks for your approval. Examples: OpenCode, Pi, Cline."],
  ["Agent", "Model + harness, tự làm nhiều bước tới khi xong việc.", "Model + harness, working step by step until the job is done."],
  ["Ai làm phần nào", "Anthropic, OpenAI, Google làm cả hai. GitHub Copilot, OpenCode, Pi, Cline cho bạn chọn model của nhiều hãng.", "Anthropic, OpenAI and Google make both. GitHub Copilot, OpenCode, Pi and Cline let you choose models from many companies."],
  ["Phần nào quan trọng hơn", "Cần cả hai. Model yếu, hoặc harness đưa thiếu code, thì kết quả đều kém.", "You need both. A weak model, or a harness that leaves out code, gives poor results."]
]];
const COPILOT_HOW = ["Vì sao Copilot mạnh dù dùng model hãng khác", "Why Copilot is strong with other companies' models", [
  ["Model", "Chọn được model của OpenAI, Anthropic, Google và nhiều hãng khác, thêm MAI Code của Microsoft, công ty mẹ của GitHub.", "Choose from OpenAI, Anthropic, Google and others, plus MAI Code from Microsoft, GitHub's parent company."],
  ["Harness", "GitHub tự làm, nối sẵn với VS Code, repo, issue và pull request.", "Built by GitHub and already connected to VS Code, repos, issues and pull requests."]
]];
const OTHER_AGENTS = ["Tên khác hay gặp trong nhóm này", "Other names you may meet", [
  ["Aider", "CLI có từ năm 2023, nổi tiếng nhờ tự tạo commit Git sau mỗi lần sửa. Bản phát hành gần nhất là tháng 8/2025.", "A CLI from 2023, known for making a Git commit after each edit. Its latest release dates from August 2025."],
  ["Amp", "Chạy trên web, app và terminal, mỗi việc có một máy riêng trên cloud. Tự chọn model hợp với từng việc.", "Runs on the web, in apps and in the terminal, with a cloud machine for each task. It picks a suitable model for each job."],
  ["Crush", "CLI của Charm, chọn được model nhiều hãng. Xem được mã nguồn, nhưng giấy phép FSL không cho làm sản phẩm cạnh tranh.", "A CLI from Charm that works with many providers. The source is public, but its FSL license forbids competing products."],
  ["Factory", "Agent tên Droid, dùng trong app, terminal, web và điện thoại, hướng tới công ty.", "Its agent is called Droid, for apps, terminal, web and phone, aimed at companies."],
  ["Roo Code", "Extension VS Code, đã ngừng. Repo đóng ngày 15/5/2026.", "A VS Code extension, now shut down. Its repo was archived on 15 May 2026."]
]];
const JETBRAINS_AI = ["AI trong JetBrains", "AI in JetBrains", [
  ["Junie", "Coding agent của JetBrains, chọn được model nhiều hãng. Có bản CLI. Plugin Junie cũ đã ngừng, chuyển vào Air.", "JetBrains' coding agent, which works with many models. It has a CLI. The old Junie plugin has been retired and moved into Air."],
  ["Air", "Chỗ giao việc và duyệt kết quả ngay trong IDE từ bản 2026.3. Chạy được Junie, Codex, Claude Agent, GitHub Copilot.", "A place inside the IDE, since version 2026.3, to hand out work and review it. Runs Junie, Codex, Claude Agent and GitHub Copilot."]
]];
// Dòng có phần tử thứ tư [tên, logo] thì logo và tên đứng đầu ô.
const PERL_INSTALL = ["Cài Perl trên từng hệ điều hành", "Installing Perl on each system", [
  ["Windows", "Không có sẵn Perl nên phải cài. Bản này kèm GCC để build các thư viện CPAN có code C.", "Windows has no Perl, so install this. It includes GCC for building CPAN libraries that contain C code.", ["Strawberry Perl", "icons/strawberry-perl.png"]],
  ["macOS, Linux", "Thường có sẵn, gõ perl -v để xem phiên bản. Cần bản mới hơn thì cài riêng bằng perlbrew, đừng thay bản của hệ thống.", "Usually included; type perl -v to see the version. For a newer one, install it separately with perlbrew and leave the system copy alone."],
  ["Chỉ cần để chạy LaTeX", "latexmk viết bằng Perl. Dùng MiKTeX trên Windows thì cài thêm Strawberry Perl, dùng TeX Live thì đã có sẵn.", "latexmk is written in Perl. With MiKTeX on Windows, add Strawberry Perl. TeX Live already includes it."],
  ["Trùng GCC", "Nếu gcc --version ra bản lạ, chạy where.exe gcc để xem bản nào đứng trước trong PATH.", "If gcc --version shows an unexpected version, run where.exe gcc to see which copy comes first in PATH."]
]];
const PY_WINDOWS = ["Cài và gọi Python trên Windows", "Installing and running Python on Windows", [
  ["python", "Lệnh nên dùng hằng ngày. Chạy bản đứng đầu trong PATH, hoặc bản của môi trường ảo đang bật.", "The everyday command. Runs the first Python in PATH, or the one in the active virtual environment."],
  ["python3", "Dành cho Linux, macOS, vì ở đó python từng là Python 2. Trên Windows, nó có thể chỉ là lối tắt mở Microsoft Store.", "For Linux and macOS, where python used to mean Python 2. On Windows it may only be a shortcut to the Microsoft Store."],
  ["py", "Chọn phiên bản để chạy: py -3.x main.py, thay 3.x bằng bản bạn cần. Xem các bản đang có bằng py list, hoặc py -0 nếu dùng bộ cài cũ.", "Chooses the version to run: py -3.x main.py, with 3.x being the version you need. See what is installed with py list, or py -0 with the older installer."],
  ["Cách cài mới", "Cài Python install manager một lần, từ Microsoft Store hoặc python.org, rồi gõ py install 3.x. Máy còn py đời cũ thì gõ pymanager thay cho py.", "Install the Python install manager once, from the Microsoft Store or python.org, then type py install 3.x. If the older py is still there, type pymanager instead."],
  ["Bộ cài cũ", "Mỗi phiên bản một file cài. Nên tick Add python.exe to PATH nếu máy chỉ có một bản Python. Không còn từ Python 3.16.", "One installer per version. Tick Add python.exe to PATH if this is your only Python. Not made for Python 3.16 and later."]
]];
const PY_VERSIONS = ["Dùng nhiều phiên bản Python", "Using several Python versions", [
  ["pyenv", "Quen thuộc trên macOS và Linux. Tải và đổi phiên bản, mỗi thư mục đặt được một bản riêng. Trên Windows phải dùng bản chuyển thể pyenv-win.", "Common on macOS and Linux. Downloads and switches versions, with a separate one per folder if you like. Windows needs the pyenv-win port."],
  ["conda", "Mỗi environment có Python và thư viện riêng: conda create -n web python=3.x. Vẫn dùng nhiều trong khoa học dữ liệu.", "Each environment has its own Python and packages: conda create -n web python=3.x. Still widely used in data science."],
  ["uv", "Tải Python, tạo môi trường ảo và cài thư viện trong một công cụ, trên cả Windows, macOS và Linux. Ghi phiên bản cho từng dự án.", "Downloads Python, creates the virtual environment and installs packages in one tool, on Windows, macOS and Linux. Records the version for each project."],
  ["Python install manager", "Công cụ chính thức, chỉ cho Windows. Chỉ lo tải và chọn phiên bản, thư viện của từng dự án vẫn cần venv và pip.", "The official tool, Windows only. It only downloads and chooses versions, so each project still needs venv and pip for its packages."],
  ["venv", "Không đổi được phiên bản. Nó tách thư viện của từng dự án, và dùng đúng bản Python đã tạo ra nó.", "Can't change the version. It separates each project's packages and uses the Python that created it."]
]];
const UV_PIP = ["Trộn uv với pip", "Mixing uv and pip", [
  ["Dự án dùng uv add", "Đừng cài thêm bằng pip. Thư viện đó không có trong uv.lock, nên uv sync sẽ gỡ đi.", "Don't add packages with pip. They aren't in uv.lock, so uv sync removes them."],
  ["Môi trường do uv venv tạo", "Không có sẵn pip. Gõ pip install dễ cài nhầm vào Python ở ngoài, nên dùng uv pip install.", "It has no pip of its own. Typing pip install can reach the Python outside it, so use uv pip install."]
]];
const PATHS = ["Terminal tìm file và chương trình ở đâu", "Where the terminal looks for files and programs", [
  ["Tên file", "Tìm trong thư mục đang đứng, không tự tìm trong thư mục con. python main.py chỉ chạy khi main.py nằm ngay ở đó.", "Looked up in the current folder, not in its subfolders. python main.py only works when main.py is right there."],
  ["Tên chương trình", "Tìm lần lượt trong các thư mục ghi ở biến PATH, gặp bản nào trước thì chạy bản đó.", "Looked up in the folders listed in PATH, in order. The first match runs."],
  ["Vừa sửa PATH", "Mở lại terminal và editor, vì chương trình đang chạy vẫn giữ PATH cũ.", "Reopen the terminal and the editor, because running programs keep the old PATH."]
]];
const GCC_NAMES = ["GCC, gcc, g++ và MinGW khác gì nhau", "GCC, gcc, g++ and MinGW", [
  ["GCC", "Cả bộ trình biên dịch: GNU Compiler Collection.", "The whole set of compilers: GNU Compiler Collection."],
  ["gcc, g++", "Hai lệnh trong bộ đó, gõ trong terminal. File C dùng gcc, file C++ dùng g++. Bấm build trong VS Code thì VS Code gõ giúp bạn.", "Two commands from that set, typed in a terminal. Use gcc for C and g++ for C++. Pressing build in VS Code runs them for you."],
  ["Lỡ dùng gcc cho C++", "Vẫn dịch được file .cpp, nhưng hay báo lỗi undefined reference, vì gcc không tự nối thư viện chuẩn của C++.", "It still compiles .cpp files, but often ends in undefined reference errors, because gcc doesn't link the C++ standard library for you."],
  ["MinGW-w64", "Đồ nghề Windows cho GCC: file header như windows.h và thư viện để nối vào lúc ra file .exe. GCC vốn làm cho Linux, Unix nên không có sẵn.", "The Windows parts GCC lacks, since it was made for Unix and Linux: headers such as windows.h and the libraries linked in when building an .exe."],
  ["MSYS2", "Nơi tải và cập nhật trọn bộ GCC kèm MinGW-w64. Strawberry Perl cũng kèm một bộ như vậy, nên một máy có thể có hai bản gcc.", "Where you download and update GCC with MinGW-w64 as one set. Strawberry Perl includes such a set too, so a computer can have two copies of gcc."]
]];
const REMOTE = ["Vào máy khác từ xa bằng gì", "Ways to reach another computer", [
  ["SSH", "Gõ lệnh, chép file. Hợp với server Linux.", "Commands and file copying. Suits Linux servers."],
  ["Remote Desktop", "Thấy cả màn hình máy Windows. Máy kia phải là bản Pro trở lên hoặc Windows Server.", "The full screen of a Windows machine, which must run Pro or higher, or Windows Server."],
  ["Windows App", "App mới hơn của Microsoft, cũng vào được máy Windows ở xa. Có bản cho macOS, iPhone, Android.", "Microsoft's newer app, which also reaches remote Windows PCs. Available for macOS, iPhone and Android."],
  ["TeamViewer, AnyDesk", "Giúp người khác sửa máy mà không phải mở cổng. Đừng cài khi người lạ gọi điện yêu cầu, đây là chiêu lừa hay gặp.", "Help someone fix their computer without opening ports. Never install them because a stranger calls and asks; it is a common scam."],
  ["RustDesk", "Làm việc giống TeamViewer, mã nguồn mở, tự dựng server được.", "Does the same job as TeamViewer, is open source and lets you run your own server."],
  ["VNC", "Chuẩn cũ, hệ điều hành nào cũng có app. Nhiều bản không mã hóa, nên đi qua SSH hoặc VPN.", "An older standard with apps for every system. Many versions are unencrypted, so use it over SSH or a VPN."]
]];
const FIRSTS = ["Agent-first, code-first, spec-first, AI-first nghĩa là gì", "What agent-first, code-first, spec-first and AI-first mean", [
  ["Agent-first", "Mở ra là chỗ giao việc cho agent, bạn xem kế hoạch và duyệt kết quả. Ví dụ: Antigravity App, cửa sổ Agents Window của Grok Build.", "It opens on a place to hand work to agents, and you review plans and results. Examples: Antigravity App and the Agents Window in Grok Build."],
  ["Code-first, hay editor-first", "Mở ra là chỗ gõ code, AI đứng bên cạnh gợi ý hoặc làm giúp. Ví dụ: VS Code, JetBrains, Antigravity IDE.", "It opens on code, with AI beside it to suggest or help. Examples: VS Code, JetBrains and Antigravity IDE."],
  ["Spec-first", "AI viết bản yêu cầu, thiết kế và danh sách việc cho bạn duyệt trước, rồi mới viết code. Ví dụ: Kiro.", "AI writes requirements, a design and a task list for you to approve, and only then the code. Example: Kiro."],
  ["AI-first, AI-native", "Làm ra với AI là phần chính ngay từ đầu, không phải gắn thêm sau. Nghĩa rộng hơn agent-first, hay dùng cho cả công ty.", "Built with AI at the centre from the start, not added later. Broader than agent-first, and often said of whole companies."],
  ["Có phải tên loại chính thức không", "Không. Đây là cách các hãng và người viết tả sản phẩm, mỗi nơi hiểu hơi khác nhau. Một app cũng có thể có cả hai kiểu.", "No. They describe how a product is meant to be used, and usage varies. One app can offer both."],
  ["Code-first còn nghĩa khác", "Khi làm API hay database: viết code trước, tài liệu API hoặc bảng dữ liệu sinh ra từ code. Ngược lại là design-first, database-first.", "With APIs and databases, it means writing code first and generating the API docs or tables from it. The opposites are design-first and database-first."]
]];
const APACHES = ["Apache HTTP Server và Tomcat khác gì nhau", "Apache HTTP Server versus Tomcat", [
  ["Là gì", "HTTP Server (httpd) là web server đa năng. Tomcat là nơi chạy ứng dụng Java. Khi ai đó chỉ nói \"Apache\", họ thường nói về HTTP Server.", "HTTP Server (httpd) is a general web server. Tomcat runs Java applications. When people just say \"Apache\", they usually mean HTTP Server."],
  ["Viết bằng", "HTTP Server viết bằng C. Tomcat viết bằng Java, cần cài Java mới chạy.", "HTTP Server is written in C. Tomcat is written in Java and needs Java installed."],
  ["Chạy được", "HTTP Server: file tĩnh, PHP qua module, chuyển tiếp cho app khác. Tomcat: Servlet, JSP, file .war, cũng trả được file tĩnh.", "HTTP Server: static files, PHP through modules, forwarding to other apps. Tomcat: Servlet, JSP and .war files, plus static files."],
  ["Cổng mặc định", "HTTP Server dùng 80 và 443. Tomcat dùng 8080.", "HTTP Server uses 80 and 443. Tomcat uses 8080."],
  ["File cấu hình", "HTTP Server: httpd.conf hoặc apache2.conf, .htaccess. Tomcat: server.xml, web.xml.", "HTTP Server: httpd.conf or apache2.conf, .htaccess. Tomcat: server.xml, web.xml."],
  ["Vị trí thường gặp", "HTTP Server đứng ngoài nhận khách, Tomcat đứng sau chạy code Java.", "HTTP Server faces visitors, with Tomcat behind it running the Java code."]
]];
const FORMATS = [
  ["JSON và YAML khác gì nhau", "JSON versus YAML", [
    ["Cú pháp", "JSON dùng ngoặc và dấu phẩy. YAML dùng thụt lề và xuống dòng.", "JSON uses brackets and commas. YAML uses indentation and line breaks."],
    ["Chú thích", "JSON không có. YAML viết sau dấu #.", "JSON has none. YAML writes them after #."],
    ["Kiểu dữ liệu", "JSON ghi rõ: có ngoặc kép là chuỗi. YAML tự đoán khi không có ngoặc kép.", "JSON is explicit: quotes mean a string. YAML guesses when there are no quotes."],
    ["Hay gặp ở", "JSON: web API, package.json, dữ liệu máy gửi cho máy. YAML: Docker Compose, Kubernetes, GitHub Actions.", "JSON: web APIs, package.json, data sent between machines. YAML: Docker Compose, Kubernetes, GitHub Actions."],
    ["Bẫy hay gặp", "JSON: dấu phẩy thừa ở cuối. YAML: no thành false, 3.10 thành 3.1.", "JSON: a trailing comma. YAML: no becomes false, 3.10 becomes 3.1."],
    ["Quan hệ", "YAML 1.2 được thiết kế để đọc được cả JSON, chiều ngược lại thì không.", "YAML 1.2 was designed to read JSON as well; JSON parsers can't read YAML."]
  ]],
  ["Các định dạng dữ liệu khác", "Other data formats", [
    ["XML", "Dùng thẻ như HTML. Còn nhiều trong Android, Maven, file Office, hệ thống ngân hàng.", "Uses tags like HTML. Still common in Android, Maven, Office files and banking systems."],
    ["TOML", "Cấu hình dạng tên = giá trị, có kiểu ngày giờ. Cargo.toml, pyproject.toml.", "Settings as name = value, with date types. Cargo.toml, pyproject.toml."],
    ["CSV", "Bảng dạng chữ, mỗi dòng một hàng. Mở được bằng Excel, không ghi kiểu dữ liệu.", "Tables as text, one row per line. Opens in Excel, but records no types."],
    ["Protocol Buffers", "Dạng nhị phân có khai báo kiểu trước, nhỏ và nhanh hơn JSON. gRPC dùng cái này.", "A binary format with types declared up front, smaller and faster than JSON. Used by gRPC."]
  ]]
];
const MACHINES = ["Chọn phần mềm máy ảo nào", "Which virtual machine software", [
  ["Mới học, máy nào cũng được", "VirtualBox. Miễn phí, mã nguồn mở, nhiều bài hướng dẫn.", "VirtualBox. Free, open source and well covered by tutorials."],
  ["Windows, cần desktop Linux mượt", "VMware Workstation.", "VMware Workstation."],
  ["Windows Pro, chạy nền, viết script", "Hyper-V, có sẵn.", "Hyper-V, already included."],
  ["Windows, chỉ cần gõ lệnh Linux", "WSL, nhẹ hơn cả máy ảo đầy đủ.", "WSL, lighter than a full virtual machine."],
  ["Linux", "QEMU/KVM, mở bằng virt-manager.", "QEMU/KVM, opened with virt-manager."],
  ["Mac, cần Windows", "Parallels Desktop trả phí. VMware Fusion, UTM miễn phí.", "Parallels Desktop, paid. VMware Fusion and UTM are free."],
  ["Một máy để riêng làm server", "Proxmox VE.", "Proxmox VE."],
  ["Cả nhóm cần máy ảo giống nhau", "Vagrant: viết cấu hình vào một file, gõ vagrant up để dựng. Nay nhiều nơi thay bằng Docker.", "Vagrant: put the setup in one file and type vagrant up. Many teams now use Docker instead."]
]];
const LOWLEVEL = ["Assembly và WebAssembly khác gì nhau", "Assembly versus WebAssembly", [
  ["Bản chất", "Assembly là ngôn ngữ dạng chữ, assembler dịch sang mã máy. WebAssembly là định dạng nhị phân, dạng chữ của nó gọi là WAT.", "Assembly is a text language that an assembler turns into machine code. WebAssembly is a binary format; its text form is called WAT."],
  ["Chạy trên", "Assembly chạy thẳng trên CPU thật. WebAssembly chạy trên máy ảo, rồi máy ảo dịch tiếp sang lệnh của CPU đang dùng.", "Assembly runs directly on a real CPU. WebAssembly runs on a virtual machine, which translates it to the CPU at hand."],
  ["Mang sang máy khác", "Assembly viết cho x86 không chạy trên ARM. Một file .wasm chạy được trên cả hai.", "Assembly written for x86 doesn't run on ARM. One .wasm file runs on both."],
  ["Cách tính", "Assembly dùng thanh ghi có tên của CPU. WebAssembly dùng stack và biến cục bộ.", "Assembly uses the CPU's named registers. WebAssembly uses a stack and local variables."],
  ["Quyền", "Assembly làm được mọi thứ hệ điều hành cho phép. WebAssembly bị nhốt trong sandbox, chỉ gọi được hàm bên ngoài đưa vào.", "Assembly can do anything the operating system allows. WebAssembly sits in a sandbox and can only call functions it is given."],
  ["Ai viết", "Assembly vẫn có người viết tay ở kernel, codec, mã hóa. WebAssembly gần như luôn do compiler sinh ra.", "People still write assembly by hand for kernels, codecs and cryptography. WebAssembly is almost always produced by a compiler."]
]];
// Bảng ngắn hiện ngay trên trang ga. Bản đầy đủ nằm ở TABLES, trong trang đọc kỹ.
const BRIEF = {
  "claude-code": ["Chạy ở đâu", "Where it runs", [
    ["Terminal, IDE, desktop", "Terminal, IDE, desktop", "Trên máy bạn, thấy mọi file trong thư mục đang mở.", "On your machine, seeing every file in the open folder."],
    ["Web, claude.ai/code", "Web, claude.ai/code", "Trên cloud, lấy code từ GitHub. Không thấy file trên máy bạn, nhưng tắt máy vẫn chạy.", "In the cloud, with code from GitHub. It can't see your local files, but keeps going when your computer is off."]
  ]],
  codex: ["Chạy ở đâu", "Where it runs", [
    ["CLI, IDE, app ChatGPT", "CLI, IDE, ChatGPT app", "Trên máy bạn, trong thư mục đang mở.", "On your machine, in the open folder."],
    ["Codex Cloud", "Codex Cloud", "Trên cloud, lấy code từ GitHub, GitLab. Không thấy file trên máy bạn, nhưng tắt máy vẫn chạy.", "In the cloud, with code from GitHub or GitLab. It can't see your local files, but keeps going when your computer is off."]
  ]]
};
// Đặt lệnh của các công cụ làm cùng một việc cạnh nhau, hiện trong trang đọc kỹ. Theo tài liệu chính thức tháng 1/2027: Node.js 26, Deno 2.9, Bun 1.5.
// Mỗi dòng: [tên việc vi, en], rồi một ô cho mỗi công cụ. Ô có hai tiếng thì viết [vi, en].
const SAME_JOB = [
  // Tên tương đương theo bảng so sánh của Google Cloud: docs.cloud.google.com/docs/get-started/aws-azure-gcp-service-comparison
  [["aws", "gcp", "azure"], ["Dịch vụ hay gặp, mỗi cloud gọi một tên", "Common services and their name on each cloud", ["AWS", "Google Cloud", "Microsoft Azure"], [
    [["Máy ảo, tự cài mọi thứ", "Virtual machines you set up yourself"], "EC2", "Compute Engine", "Virtual Machines"],
    [["Chạy container, không phải lo máy", "Containers with no machines to run"], "ECS + Fargate", "Cloud Run", "Container Apps"],
    [["Chạy một hàm khi có việc", "A function that runs on demand"], "Lambda", "Cloud Run functions", "Azure Functions"],
    [["Kubernetes có quản lý", "Managed Kubernetes"], "EKS", "GKE", "AKS"],
    [["Lưu file: ảnh, video, bản sao lưu", "File storage: images, video, backups"], "S3", "Cloud Storage", "Blob Storage"],
    [["Database SQL", "SQL database"], "RDS, Aurora", "Cloud SQL, AlloyDB", "Azure SQL Database, Azure Database for PostgreSQL"],
    [["Database NoSQL", "NoSQL database"], "DynamoDB", "Firestore, Bigtable", "Cosmos DB"],
    [["Hàng đợi, gửi việc giữa các app", "Queues between apps"], "SQS, SNS", "Pub/Sub", "Service Bus"],
    [["CDN", "CDN"], "CloudFront", "Cloud CDN", "Front Door"],
    [["Kho dữ liệu để phân tích", "Data warehouse"], "Redshift", "BigQuery", "Synapse Analytics"],
    [["Ai được làm gì", "Who may do what"], "IAM", "IAM", "Microsoft Entra ID"]
  ]]],
  [["pip", "uv", "conda"], ["pip, uv, conda: khác nhau ở đâu", "How pip, uv and conda differ", ["pip", "uv", "conda"], [
    [["Tải gói từ", "Downloads from"], "PyPI", "PyPI", ["Kho của Anaconda hoặc conda-forge", "Anaconda's own store or conda-forge"]],
    [["Cài thư viện", "Install a library"], "`pip install requests`", ["`uv add requests`, hoặc `uv pip install requests`", "`uv add requests`, or `uv pip install requests`"], "`conda install requests`"],
    [["Tạo môi trường ảo", "Create a virtual environment"], ["Không, dùng venv", "No, use venv"], ["Có, `uv venv`", "Yes, `uv venv`"], ["Có, `conda create -n web`", "Yes, `conda create -n web`"]],
    [["Cài phiên bản Python khác", "Install another Python version"], ["Không", "No"], ["Có, `uv python install 3.x`", "Yes, `uv python install 3.x`"], ["Có, `conda create -n web python=3.x`", "Yes, `conda create -n web python=3.x`"]],
    [["Cài phần mềm ngoài Python", "Install non-Python software"], ["Chỉ phần đã đóng kèm trong gói", "Only what a package bundles"], ["Chỉ phần đã đóng kèm trong gói", "Only what a package bundles"], ["Có, như CUDA, GDAL, compiler", "Yes, such as CUDA, GDAL and compilers"]],
    [["Hợp khi", "Good for"], ["Dự án nhỏ, máy đã có sẵn Python", "Small projects where Python is already installed"], ["Dự án mới, muốn một công cụ lo hết và cài nhanh", "New projects that want one fast tool for everything"], ["Khoa học dữ liệu, cần thư viện ngoài Python", "Data science that needs non-Python libraries"]]
  ]]],
  [["conda", "miniconda", "anaconda"], ["Kho Anaconda và conda-forge khác nhau thế nào", "How Anaconda's store and conda-forge differ", [["Kho Anaconda (defaults)", "Anaconda's store (defaults)"], "conda-forge"], [
    [["Ai quản lý", "Who runs it"], ["Công ty Anaconda", "Anaconda, the company"], ["Cộng đồng, ai cũng góp gói được", "A community; anyone can contribute packages"]],
    [["Chi phí", "Cost"], ["Miễn phí cho cá nhân dùng riêng và công ty từ 200 người trở xuống. Lớn hơn thì phải mua gói, trừ vài trường hợp như trường học", "Free for personal use and companies of up to 200 people. Larger ones need a paid plan, though schools and some others are exempt"], ["Miễn phí cho mọi tổ chức", "Free for every organisation"]],
    [["Bộ cài dùng sẵn", "Default in"], "Anaconda, Miniconda", "Miniforge"],
    [["Lấy gói từ kho này", "Install from it"], "`conda install gdal`", "`conda install -c conda-forge gdal`"],
    [["Dùng lẫn hai kho", "Mixing the two"], ["Dễ lỗi vì thư viện không khớp nhau", "Likely to break, as the libraries don't match"], ["Không hỗ trợ. Nên để conda-forge là kho ưu tiên nhất, hoặc cài Miniforge", "Not supported. Give conda-forge top priority, or install Miniforge"]],
    [["Xem gói đến từ kho nào", "See where packages came from"], "`conda list --show-channel-urls`", "`conda list --show-channel-urls`"],
    [["Vì sao dễ nhầm", "Why they get confused"], ["Tên công ty, tên bộ cài và tên kho đều là Anaconda", "The company, the installer and the store are all called Anaconda"], ["Gói cũng nằm trên trang anaconda.org, nhưng cộng đồng quản lý", "Its packages also sit on anaconda.org, but the community runs them"]]
  ]]],
  [["nodejs", "deno", "bun"], ["Node.js, Deno, Bun: cùng việc, lệnh nào", "Node.js, Deno, Bun: same job, which command", ["Node.js", "Deno", "Bun"], [
    [["Engine", "Engine"], "V8", "V8", "JavaScriptCore"],
    [["Ra đời", "First release"], "2009", ["Bản 1.0 năm 2020", "Version 1.0 in 2020"], ["Bản 1.0 năm 2023", "Version 1.0 in 2023"]],
    [["Chạy file", "Run a file"], "`node demo.js`", "`deno run demo.js`", "`bun demo.js`"],
    [["Chạy file .ts", "Run a .ts file"], ["Được, trừ vài cú pháp như `enum`", "Yes, except some syntax such as `enum`"], ["Được", "Yes"], ["Được", "Yes"]],
    [["Đọc file, vào mạng", "Files and network"], ["Được sẵn", "Allowed"], ["Phải cho phép, như `--allow-read`, `--allow-net`", "Needs permission, such as `--allow-read`, `--allow-net`"], ["Được sẵn", "Allowed"]],
    [["Chạy script của dự án", "Run a project script"], "`npm run dev`", "`deno task dev`", "`bun run dev`"],
    [["Thêm thư viện", "Add a library"], "`npm install express`", "`deno add npm:express`", "`bun add express`"],
    [["Chạy test", "Run tests"], "`node --test`", "`deno test`", "`bun test`"],
    [["Kiểm tra kiểu", "Check types"], ["Cài TypeScript, chạy `tsc`", "Install TypeScript, run `tsc`"], "`deno check`", "`bun check`"],
    [["Định dạng, tìm lỗi", "Format and lint"], ["Cài thêm, như Prettier, ESLint", "Install extras such as Prettier and ESLint"], "`deno fmt`, `deno lint`", "`bun fmt`, `bun lint`"],
    [["Đóng thành một file chạy", "Build one executable"], ["Có, còn đang hoàn thiện", "Yes, still in development"], "`deno compile demo.js`", "`bun build --compile demo.js`"]
  ]]],
  [["npm", "pnpm", "yarn"], ["npm, pnpm, Yarn, Bun: cùng việc, lệnh nào", "npm, pnpm, Yarn, Bun: same job, which command", ["npm", "pnpm", "Yarn", "Bun"], [
    [["Cài mọi thư viện của dự án", "Install everything"], "`npm install`", "`pnpm install`", "`yarn install`", "`bun install`"],
    [["Thêm thư viện", "Add a library"], "`npm install zod`", "`pnpm add zod`", "`yarn add zod`", "`bun add zod`"],
    [["Thêm, chỉ dùng lúc phát triển", "Add for development only"], "`npm install -D vite`", "`pnpm add -D vite`", "`yarn add -D vite`", "`bun add --dev vite`"],
    [["Bỏ thư viện", "Remove a library"], "`npm uninstall zod`", "`pnpm remove zod`", "`yarn remove zod`", "`bun remove zod`"],
    [["Chạy script của dự án", "Run a project script"], "`npm run dev`", "`pnpm run dev`", "`yarn run dev`", "`bun run dev`"],
    [["Chạy thử công cụ, không cài", "Run a tool without adding it"], "`npx cowsay hi`", "`pnpm dlx cowsay hi`", ["`yarn dlx cowsay hi`, từ Yarn 2", "`yarn dlx cowsay hi`, since Yarn 2"], "`bunx cowsay hi`"],
    [["Cài đúng file khóa, cho CI", "Install exactly the lock file, for CI"], "`npm ci`", "`pnpm install --frozen-lockfile`", ["`yarn install --immutable`, từ Yarn 2", "`yarn install --immutable`, since Yarn 2"], "`bun ci`"],
    [["File khóa phiên bản", "Lock file"], "package-lock.json", "pnpm-lock.yaml", "yarn.lock", "bun.lock"]
  ]]],
  [["texstudio", "texmaker", "texworks", "overleaf", "typst-app"], ["Viết LaTeX, Typst ở đâu", "Where to write LaTeX and Typst", [["Chạy ở đâu", "Runs on"], ["Cần cài thêm", "Also needs"], ["Viết chung", "Writing together"], ["Hợp với", "Good for"]], [
    [["TeXstudio", "TeXstudio"], ["Máy bạn", "Your computer"], "MiKTeX, TeX Live", ["Không", "No"], ["Luận văn, viết nhiều", "A thesis, frequent writing"]],
    [["Texmaker", "Texmaker"], ["Máy bạn", "Your computer"], "MiKTeX, TeX Live", ["Không", "No"], ["Muốn giao diện gọn", "A tidier interface"]],
    [["TeXworks", "TeXworks"], ["Máy bạn", "Your computer"], "MiKTeX, TeX Live", ["Không", "No"], ["Thử LaTeX, bài ngắn", "Trying LaTeX, short files"]],
    [["Overleaf", "Overleaf"], "Web", ["Không cần", "Nothing"], ["Có", "Yes"], ["Bài báo, báo cáo nhóm", "Papers, group reports"]],
    [["Typst Web App", "Typst Web App"], "Web", ["Không cần", "Nothing"], ["Có", "Yes"], ["Viết Typst thay LaTeX", "Typst instead of LaTeX"]]
  ]]],
  [["wsl"], ["WSL 1 và WSL 2", "WSL 1 and WSL 2", ["WSL 1", "WSL 2"], [
    [["Cách chạy Linux", "How it runs Linux"], ["Dịch lệnh Linux sang Windows", "Translates Linux calls to Windows"], ["Kernel Linux thật trong máy ảo nhẹ", "A real Linux kernel in a light virtual machine"]],
    [["Docker, systemd", "Docker, systemd"], ["Không chạy được", "Don't work"], ["Chạy được", "Work"]],
    [["File trong Linux", "Files inside Linux"], ["Chậm hơn", "Slower"], ["Nhanh", "Fast"]],
    [["File ở ổ C, ổ D", "Files on drives C and D"], ["Nhanh", "Fast"], ["Chậm", "Slow"]],
    [["Cần bật trong Windows", "Windows feature to turn on"], "Windows Subsystem for Linux", "Virtual Machine Platform"],
    [["Nên dùng", "Use it"], ["Khi máy không bật được ảo hóa", "When the computer can't use virtualization"], ["Mặc định, hợp với đa số", "By default, right for most people"]]
  ]]],
  [["apt", "homebrew", "winget", "chocolatey"], ["APT, Homebrew, WinGet, Chocolatey: cùng việc, lệnh nào", "APT, Homebrew, WinGet, Chocolatey: same job, which command", ["APT", "Homebrew", "WinGet", "Chocolatey"], [
    [["Chạy trên", "Runs on"], "Debian, Ubuntu", "macOS, Linux", "Windows", "Windows"],
    [["Tìm phần mềm", "Search"], "`apt search git`", "`brew search git`", "`winget search git`", "`choco search git`"],
    [["Cài", "Install"], "`sudo apt install git`", "`brew install git`", "`winget install Git.Git`", "`choco install git`"],
    [["Cập nhật một phần mềm", "Update one program"], "`sudo apt install --only-upgrade git`", "`brew upgrade git`", "`winget upgrade Git.Git`", "`choco upgrade git`"],
    [["Cập nhật tất cả", "Update everything"], ["`sudo apt update`, rồi `sudo apt upgrade`", "`sudo apt update`, then `sudo apt upgrade`"], "`brew upgrade`", "`winget upgrade --all`", "`choco upgrade all`"],
    [["Gỡ", "Uninstall"], "`sudo apt remove git`", "`brew uninstall git`", "`winget uninstall Git.Git`", "`choco uninstall git`"],
    [["Xem đã cài gì", "List what is installed"], "`apt list --installed`", "`brew list`", "`winget list`", "`choco list`"]
  ]]],
  [["cargo", "composer", "nuget", "bundler", "swiftpm", "vcpkg", "npm", "pip", "uv", "conda", "maven", "gradle"], ["Ngôn ngữ nào cài thư viện bằng gì, tải từ đâu", "Which tool each language uses, and where packages come from", [["Công cụ", "Tool"], ["Tải từ", "Downloads from"]], [
    [["Python", "Python"], "pip, uv, Poetry", "PyPI"],
    [["Python, khoa học dữ liệu", "Python for data science"], "conda", ["Kho của Anaconda, conda-forge", "Anaconda's own store, conda-forge"]],
    [["JavaScript, TypeScript", "JavaScript, TypeScript"], "npm, pnpm, Yarn, Bun", "npm registry"],
    [["Java, Kotlin, Scala", "Java, Kotlin, Scala"], ["Maven, Gradle. Scala còn có sbt", "Maven, Gradle. Scala also has sbt"], ["Maven Central. Thư viện Android ở kho riêng của Google", "Maven Central. Android libraries are in Google's own store"]],
    [["Rust", "Rust"], ["Cargo, đi kèm Rust", "Cargo, included with Rust"], "crates.io"],
    [["Go", "Go"], ["`go get`, có sẵn trong Go", "`go get`, built into Go"], ["Thẳng từ repo chứa code, thường qua proxy.golang.org", "Straight from the code's repo, usually through proxy.golang.org"]],
    [["PHP", "PHP"], "Composer", "Packagist"],
    [["C#, F#", "C#, F#"], ["NuGet, qua lệnh `dotnet`", "NuGet, through the `dotnet` command"], "nuget.org"],
    [["Ruby", "Ruby"], ["Bundler, lệnh `gem`", "Bundler, the `gem` command"], "RubyGems.org"],
    [["Swift", "Swift"], "Swift Package Manager", ["Thẳng từ repo Git của thư viện", "Straight from the library's Git repo"]],
    [["Dart, Flutter", "Dart, Flutter"], ["`dart pub`, `flutter pub`, có sẵn", "`dart pub`, `flutter pub`, built in"], "pub.dev"],
    [["C, C++", "C, C++"], ["vcpkg, Conan, hoặc gói của hệ điều hành", "vcpkg, Conan or the operating system's packages"], ["Conan có ConanCenter. vcpkg tải mã nguồn về rồi build", "Conan has ConanCenter. vcpkg downloads source code and builds it"]],
    [["Elixir, Erlang", "Elixir, Erlang"], "Mix, Rebar3", "Hex"],
    [["Perl, Lua, R", "Perl, Lua, R"], ["`cpan`, `luarocks`, `install.packages()`", "`cpan`, `luarocks`, `install.packages()`"], ["CPAN, LuaRocks, CRAN", "CPAN, LuaRocks, CRAN"]]
  ]]]
];
const JS_FILES = ["Các đuôi file của JavaScript, TypeScript", "JavaScript and TypeScript file extensions", [
  [".js","File JavaScript thường. Trong Node.js, package.json có \"type\": \"module\" thì file được đọc theo ES module.","An ordinary JavaScript file. In Node.js, \"type\": \"module\" in package.json makes it an ES module."],
  [".mjs","Luôn là ES module, kiểu dùng import và export.","Always an ES module, the kind that uses import and export."],
  [".cjs","Luôn là CommonJS, kiểu cũ của Node.js, dùng require và module.exports.","Always CommonJS, the older Node.js style with require and module.exports."],
  [".jsx","JavaScript có cú pháp giao diện JSX, hay gặp trong React. Phải build mới chạy được.","JavaScript with JSX markup, common in React. It needs a build step to run."],
  [".ts, .tsx, .mts, .cts","Bản TypeScript của .js, .jsx, .mjs, .cjs.","The TypeScript versions of .js, .jsx, .mjs and .cjs."],
  [".d.ts","Chỉ chứa khai báo kiểu, không có code chạy.","Type declarations only, with no code to run."],
  [".test.js, .config.js, .user.js","Vẫn là file .js. Phần giữa là tên đặt theo quy ước để công cụ nhận ra: file test, file cấu hình, script cho Tampermonkey.","Still .js files. The middle part is a naming convention that tools look for: tests, settings, Tampermonkey scripts."],
  ["Vì sao nhiều vậy","JavaScript ra đời không có cách chia file thành module. Node.js dùng CommonJS trước, năm 2015 chuẩn ES module mới có, nên cần đuôi để phân biệt. JSX và TypeScript là cú pháp thêm vào sau.","JavaScript began with no way to split code into modules. Node.js adopted CommonJS first and the ES module standard came in 2015, so extensions tell them apart. JSX and TypeScript are syntax added later."]
]];
const PY_FILES = ["Các đuôi file của Python", "Python file extensions", [
  [".py","Gần như mọi file Python. Cách import có sẵn từ đầu nên không cần đuôi riêng cho module.","Nearly every Python file. Imports were there from the start, so modules need no extension of their own."],
  [".pyw","Chạy trên Windows mà không hiện cửa sổ dòng lệnh, dùng cho app có giao diện.","Runs on Windows without a console window, for apps with an interface."],
  [".pyi","Chỉ chứa khai báo kiểu, giống .d.ts của TypeScript.","Type declarations only, like .d.ts in TypeScript."],
  [".pyc","Bytecode Python tự tạo trong thư mục __pycache__ để lần sau import nhanh hơn. Không cần sửa, không đưa lên Git.","Bytecode Python writes to __pycache__ so later imports are faster. Leave it alone and keep it out of Git."],
  [".ipynb","Notebook của Jupyter: code, kết quả và ghi chú trong một file.","A Jupyter notebook: code, results and notes in one file."]
]];
const TABLES = {
  "windows-terminal": [SHELLS], pwsh: [SHELLS],
  "arduino": [["Chọn board nào", "Choosing a board", [
    ["Arduino UNO", "Học từ đầu, cắm thử cảm biến, không cần mạng.", "Starting out, trying sensors, no network needed."],
    ["ESP32", "Cần Wi-Fi hoặc Bluetooth, chạy pin.", "Wi-Fi or Bluetooth, running on battery."],
    ["Raspberry Pi Pico", "Rẻ, hợp với MicroPython, không chạy Linux.", "Cheap and good with MicroPython; doesn't run Linux."],
    ["STM32 Nucleo", "Muốn đi làm nghề nhúng, làm sản phẩm.", "Aiming at embedded work or real products."],
    ["Raspberry Pi 5", "Cần Linux, màn hình, camera, nhiều chương trình.", "Linux, a screen, cameras, many programs."],
    ["NVIDIA Jetson", "Cần chạy model AI nhìn hình ngay tại chỗ.", "Running vision AI on the device."]
  ]], ["Vi điều khiển khác máy tính nhỏ", "Microcontroller or small computer", [
    ["Vi điều khiển", "Một chương trình, bật là chạy, rất ít điện: Arduino, ESP32, STM32, Pico.", "One program, starts instantly, very little power: Arduino, ESP32, STM32, Pico."],
    ["Máy tính nhỏ", "Chạy Linux, nhiều chương trình, phải tắt đúng cách: Raspberry Pi, Jetson.", "Runs Linux and many programs and must be shut down properly: Raspberry Pi, Jetson."]
  ]]],
  "burpsuite": [["Ngành bảo mật chia thế nào", "How the security field is divided", [
    ["An toàn thông tin", "Khái niệm rộng nhất: giữ thông tin bí mật, đúng và luôn dùng được, kể cả giấy tờ.", "The widest idea: keeping information secret, correct and available, paper included."],
    ["An ninh mạng", "Phần lo cho hệ thống, mạng và dữ liệu số. Ngoài đời hai tên hay dùng lẫn.", "The part covering systems, networks and digital data. People often mix the two names."],
    ["NIST CSF 2.0", "Chia theo việc: quản trị, nhận diện, bảo vệ, phát hiện, ứng phó, khôi phục.", "Divides by activity: Govern, Identify, Protect, Detect, Respond, Recover."],
    ["CISSP", "Chứng chỉ của ISC2, chia 8 mảng: quản lý rủi ro, tài sản, kiến trúc, mạng, danh tính và quyền, kiểm thử, vận hành, phát triển phần mềm.", "An ISC2 certificate with 8 domains: risk management, assets, architecture, networks, identity and access, testing, operations, software development."]
  ]], ["Các vai hay gặp", "Common roles", [
    ["Mũ trắng", "Thử tấn công khi được phép rồi báo để sửa.", "Attacks with permission and reports what to fix."],
    ["Mũ đen", "Tấn công trái phép để trục lợi hoặc phá.", "Attacks illegally for profit or damage."],
    ["Red team", "Đóng vai kẻ tấn công để thử cả tổ chức.", "Plays the attacker to test a whole organisation."],
    ["Blue team", "Canh gác, phát hiện và ứng phó.", "Watches, detects and responds."],
    ["Bug bounty", "Công ty trả thưởng cho người báo lỗ hổng theo luật họ đặt ra.", "Companies pay people who report holes under published rules."]
  ]]],
  "zap": [["OWASP Top 10 bản 2025", "OWASP Top 10, 2025 edition", [
    ["A01 Broken Access Control", "Xem hoặc sửa được thứ không thuộc quyền mình.", "Reading or changing things you have no right to."],
    ["A02 Security Misconfiguration", "Để mặc định, mở thừa, quên tắt chế độ debug.", "Defaults left on, too much exposed, debug mode forgotten."],
    ["A03 Software Supply Chain Failures", "Thư viện, công cụ build bị lỗi hoặc bị cài mã độc.", "Libraries or build tools that are flawed or poisoned."],
    ["A04 Cryptographic Failures", "Không mã hóa, hoặc dùng cách cũ như MD5.", "No encryption, or outdated methods such as MD5."],
    ["A05 Injection", "Dữ liệu người dùng chạy thành lệnh: SQL injection, XSS.", "User data that runs as commands: SQL injection, XSS."],
    ["A06 Insecure Design", "Sai từ lúc thiết kế, code đúng cũng không cứu được.", "Wrong by design, so correct code can't save it."],
    ["A07 Authentication Failures", "Đăng nhập yếu, cho đoán mật khẩu thoải mái.", "Weak sign-in that allows endless guessing."],
    ["A08 Software or Data Integrity Failures", "Tin bản cập nhật hoặc dữ liệu mà không kiểm tra nguồn.", "Trusting updates or data without checking the source."],
    ["A09 Security Logging and Alerting Failures", "Bị tấn công mà không có log, không ai được báo.", "Attacks leave no log and alert no one."],
    ["A10 Mishandling of Exceptional Conditions", "Gặp lỗi thì mở toang hoặc lộ thông tin.", "Errors that leave things open or reveal details."]
  ]]],
  "openrouter": [["Các nơi bán API chạy nhiều model", "Services that sell one API for many models", [
    ["OpenRouter", "Cổng trung gian: một khóa API, chuyển request tới nhiều hãng và so giá.", "A gateway: one API key, requests passed to many providers, prices compared."],
    ["Together AI, Fireworks AI, DeepInfra", "Tự chạy model mở trên GPU của họ, có cả tinh chỉnh model.", "Run open models on their own GPUs and offer fine-tuning."],
    ["Groq, Cerebras", "Chip tự làm, mạnh về tốc độ trả lời. Groq khác Grok của xAI.", "Their own chips, known for fast replies. Groq is not xAI's Grok."],
    ["Replicate", "Mạnh về model ảnh, video, âm thanh, trả theo lượt chạy.", "Strong on image, video and audio models, paid per run."],
    ["Venice", "Thiên về riêng tư. Có 11 mục GLM, chỉ 2 mục gắn nhãn Unrestricted (ít từ chối hơn).", "Focused on privacy. Lists 11 GLM entries; only 2 are labelled Unrestricted, meaning they refuse less."],
    ["Hugging Face Inference Providers", "Gọi nhiều nhà cung cấp qua tài khoản Hugging Face.", "Reach many providers through a Hugging Face account."],
    ["Amazon Bedrock, Google Cloud, Microsoft Foundry", "Nhiều model trong cloud lớn, tiện khi công ty đã dùng cloud đó.", "Many models inside a big cloud, handy if your company already uses it."],
    ["Khi chọn", "So giá, tốc độ, nơi đặt máy và việc họ có lưu câu hỏi của bạn không. Model bị gỡ bớt từ chối thì app của bạn phải tự lo phần kiểm duyệt.", "Compare price, speed, location and whether your prompts are stored. With a model that refuses less, moderation becomes your app's job."]
  ]]],
  aistudio: [["Các loại model thử được", "Models you can try", [
    ["Gemini", "Hỏi đáp, viết code, đọc ảnh và tài liệu: Carbon, Neon, Helium, Hydrogen.", "Chat, code, reading images and documents: Carbon, Neon, Helium, Hydrogen."],
    ["Live", "Nói chuyện và dịch trực tiếp bằng giọng nói: Gemini Live 1, Gemini 4 Live Translate.", "Real-time voice conversation and translation: Gemini Live 1, Gemini 4 Live Translate."],
    ["Ảnh", "Tạo và sửa ảnh: các bản Nano Banana.", "Making and editing images: the Nano Banana models."],
    ["Video", "Tạo và sửa video ngắn có tiếng: Gemini Omni Flash.", "Making and editing short videos with sound: Gemini Omni Flash."],
    ["Âm thanh", "Đọc văn bản thành giọng nói (Gemini TTS) và chép lời thành chữ (Gemini Transcribe).", "Text to speech (Gemini TTS) and speech to text (Gemini Transcribe)."],
    ["Nhạc", "Tạo bài hát từ mô tả: Lyria.", "Making songs from a description: Lyria."],
    ["Agent", "Tự làm việc nhiều bước: Antigravity Agent, Deep Research.", "Multi-step work on their own: Antigravity Agent, Deep Research."],
    ["Gemma", "Dòng open-weight, tải về chạy trên máy được.", "The open-weight family you can also download and run."],
    ["Imagen, Veo", "Model ảnh và video đời trước. Trên Gemini API, Imagen 4 đóng 17/08/2026, Veo 3.1 đóng 22/10/2026. Nay thay bằng Nano Banana và Omni Flash.", "The earlier image and video models. On the Gemini API, Imagen 4 closed on 17 Aug 2026 and Veo 3.1 on 22 Oct 2026. Nano Banana and Omni Flash replace them."]
  ]], ["Trang tương tự của hãng khác", "Similar pages from other makers", [
    ["Claude Console", "Trang của Anthropic: thử prompt, lấy key cho Claude API.", "Anthropic's page: try prompts and get keys for the Claude API."],
    ["OpenAI Platform", "Có Playground để thử model GPT, lấy key cho OpenAI API.", "Has a Playground for GPT models, and keys for the OpenAI API."],
    ["xAI Console", "Lấy key và thử model Grok.", "Keys and a place to try Grok models."]
  ]]],
  // Theo code.claude.com/docs và learn.chatgpt.com, tháng 1/2027.
  "claude-code": [["Claude Code chạy ở đâu", "Where Claude Code runs", [
    ["Terminal, VS Code, JetBrains", "Trên máy bạn. Thấy thư mục đang mở, kể cả phần chưa commit, và dùng được công cụ đã cài.", "On your machine. It sees the open folder, uncommitted work included, and uses the tools you have installed."],
    ["Claude Desktop", "Chọn Local thì chạy trên máy bạn, chọn Cloud thì chạy trên máy ảo, hoặc nối máy khác qua SSH.", "Choose Local to run on your machine, Cloud for a virtual machine, or connect to another machine over SSH."],
    ["Web, claude.ai/code", "Trên máy ảo cloud, lấy code từ GitHub. Không thấy file chỉ có trên máy bạn. Tắt máy thì việc vẫn chạy tiếp.", "On a cloud virtual machine, with code from GitHub. It can't see files that exist only on your machine. Work continues after you shut down."],
    ["App điện thoại", "Giao và theo dõi phiên cloud, hoặc điều khiển phiên trên máy bạn bằng Remote Control.", "Starts and follows cloud sessions, or steers a session on your machine through Remote Control."],
    ["Remote Control", "Mở trên web hay điện thoại nhưng code vẫn chạy ở máy bạn, nên máy phải bật.", "Opened from the web or a phone, yet the code still runs on your machine, which must stay on."],
    ["Mang việc qua lại", "Gõ claude --cloud kèm lời giao việc để mở phiên mới trên cloud. Muốn kéo phiên cloud về terminal thì gõ claude --teleport.", "Type claude --cloud with a task to start a new session in the cloud. To bring a cloud session into your terminal, type claude --teleport."]
  ]], AGENT_RULES],
  codex: [["Codex chạy ở đâu", "Where Codex runs", [
    ["Codex CLI, extension IDE", "Trên máy bạn, trong thư mục đang mở, có sandbox giới hạn quyền.", "On your machine, in the open folder, with a sandbox limiting what it may touch."],
    ["App ChatGPT trên máy tính", "Chọn Codex rồi chọn nơi làm việc: thư mục trên máy, hoặc Cloud.", "Choose Codex, then where to work: a folder on your machine, or Cloud."],
    ["Codex Cloud trên web, điện thoại", "Trong môi trường riêng trên cloud, lấy repo từ GitHub hoặc GitLab. Không thấy file chỉ có trên máy bạn. Máy tắt thì việc vẫn chạy tiếp.", "In its own cloud environment, with repos from GitHub or GitLab. It can't see files that exist only on your machine. Work continues while your computer is off."],
    ["Nên chọn", "Cần file, database hay app trên máy thì chạy local. Việc dài, chạy nhiều việc một lúc thì đưa lên cloud.", "Run locally when you need files, a database or apps on your machine. Use the cloud for long tasks or several at once."]
  ]], AGENT_RULES],
  // Giấy phép lấy theo trang model trên Hugging Face, phần còn lại theo trang của hãng, tháng 1/2027.
  comfyui: [["Model tạo ảnh, video tải về chạy trên máy được", "Image and video models you can run yourself", [
    ["FLUX", "Ảnh. Của Black Forest Labs. FLUX.2 klein 4B giấy phép Apache-2.0; bản dev và klein 9B không cho dùng thương mại nếu chưa mua phép. Cũng có API.", "Images, by Black Forest Labs. FLUX.2 klein 4B is Apache-2.0; dev and klein 9B need a paid licence for commercial use. Also has an API."],
    ["Qwen-Image, Z-Image", "Ảnh. Của Alibaba. Qwen-Image-2512 và Z-Image Turbo dùng Apache-2.0, bán sản phẩm được.", "Images, by Alibaba. Qwen-Image-2512 and Z-Image Turbo are Apache-2.0, so commercial use is fine."],
    ["Stable Diffusion", "Ảnh. Của Stability AI, đời cũ nhưng nhiều LoRA, hướng dẫn nhất. SDXL vẫn được dùng rộng rãi.", "Images, by Stability AI. Older, but with the most LoRAs and tutorials. SDXL is still widely used."],
    ["Wan", "Video. Của Alibaba. Wan 2.2 dùng Apache-2.0, bản 5B nhẹ hơn nên hợp máy cá nhân.", "Video, by Alibaba. Wan 2.2 is Apache-2.0, and its 5B version is light enough to suit personal machines."],
    ["LTX", "Video kèm tiếng. Của Lightricks. Có giấy phép riêng, công ty doanh thu lớn phải trả phí. Cũng có API.", "Video with sound, by Lightricks. It has its own licence, and companies with large revenue must pay. Also has an API."],
    ["MiniMax H3", "Video kèm tiếng. Của MiniMax, hãng làm Hailuo. Giấy phép riêng, đọc trước khi dùng để bán. Cũng có API.", "Video with sound, by MiniMax, the maker of Hailuo. It has its own licence; read it before commercial use. Also has an API."]
  ]], ["Model tạo ảnh, video chỉ dùng online", "Image and video models that are online only", [
    ["Kling", "Video kèm tiếng, mạnh về người và chuyển động. Của Kuaishou. Bản 4.0 mở cho mọi người từ 15/10/2026, làm đoạn 3 đến 30 giây. Có API.", "Video with sound, strong on people and movement, by Kuaishou. Version 4.0 opened to everyone on 15 Oct 2026 and makes clips of 3 to 30 seconds. Has an API."],
    ["Seedance", "Video. Của ByteDance, công ty làm TikTok. Có API trên BytePlus ModelArk.", "Video, by ByteDance, the company behind TikTok. Has an API on BytePlus ModelArk."],
    ["Runway", "Video, có cả công cụ sửa phim. Có API.", "Video, with film editing tools as well. Has an API."],
    ["Nano Banana, Omni Flash", "Của Google: Nano Banana làm ảnh, Omni Flash làm video kèm tiếng. Gọi qua Gemini API. Google Flow là web làm phim dùng các model này.", "By Google: Nano Banana makes images, Omni Flash makes video with sound. Called through the Gemini API. Google Flow is a film-making website built on these models."],
    ["GPT Image", "Ảnh. Của OpenAI. Có trong ChatGPT và OpenAI API.", "Images, by OpenAI. Available in ChatGPT and the OpenAI API."],
    ["Midjourney", "Ảnh, nổi tiếng về phong cách nghệ thuật, có thêm video ngắn. Chưa thấy API chính thức mở rộng rãi.", "Images known for their artistic style, plus short videos. No widely available official API found."],
    ["Sora", "Video. Của OpenAI. API của Sora 2 đóng 24/09/2026.", "Video, by OpenAI. The Sora 2 API closed on 24 Sep 2026."]
  ]]],
  // Đời model AI, kể cả bản đã đóng: ngày lấy theo trang của từng hãng, tháng 12/2026.
  "claude-api": [["Các đời model", "Model generations", [
    ["Claude 3, 3.5 Haiku", "3.5 Haiku đóng 19/02/2026, 3 Haiku đóng 20/04/2026. Thay bằng dòng Haiku mới.", "3.5 Haiku closed on 19 Feb 2026, 3 Haiku on 20 Apr 2026. Use the current Haiku instead."],
    ["Claude 3.7 Sonnet", "Ra 02/2025, đóng 19/02/2026.", "Out Feb 2025, closed on 19 Feb 2026."],
    ["Sonnet 4, Opus 4", "Ra 05/2025, đóng 15/06/2026.", "Out May 2025, closed on 15 Jun 2026."],
    ["Opus 4.1", "Ra 08/2025, đóng 05/08/2026.", "Out Aug 2025, closed on 5 Aug 2026."],
    ["Sonnet 4.5", "Ra 09/2025, đóng 30/11/2026. Anthropic khuyên chuyển sang Sonnet 5.6.", "Out Sep 2025, closed on 30 Nov 2026. Anthropic suggests Sonnet 5.6."],
    ["Opus 4.5", "Sắp đóng, 22/01/2027. Chuyển sang Opus 5.6 hoặc 5.5.", "Closing on 22 Jan 2027. Move to Opus 5.6 or 5.5."],
    ["Các bản vẫn gọi được", "Opus 4.6 đến 5.5, Sonnet 4.6 đến 5.5, Haiku 4.5, Fable 5 và 5.1.", "Opus 4.6 to 5.5, Sonnet 4.6 to 5.5, Haiku 4.5, Fable 5 and 5.1."]
  ]]],
  "openai-api": [["Các đời model", "Model generations", [
    ["GPT-3.5 Turbo, GPT-4", "GPT-3.5 Turbo, GPT-4 và GPT-4 Turbo đóng 23/10/2026. Rất nhiều bài hướng dẫn cũ còn dùng các tên này.", "GPT-3.5 Turbo, GPT-4 and GPT-4 Turbo closed on 23 Oct 2026. Many older tutorials still use these names."],
    ["GPT-4.5 preview", "Đóng 14/07/2025.", "Closed on 14 Jul 2025."],
    ["o1, o3, o4-mini", "o1, o3-mini và o4-mini đóng 23/10/2026, o3 đóng 11/12/2026.", "o1, o3-mini and o4-mini closed on 23 Oct 2026, o3 on 11 Dec 2026."],
    ["GPT-5", "Ra 08/2025, đóng 11/12/2026, cùng các bản mini, nano và pro.", "Out Aug 2025, closed on 11 Dec 2026 along with mini, nano and pro."],
    ["DALL-E, Sora 2", "DALL-E 2 và 3 đóng 12/05/2026, Sora 2 trên API đóng 24/09/2026.", "DALL-E 2 and 3 closed on 12 May 2026, Sora 2 on the API on 24 Sep 2026."],
    ["GPT-4o, GPT-4.1", "Sắp đóng, 14/01/2027. Chuyển sang GPT-6 Luna.", "Closing on 14 Jan 2027. Move to GPT-6 Luna."],
    ["GPT-5.1", "Sắp đóng, 01/04/2027. Chuyển sang GPT-6.2 Sol.", "Closing on 1 Apr 2027. Move to GPT-6.2 Sol."],
    ["Các bản vẫn gọi được", "GPT-5.2, 5.4, 5.5, 5.6 và các bản GPT-6 trước đó.", "GPT-5.2, 5.4, 5.5, 5.6 and the earlier GPT-6 versions."]
  ]]],
  "gemini-api": [["Các đời model", "Model generations", [
    ["Gemini 1.5", "Bản Pro và Flash đóng 09/2025.", "Pro and Flash closed in Sep 2025."],
    ["Gemini 2.0 Flash", "Ra 02/2025, đóng 01/06/2026.", "Out Feb 2025, closed on 1 Jun 2026."],
    ["Gemini 2.5 Pro, Flash", "Ra 06/2025. Từ 01/12/2026, lời gọi 2.5 Pro tự chuyển sang 3.8 Flash, 2.5 Flash sang 3.5 Flash-Lite.", "Out Jun 2025. Since 1 Dec 2026, calls to 2.5 Pro go to 3.8 Flash and 2.5 Flash to 3.5 Flash-Lite."],
    ["Gemini 3.5, 3.7 Flash", "Ra 05 và 08/2026. Lời gọi tự chuyển sang 3.6 Flash và 3.8 Flash.", "Out May and Aug 2026. Calls now go to 3.6 Flash and 3.8 Flash."],
    ["Gemini 4 Argon", "Ra 13/10/2026, ngừng 15/12/2026. Lời gọi từ dự án cũ tự chuyển sang Carbon, dự án mới không gọi được.", "Out 13 Oct 2026, retired 15 Dec 2026. Calls from existing projects go to Carbon, new projects can't use it."],
    ["Các bản vẫn gọi được", "3.6 Flash, 3.8 Flash và 4 Hydrogen, ngoài các bản trong bài học.", "3.6 Flash, 3.8 Flash and 4 Hydrogen, besides those in the lesson."]
  ]]],
  "grok-api": [["Các đời model", "Model generations", [
    ["Grok 2", "Có trên API từ 12/2024.", "On the API from Dec 2024."],
    ["Grok 3", "Lên API 04/2025.", "On the API from Apr 2025."],
    ["Grok 4, 4.1 Fast", "Ra 07/2025 và 11/2025.", "Out Jul 2025 and Nov 2025."],
    ["Grok 4.20", "Ra 03/2026, vẫn gọi được.", "Out Mar 2026, still available."],
    ["Grok 4.3 đến 4.6", "Vẫn gọi được. 4.5 ra 07/2026, 4.6 ra 08/2026.", "Still available. 4.5 came out in Jul 2026, 4.6 in Aug 2026."],
    ["Grok Build 0.1", "Model chuyên code, đóng 19/11/2026.", "A coding model, closed on 19 Nov 2026."]
  ]]],
  "deepseek": [["Các đời model", "Model generations", [
    ["DeepSeek-V2", "2024. Đời đầu dùng kiến trúc MoE cỡ lớn.", "2024. The first large MoE generation."],
    ["DeepSeek-V3", "12/2024.", "Dec 2024."],
    ["DeepSeek-R1", "01/2025. Model suy luận làm DeepSeek nổi tiếng khắp thế giới.", "Jan 2025. The reasoning model that made DeepSeek famous worldwide."],
    ["V3.1, V3.2", "08/2025 và 12/2025. Gộp hai kiểu trả lời ngay và suy nghĩ trước vào một model.", "Aug and Dec 2025. One model for both quick answers and thinking first."],
    ["V4 Pro, V4 Flash", "04/2026.", "Apr 2026."],
    ["V4.1 Flash", "09/2026, cập nhật 12/2026. Đọc được ảnh.", "Sep 2026, updated Dec 2026. Reads images."]
  ]]],
  "qwen": [["Các đời model", "Model generations", [
    ["Qwen", "08/2023, đời đầu.", "Aug 2023, the first generation."],
    ["Qwen2, Qwen2.5", "06/2024 và 09/2024. Qwen2.5 còn gặp nhiều trong bài hướng dẫn fine-tune.", "Jun and Sep 2024. Qwen2.5 still shows up in many fine-tuning tutorials."],
    ["Qwen3", "04/2025.", "Apr 2025."],
    ["Qwen3.5, 3.6, 3.8", "02, 04 và 08/2026.", "Feb, Apr and Aug 2026."],
    ["Qwen4", "12/2026, mới nhất.", "Dec 2026, the newest."]
  ]]],
  "gemma": [["Các đời model", "Model generations", [
    ["Gemma", "02/2024, đời đầu.", "Feb 2024, the first generation."],
    ["Gemma 2", "06/2024.", "Jun 2024."],
    ["Gemma 3", "03/2025. Bắt đầu đọc được ảnh. Dùng giấy phép riêng của Google.", "Mar 2025. The first to read images. Under Google's own licence."],
    ["Gemma 4", "2026. Đổi sang giấy phép Apache-2.0.", "2026. Moved to the Apache-2.0 licence."]
  ]]],
  chrome: [BROWSERS([
    ["Chrome", "Của Google, nhiều người dùng nhất.", "Google's own, the most used."],
    ["Edge", "Của Microsoft, có sẵn trong Windows.", "Microsoft's, built into Windows."],
    ["Brave", "Chặn quảng cáo và tracker mặc định.", "Blocks ads and trackers by default."],
    ["Opera, Opera GX", "Có VPN và thanh bên gắn sẵn. GX là bản cho người chơi game.", "Built-in VPN and sidebar. GX is the version for gamers."],
    ["Vivaldi", "Tùy chỉnh giao diện rất sâu.", "Deeply customisable interface."],
    ["Cốc Cốc", "Của Việt Nam, tự thêm dấu khi gõ.", "Vietnamese, adds tone marks as you type."],
    ["Comet", "Của Perplexity, có AI thao tác trên trang thay bạn.", "By Perplexity, with AI that operates pages for you."],
    ["Samsung Browser", "Tên cũ là Samsung Internet, có sẵn trên điện thoại Samsung. Từ 2026 có bản Windows.", "Formerly Samsung Internet, preinstalled on Samsung phones. On Windows since 2026."],
    ["Và nhiều trình duyệt khác", "Cùng một nhân nên trang web hiện gần như nhau, thử trên một cái là đủ cho phần lớn trường hợp.", "They share one engine, so pages look almost the same. Testing one of them covers most cases."]
  ]), ENGINES],
  safari: [BROWSERS([
    ["Safari", "Của Apple, có sẵn trên iPhone, iPad, Mac.", "Apple's own, built into iPhone, iPad and Mac."],
    ["Chrome, Firefox, Edge trên iPhone", "Cùng tên với bản máy tính nhưng bên trong là WebKit.", "The same names as on desktop, but WebKit inside."],
    ["GNOME Web", "Trình duyệt của môi trường GNOME trên Linux, dùng bản WebKitGTK.", "The GNOME desktop's browser on Linux, using WebKitGTK."],
    ["Orion", "Của Kagi, cho Mac và iPhone.", "By Kagi, for Mac and iPhone."]
  ]), ENGINES],
  firefox: [BROWSERS([
    ["Firefox", "Của Mozilla, có trên Windows, macOS, Linux, Android.", "Mozilla's own, on Windows, macOS, Linux and Android."],
    ["Tor Browser", "Firefox chỉnh lại để ẩn danh, đi qua mạng Tor.", "A modified Firefox for anonymity over the Tor network."],
    ["LibreWolf", "Firefox bỏ phần gửi dữ liệu, siết chặt riêng tư.", "Firefox without telemetry and with stricter privacy."],
    ["Zen Browser", "Tab dọc, chia màn hình, giao diện mới trên nền Firefox.", "Vertical tabs, split view and a new interface on top of Firefox."]
  ]), ENGINES],
  javascript: [
    ["Engine và runtime", "Engines and runtimes", [
      ["V8", "Engine của Google, viết bằng C++. Chạy trong Chrome, Edge, Node.js, Deno.", "Google's engine, written in C++. Runs in Chrome, Edge, Node.js and Deno."],
      ["SpiderMonkey", "Engine của Firefox, là engine JavaScript đầu tiên.", "Firefox's engine, and the first JavaScript engine ever."],
      ["JavaScriptCore", "Engine của Safari, Bun cũng dùng.", "Safari's engine, also used by Bun."],
      ["Node.js, Deno, Bun", "Runtime: engine cộng thêm API về file, mạng, process để chạy ngoài trình duyệt.", "Runtimes: an engine plus file, network and process APIs for running outside the browser."],
      ["ECMAScript", "Tên bản đặc tả ngôn ngữ, ra bản mới mỗi năm (ES2015 còn gọi là ES6). JavaScript là hiện thực của nó.", "The language specification, updated yearly (ES2015 is also called ES6). JavaScript implements it."]
    ]],
    ["Hệ sinh thái theo việc cần làm", "Ecosystem by task", [
      ["Giao diện web", "React, Vue, Svelte, Angular, SolidJS. Có render phía server thì Next.js, Nuxt.", "React, Vue, Svelte, Angular and SolidJS. For server rendering, Next.js and Nuxt."],
      ["Server, API", "Express, Fastify, Hono cho API gọn. NestJS cho dự án lớn có cấu trúc.", "Express, Fastify and Hono for lean APIs. NestJS for large structured projects."],
      ["Database", "Prisma, Drizzle làm ORM có kiểu.", "Prisma and Drizzle as typed ORMs."],
      ["App", "React Native cho điện thoại, Electron và Tauri cho máy tính.", "React Native for phones, Electron and Tauri for desktops."],
      ["Đồ họa, game", "Three.js cho 3D, D3.js cho biểu đồ, Phaser cho game 2D.", "Three.js for 3D, D3.js for charts, Phaser for 2D games."],
      ["Build, chất lượng code", "Vite để build, Vitest và Playwright để test, ESLint hoặc Biome để lint.", "Vite to build, Vitest and Playwright to test, ESLint or Biome to lint."]
    ]]
  ],
  typescript: [
    ["Công cụ xử lý TypeScript", "Tools that handle TypeScript", [
      ["tsc", "Compiler chính thức, vừa kiểm tra kiểu vừa xuất JavaScript. Từ bản 7 viết bằng Go.", "The official compiler: checks types and emits JavaScript. Written in Go since version 7."],
      ["esbuild, SWC, Oxc", "Chỉ xóa kiểu và chuyển đổi cú pháp, không kiểm tra kiểu. Các bundler dùng chúng bên dưới.", "Only strip types and transform syntax, with no checking. Bundlers use them underneath."],
      ["Node.js, Bun, Deno", "Chạy thẳng file .ts, không cần bước build.", "Run .ts files directly with no build step."],
      ["Zod, Valibot", "Kiểm tra dữ liệu lúc chạy và suy ra kiểu từ schema.", "Validate data at runtime and infer types from the schema."],
      ["typescript-eslint", "Luật lint dựa trên kiểu, ví dụ phát hiện promise quên await.", "Lint rules that use types, such as finding promises that are never awaited."]
    ]],
    ["Hệ sinh thái theo việc cần làm", "Ecosystem by task", [
      ["Dùng chung với JavaScript", "Mọi thư viện npm đều dùng được. Thư viện không kèm kiểu thì cài thêm gói @types.", "Every npm library works. If one ships no types, install its @types package."],
      ["Giao diện web", "Angular viết hẳn bằng TypeScript. React, Vue, Svelte, Next.js đều hỗ trợ sẵn.", "Angular is written in TypeScript. React, Vue, Svelte and Next.js all support it out of the box."],
      ["Server, API", "NestJS cho dự án lớn, Hono và Fastify cho API gọn, tRPC để client và server dùng chung kiểu.", "NestJS for large projects, Hono and Fastify for small APIs, tRPC to share types between client and server."],
      ["Database", "Prisma, Drizzle, Kysely: câu truy vấn có kiểu, sai tên cột là báo lỗi ngay.", "Prisma, Drizzle, Kysely: typed queries that flag a wrong column name at once."]
    ]]
  ],
  python: [
    ["Các bản hiện thực của Python", "Python implementations", [
      ["CPython", "Bản mặc định, viết bằng C. Khi nói cài Python là cài bản này. Hầu hết thư viện như NumPy, PyTorch được làm cho nó.", "The default, written in C. Installing Python means installing this. Most libraries such as NumPy and PyTorch target it."],
      ["PyPy", "Viết bằng RPython, một tập con bị giới hạn của Python, có JIT. Nhanh hơn CPython ở vòng lặp thuần Python chạy lâu, nhưng kém tương thích với extension viết bằng C.", "Written in RPython, a restricted subset of Python, with a JIT. Faster than CPython on long-running pure Python loops, but less compatible with C extensions."],
      ["MicroPython", "Bản rút gọn chạy trên vi điều khiển như ESP32, Raspberry Pi Pico.", "A trimmed version for microcontrollers such as the ESP32 and Raspberry Pi Pico."],
      ["Cython", "Không phải bản hiện thực mà là compiler: dịch code gần giống Python, có thêm kiểu, sang C để làm extension cho CPython.", "Not an implementation but a compiler: it turns Python-like code with added types into C, producing extensions for CPython."]
    ]],
    ["Hệ sinh thái theo việc cần làm", "Ecosystem by task", [
      ["Dữ liệu", "NumPy cho mảng số, SciPy cho thuật toán khoa học, pandas và Polars cho bảng, Jupyter để chạy từng ô.", "NumPy for numeric arrays, SciPy for scientific algorithms, pandas and Polars for tables, Jupyter for running cell by cell."],
      ["Biểu đồ", "Matplotlib là nền tảng, Seaborn cho biểu đồ thống kê, Plotly và Bokeh cho biểu đồ tương tác.", "Matplotlib is the base, Seaborn for statistical charts, Plotly and Bokeh for interactive ones."],
      ["Machine learning", "scikit-learn và XGBoost cho dữ liệu bảng. PyTorch, TensorFlow, Keras, JAX cho deep learning.", "scikit-learn and XGBoost for tabular data. PyTorch, TensorFlow, Keras and JAX for deep learning."],
      ["Dùng model có sẵn", "Hugging Face Transformers, Diffusers để tải model. vLLM, ONNX Runtime, TensorRT để chạy nhanh.", "Hugging Face Transformers and Diffusers to load models. vLLM, ONNX Runtime and TensorRT to serve them fast."],
      ["Web, API", "FastAPI cho API, Django cho web trọn bộ, Flask cho app nhỏ.", "FastAPI for APIs, Django for full websites, Flask for small apps."],
      ["Tự động hóa", "requests và httpx gọi HTTP, Playwright điều khiển trình duyệt, Typer viết CLI.", "requests and httpx for HTTP, Playwright for browsers, Typer for CLIs."],
      ["Chất lượng code", "pytest để test, Ruff để lint và format, mypy hoặc pyright để kiểm tra kiểu.", "pytest for tests, Ruff for linting and formatting, mypy or pyright for types."]
    ]]
  ],
  java: [
    ["JVM và bản phân phối", "JVMs and distributions", [
      ["OpenJDK", "Mã nguồn chính của Java. Hầu hết bản phân phối đều build từ đây.", "Java's main source code. Nearly every distribution is built from it."],
      ["Eclipse Temurin, Amazon Corretto", "Bản build OpenJDK miễn phí, vá lỗi dài hạn, hay dùng trên server và Docker.", "Free OpenJDK builds with long-term patches, common on servers and in Docker."],
      ["Oracle JDK", "Bản của Oracle, điều khoản dùng thương mại khác nhau theo phiên bản.", "Oracle's build, with commercial terms that vary by version."],
      ["GraalVM", "Biên dịch trước ra file chạy độc lập, khởi động rất nhanh, đổi lại phải khai báo reflection.", "Compiles ahead of time to a standalone executable that starts very fast, but reflection must be declared."]
    ]],
    ["Hệ sinh thái theo việc cần làm", "Ecosystem by task", [
      ["Web, API", "Spring Boot phổ biến nhất. Quarkus, Micronaut nhẹ và khởi động nhanh hơn.", "Spring Boot is the most common. Quarkus and Micronaut are lighter and start faster."],
      ["Database", "Hibernate/JPA làm ORM, jOOQ viết SQL có kiểu, Flyway và Liquibase quản lý migration.", "Hibernate/JPA as an ORM, jOOQ for typed SQL, Flyway and Liquibase for migrations."],
      ["Dữ liệu lớn, message", "Kafka, Spark, Flink, Elasticsearch đều chạy trên JVM.", "Kafka, Spark, Flink and Elasticsearch all run on the JVM."],
      ["Test", "JUnit, AssertJ, Mockito, Testcontainers.", "JUnit, AssertJ, Mockito and Testcontainers."],
      ["Build", "Maven, Gradle.", "Maven and Gradle."]
    ]]
  ],
  dotnet: [
    ["Các tên .NET dễ nhầm", "The confusing .NET names", [
      [".NET Framework", "Bản cũ, chỉ chạy trên Windows. Dừng ở 4.8.1, vẫn được vá lỗi nhưng không thêm tính năng.", "The old one, Windows only. It stops at 4.8.1: still patched, with no new features."],
      [".NET Core", "Tên của bản đa nền tảng từ 1.0 đến 3.1, năm 2016 đến 2019.", "The name of the cross-platform version from 1.0 to 3.1, 2016 to 2019."],
      [".NET 5 trở đi", "Chính là .NET Core đổi tên. Dự án mới dùng bản này.", "The same thing as .NET Core, renamed. New projects use this."],
      ["ASP.NET Core", "Framework làm web chạy trên .NET. Tên vẫn giữ chữ Core.", "The web framework on .NET. It kept the word Core."],
      [".NET MAUI", "Bộ làm app điện thoại và desktop bằng C#.", "A kit for phone and desktop apps in C#."],
      ["Mono", "Bản .NET mã nguồn mở làm riêng từ trước, Unity và Xamarin từng dựa vào.", "An earlier separate open-source .NET that Unity and Xamarin relied on."]
    ]]
  ],
  csharp: [
    ["Hệ sinh thái theo việc cần làm", "Ecosystem by task", [
      ["Web, API", "ASP.NET Core cho API, Blazor viết giao diện web bằng C#, SignalR cho thời gian thực.", "ASP.NET Core for APIs, Blazor for web interfaces in C#, SignalR for real time."],
      ["Database", "Entity Framework Core làm ORM, Dapper khi muốn tự viết SQL.", "Entity Framework Core as an ORM, Dapper when you write the SQL yourself."],
      ["Desktop, mobile", "WPF và WinUI cho Windows, .NET MAUI và Avalonia cho đa nền tảng.", "WPF and WinUI for Windows, .NET MAUI and Avalonia across platforms."],
      ["Game", "Unity, Godot bản .NET, MonoGame.", "Unity, the .NET build of Godot, and MonoGame."],
      ["Test", "xUnit, NUnit, NSubstitute để giả lập phụ thuộc.", "xUnit, NUnit, and NSubstitute for fakes."]
    ]]
  ],
  go: [
    ["Hệ sinh thái theo việc cần làm", "Ecosystem by task", [
      ["Web, API", "net/http có sẵn là đủ cho nhiều dự án. Gin, Echo, chi thêm router và middleware.", "The built-in net/http is enough for many projects. Gin, Echo and chi add routing and middleware."],
      ["Database", "pgx cho PostgreSQL, sqlc sinh code từ SQL, GORM làm ORM.", "pgx for PostgreSQL, sqlc to generate code from SQL, GORM as an ORM."],
      ["CLI", "Cobra để chia lệnh con, Bubble Tea làm giao diện trong terminal.", "Cobra for subcommands, Bubble Tea for terminal interfaces."],
      ["Hạ tầng", "Docker, Kubernetes, Terraform, Prometheus đều viết bằng Go.", "Docker, Kubernetes, Terraform and Prometheus are all written in Go."],
      ["Chất lượng code", "gofmt, go vet có sẵn; golangci-lint gom nhiều bộ kiểm tra.", "gofmt and go vet are built in; golangci-lint bundles many checkers."]
    ]]
  ],
  c: [
    ["Compiler", "Compilers", [
      ["GCC", "Có sẵn trên hầu hết Linux, hỗ trợ nhiều kiến trúc nhất.", "Present on most Linux systems, with the widest architecture support."],
      ["Clang", "Thông báo lỗi rõ, là nền của nhiều công cụ phân tích. Mặc định trên macOS.", "Clear error messages and the base of many analysis tools. The macOS default."],
      ["MSVC", "Của Microsoft, đi kèm Visual Studio, dùng cho Windows.", "Microsoft's compiler, shipped with Visual Studio for Windows."]
    ]],
    ["Hệ sinh thái theo việc cần làm", "Ecosystem by task", [
      ["Build, thư viện", "CMake, Meson, Make. vcpkg và Conan tải thư viện.", "CMake, Meson and Make. vcpkg and Conan fetch libraries."],
      ["Tìm lỗi", "GDB, LLDB, Valgrind, AddressSanitizer.", "GDB, LLDB, Valgrind and AddressSanitizer."],
      ["Nhúng", "Arduino, ESP-IDF, Zephyr, FreeRTOS.", "Arduino, ESP-IDF, Zephyr and FreeRTOS."],
      ["Thư viện hay gặp", "libcurl, OpenSSL, SQLite, SDL.", "libcurl, OpenSSL, SQLite and SDL."]
    ]]
  ],
  cpp: [
    ["Compiler", "Compilers", [
      ["GCC", "Theo sát chuẩn mới, mặc định trên Linux.", "Follows new standards closely and is the Linux default."],
      ["Clang", "Nền của clang-tidy, clang-format và clangd.", "The base of clang-tidy, clang-format and clangd."],
      ["MSVC", "Dùng cho Windows, đi kèm Visual Studio.", "Used for Windows and shipped with Visual Studio."]
    ]],
    ["Hệ sinh thái theo việc cần làm", "Ecosystem by task", [
      ["Game, đồ họa", "Unreal Engine, Godot, Vulkan, OpenGL, SDL.", "Unreal Engine, Godot, Vulkan, OpenGL and SDL."],
      ["Giao diện desktop", "Qt, wxWidgets, Dear ImGui cho công cụ nội bộ.", "Qt, wxWidgets, and Dear ImGui for internal tools."],
      ["AI, tính toán", "CUDA, LibTorch, Eigen, OpenCV.", "CUDA, LibTorch, Eigen and OpenCV."],
      ["Thư viện chung", "Boost, fmt, spdlog, nlohmann/json.", "Boost, fmt, spdlog and nlohmann/json."],
      ["Test", "GoogleTest, Catch2.", "GoogleTest and Catch2."]
    ]]
  ],
  rust: [
    ["Hệ sinh thái theo việc cần làm", "Ecosystem by task", [
      ["Web, API", "Axum, Actix Web. SQLx kiểm tra câu SQL lúc biên dịch.", "Axum and Actix Web. SQLx checks SQL at compile time."],
      ["Bất đồng bộ", "Tokio là runtime phổ biến nhất.", "Tokio is the most common runtime."],
      ["Dữ liệu", "serde chuyển đổi JSON và nhiều định dạng, Polars xử lý bảng, rayon chạy song song.", "serde for JSON and other formats, Polars for tables, rayon for parallelism."],
      ["CLI, desktop", "clap đọc tham số, Ratatui làm giao diện terminal, Tauri làm app desktop.", "clap for arguments, Ratatui for terminal interfaces, Tauri for desktop apps."],
      ["Lỗi", "anyhow cho ứng dụng, thiserror cho thư viện.", "anyhow for applications, thiserror for libraries."],
      ["WebAssembly", "wasm-bindgen nối Rust với JavaScript.", "wasm-bindgen connects Rust and JavaScript."]
    ]]
  ],
  assembly: [
    LOWLEVEL,
    ["Các bộ lệnh phổ biến", "Common instruction sets", [
      ["x86-64", "Của Intel và AMD. Phần lớn máy tính Windows, máy chủ, PlayStation, Xbox.", "By Intel and AMD. Most Windows PCs, servers, PlayStation and Xbox."],
      ["ARM64 (AArch64)", "Của Arm. Hầu hết điện thoại, máy Mac dùng chip Apple, một phần máy chủ cloud.", "By Arm. Most phones, Macs with Apple chips, and some cloud servers."],
      ["RISC-V", "Bộ lệnh mở, ai cũng làm chip được mà không trả phí. Hay gặp ở chip nhúng.", "An open instruction set anyone can build chips for without a fee. Common in embedded chips."]
    ]]
  ],
  wasm: [
    LOWLEVEL,
    ["Các phiên bản", "Versions", [
      ["Wasm 1.0", "2019. Số nguyên, số thực, bộ nhớ tuyến tính, gọi qua lại với JavaScript.", "2019. Integers, floats, linear memory, and calls to and from JavaScript."],
      ["Wasm 2.0", "03/2025. Gộp SIMD, trả nhiều giá trị, tham chiếu tới object của JavaScript.", "Mar 2025. Adds SIMD, multiple return values and references to JavaScript objects."],
      ["Wasm 3.0", "09/2025, bản hiện tại. Có garbage collection, bộ nhớ 64-bit, exception, nên hợp hơn với Kotlin, Dart, Java.", "Sep 2025, the current version. Adds garbage collection, 64-bit memory and exceptions, a better fit for Kotlin, Dart and Java."]
    ]],
    ["Biên dịch từ ngôn ngữ nào", "Which languages compile to it", [
      ["C, C++", "Emscripten, thay cho GCC hay Clang khi build.", "Emscripten, in place of GCC or Clang."],
      ["Rust", "wasm-bindgen và wasm-pack, sinh luôn phần nối với JavaScript.", "wasm-bindgen and wasm-pack, which also generate the JavaScript glue."],
      ["Zig, Go", "Có sẵn trong compiler, chỉ cần đổi target.", "Built into the compiler: just change the target."],
      ["C#, Kotlin, Dart", "Blazor, Compose for Web, Flutter web.", "Blazor, Compose for Web and Flutter web."]
    ]]
  ],
  zig: [
    ["Hệ sinh thái theo việc cần làm", "Ecosystem by task", [
      ["Build", "zig build thay CMake và Make, biên dịch chéo có sẵn.", "zig build replaces CMake and Make, with cross-compilation included."],
      ["Biên dịch C, C++", "zig cc dùng thay GCC, nhiều dự án dùng riêng phần này.", "zig cc stands in for GCC, and many projects use only that part."],
      ["Dự án viết bằng Zig", "Ghostty, TigerBeetle. Bun từng viết bằng Zig, từ bản 1.4 chuyển sang Rust.", "Ghostty and TigerBeetle. Bun was written in Zig until version 1.4 moved to Rust."],
      ["Công cụ", "ZLS là language server, zig fmt để format.", "ZLS is the language server and zig fmt formats code."]
    ]]
  ],
  php: [
    ["Hệ sinh thái theo việc cần làm", "Ecosystem by task", [
      ["Framework", "Laravel phổ biến nhất, Symfony cho dự án lớn, Slim cho API nhỏ.", "Laravel is the most popular, Symfony suits large projects and Slim small APIs."],
      ["CMS, bán hàng", "WordPress, WooCommerce, Drupal, Magento.", "WordPress, WooCommerce, Drupal and Magento."],
      ["Chạy trên server", "PHP-FPM sau Nginx là cách quen thuộc. FrankenPHP và Swoole giữ ứng dụng trong bộ nhớ.", "PHP-FPM behind Nginx is the usual setup. FrankenPHP and Swoole keep the app in memory."],
      ["Chất lượng code", "PHPUnit và Pest để test, PHPStan để kiểm tra kiểu.", "PHPUnit and Pest for tests, PHPStan for type checks."]
    ]]
  ],
  ruby: [
    ["Bản hiện thực", "Implementations", [
      ["CRuby (MRI)", "Bản chính thức, có JIT tên YJIT.", "The official implementation, with a JIT called YJIT."],
      ["JRuby", "Chạy trên JVM, nhiều thread chạy song song thật.", "Runs on the JVM with truly parallel threads."],
      ["mruby", "Bản nhỏ để nhúng vào chương trình khác.", "A small version for embedding in other programs."]
    ]],
    ["Hệ sinh thái theo việc cần làm", "Ecosystem by task", [
      ["Web", "Ruby on Rails trọn bộ, Sinatra cho ứng dụng nhỏ, Hotwire cho giao diện động.", "Ruby on Rails for full applications, Sinatra for small ones, Hotwire for dynamic pages."],
      ["Việc chạy nền", "Sidekiq dùng Redis, Solid Queue dùng database.", "Sidekiq uses Redis and Solid Queue uses the database."],
      ["Test", "RSpec, Minitest, Capybara để thử giao diện.", "RSpec, Minitest, and Capybara for interface tests."],
      ["Công cụ viết bằng Ruby", "Homebrew, Jekyll, fastlane.", "Homebrew, Jekyll and fastlane."]
    ]]
  ],
  lua: [
    ["Bản hiện thực", "Implementations", [
      ["Lua (PUC-Rio)", "Bản chính thức, viết bằng C.", "The official implementation, written in C."],
      ["LuaJIT", "Rất nhanh, giữ gần cú pháp 5.1. Dùng trong Neovim và OpenResty.", "Very fast and close to 5.1 syntax. Used in Neovim and OpenResty."],
      ["Luau", "Bản của Roblox, thêm kiểu dần dần.", "Roblox's version, with gradual types."]
    ]],
    ["Hệ sinh thái theo việc cần làm", "Ecosystem by task", [
      ["Game", "Roblox, LÖVE, Defold, và mod cho nhiều game.", "Roblox, LÖVE, Defold, and mods for many games."],
      ["Editor", "Neovim cấu hình và viết plugin bằng Lua.", "Neovim uses Lua for configuration and plugins."],
      ["Server", "OpenResty chạy Lua trong Nginx, Redis chạy script Lua.", "OpenResty runs Lua inside Nginx, and Redis runs Lua scripts."]
    ]]
  ],
  kotlin: [
    ["Hệ sinh thái theo việc cần làm", "Ecosystem by task", [
      ["Android", "Jetpack Compose cho giao diện, Room cho database, Hilt cho dependency injection.", "Jetpack Compose for interfaces, Room for the database, Hilt for dependency injection."],
      ["Đa nền tảng", "Kotlin Multiplatform chia sẻ logic, Compose Multiplatform chia sẻ cả giao diện.", "Kotlin Multiplatform shares logic and Compose Multiplatform shares the interface too."],
      ["Server", "Ktor, hoặc Spring Boot với Kotlin.", "Ktor, or Spring Boot with Kotlin."],
      ["Thư viện chính", "kotlinx.coroutines, kotlinx.serialization.", "kotlinx.coroutines and kotlinx.serialization."],
      ["Test", "kotlin.test, Kotest, MockK.", "kotlin.test, Kotest and MockK."]
    ]]
  ],
  swift: [
    ["Hệ sinh thái theo việc cần làm", "Ecosystem by task", [
      ["Giao diện Apple", "SwiftUI cho dự án mới, UIKit và AppKit khi cần kiểm soát sâu.", "SwiftUI for new projects, UIKit and AppKit for deeper control."],
      ["Dữ liệu", "SwiftData, Core Data, GRDB cho SQLite.", "SwiftData, Core Data, and GRDB for SQLite."],
      ["Server", "Vapor, Hummingbird.", "Vapor and Hummingbird."],
      ["Test", "Swift Testing cho code mới, XCTest cho test giao diện.", "Swift Testing for new code, XCTest for interface tests."]
    ]]
  ],
  dart: [
    ["Hệ sinh thái theo việc cần làm", "Ecosystem by task", [
      ["App", "Flutter cho mobile, web, desktop từ một bộ code.", "Flutter for mobile, web and desktop from one codebase."],
      ["Quản lý state", "Riverpod, Bloc, Provider.", "Riverpod, Bloc and Provider."],
      ["Mạng, dữ liệu", "http và Dio gọi API, Drift làm việc với SQLite.", "http and Dio for APIs, Drift for SQLite."],
      ["Server", "shelf, Serverpod, Dart Frog.", "shelf, Serverpod and Dart Frog."],
      ["Sinh code", "build_runner cùng json_serializable và freezed.", "build_runner with json_serializable and freezed."]
    ]]
  ],
  scala: [
    ["Hệ sinh thái theo việc cần làm", "Ecosystem by task", [
      ["Dữ liệu lớn", "Apache Spark, Flink.", "Apache Spark and Flink."],
      ["Web, API", "Play, http4s, Tapir.", "Play, http4s and Tapir."],
      ["Đồng thời", "Akka, Pekko theo mô hình actor. Cats Effect, ZIO theo hướng hàm.", "Akka and Pekko for actors. Cats Effect and ZIO for the functional style."],
      ["Build, test", "sbt, Mill, Scala CLI. ScalaTest, MUnit.", "sbt, Mill and Scala CLI. ScalaTest and MUnit."]
    ]]
  ],
  elixir: [
    ["Hệ sinh thái theo việc cần làm", "Ecosystem by task", [
      ["Web", "Phoenix, LiveView cho giao diện thời gian thực.", "Phoenix, with LiveView for real-time interfaces."],
      ["Database", "Ecto viết truy vấn và kiểm tra dữ liệu đầu vào.", "Ecto for queries and input validation."],
      ["Việc chạy nền", "Oban lưu hàng đợi trong database.", "Oban keeps its queue in the database."],
      ["Dữ liệu, AI", "Nx cho mảng số, Livebook để viết notebook.", "Nx for numeric arrays, Livebook for notebooks."],
      ["Thiết bị nhúng", "Nerves.", "Nerves."]
    ]]
  ],
  apache: [APACHES],
  tomcat: [
    APACHES,
    ["Các bản còn được hỗ trợ", "Supported versions", [
      ["Tomcat 11", "Servlet 6.1, cần Java 17 trở lên. Bản đang phát triển chính.", "Servlet 6.1, needs Java 17 or later. The main development line."],
      ["Tomcat 10.1", "Servlet 6.0, cần Java 11 trở lên. Dùng tên gói jakarta.*.", "Servlet 6.0, needs Java 11 or later. Uses jakarta.* package names."],
      ["Tomcat 9", "Servlet 4.0, cần Java 8 trở lên. Bản cuối dùng javax.*, hỗ trợ tới 31/03/2027.", "Servlet 4.0, needs Java 8 or later. The last with javax.*, supported until 31 March 2027."]
    ]]
  ],
  cuda: [CHIPS],
  rocm: [CHIPS],
  openvino: [CHIPS],
  aws: CLOUDS,
  gcp: CLOUDS,
  azure: CLOUDS,
  "alibaba-cloud": CLOUDS,
  "oracle-cloud": CLOUDS,
  "ibm-cloud": CLOUDS,
  anaconda: [CONDAS, NAVIGATOR, CONDAPROMPT, ENVS],
  miniconda: [CONDAS, NAVIGATOR, ENVS],
  venv: [ENVS],
  jupyter: [NOTEBOOKS],
  colab: [NOTEBOOKS], cursor: [AGENT_RULES], grok: [AGENT_RULES], "antigravity-app": [AGENT_RULES],
  virtualbox: [MACHINES], proxmox: [MACHINES], vmware: [MACHINES], "hyper-v": [MACHINES], qemu: [MACHINES], parallels: [MACHINES],
  rest: [APIS, GRPC_REST],
  openclaw: [AGENT_RULES, AGENTS], hermes: [AGENT_RULES, AGENTS], nod: [AGENT_RULES, AGENTS], openmausbot: [AGENT_RULES, AGENTS], dots: [AGENT_RULES, AGENTS], "claude-duet": [AGENT_RULES, AGENTS], "grok-bot": [AGENT_RULES, AGENTS], "muse-agent": [AGENT_RULES, AGENTS], "gemini-agent": [AGENT_RULES, AGENTS],
  grpc: [GRPC_REST, APIS],
  graphql: [APIS],
  websocket: [APIS], sse: [APIS], webhook: [APIS],
  conda: [CONDAS, CONDAPROMPT, ENVS],
  json: FORMATS,
  yaml: FORMATS,
  svg: [["Chọn định dạng ảnh nào","Which image format to choose",[["SVG","Icon, logo, biểu đồ, sơ đồ. Phóng to không vỡ, sửa được bằng code. Không hợp với ảnh chụp.","Icons, logos, charts and diagrams. Never blurs and can be edited as code. Not for photos."],["PNG","Ảnh chụp màn hình, ảnh có chữ hoặc cần nền trong suốt. Nén không mất chi tiết nên ảnh chụp sẽ rất nặng.","Screenshots, images with text or a transparent background. Lossless, so photos get very large."],["JPEG (.jpg, .jpeg)","Ảnh chụp cần mở được ở mọi nơi. Không có nền trong suốt, lưu đi lưu lại nhiều lần thì xấu dần. Hai đuôi file là một định dạng.","Photos that must open everywhere. No transparency, and quality drops each time it is saved again. Both file extensions are the same format."],["WebP","Lựa chọn mặc định hợp lý cho ảnh trên web: thường nhẹ hơn JPEG và PNG, có nền trong suốt và ảnh động.","A sensible default for images on the web: usually smaller than JPEG and PNG, with transparency and animation."],["AVIF","Thường nhẹ hơn WebP ở cùng chất lượng, nhưng nén lâu hơn và ít phần mềm mở được hơn. Nên kèm bản WebP hoặc JPEG dự phòng.","Often smaller than WebP at the same quality, but slower to encode and opened by fewer programs. Provide a WebP or JPEG fallback."],["GIF","Ảnh động ngắn mở được ở mọi nơi. Mỗi khung chỉ có 256 màu và file nặng, nên trên web thường thay bằng WebP động hoặc video MP4.","Short animations that play everywhere. Each frame has only 256 colours and files are large, so on the web animated WebP or MP4 video usually replaces it."]]]],
  pascal: [
    ["Các bản Pascal", "Pascal implementations", [
      ["Turbo Pascal", "Của Borland, 1983, chạy trên DOS. Đã ngừng, nhưng là bản nhiều người từng học ở trường.", "By Borland, 1983, for DOS. Discontinued, but the version many people learned at school."],
      ["Delphi", "Của Embarcadero, vẫn ra bản mới. Làm app Windows, macOS, iOS, Android, Linux. Thương mại, có bản Community miễn phí.", "By Embarcadero, still releasing new versions. Builds apps for Windows, macOS, iOS, Android and Linux. Commercial, with a free Community Edition."],
      ["Free Pascal", "Compiler mã nguồn mở, chạy trên nhiều hệ điều hành, hiểu được cả cú pháp Turbo Pascal và Delphi.", "Open-source compiler for many operating systems that understands both Turbo Pascal and Delphi syntax."],
      ["Lazarus", "IDE mã nguồn mở đi kèm Free Pascal, kéo thả giao diện giống Delphi.", "Open-source IDE for Free Pascal with Delphi-style drag-and-drop design."]
    ]]
  ],
  lean: [
    ["Những tên hay gặp quanh Lean", "Names you will meet around Lean", [
      ["Lean 4", "Bản hiện tại. Nói Lean bây giờ là nói Lean 4.", "The current version. Lean now means Lean 4."],
      ["Lean 3", "Bản cũ, cú pháp khác. Bài viết, code từ trước năm 2023 thường là bản này, chép sang Lean 4 không chạy.", "The old version, with different syntax. Articles and code from before 2023 are often Lean 3 and won't run in Lean 4."],
      ["Mathlib", "Thư viện toán do cộng đồng viết, hơn một triệu dòng.", "The community's maths library, over a million lines."],
      ["elan", "Giữ cho mỗi dự án dùng đúng bản Lean của nó. Giống rustup của Rust.", "Manages Lean versions so each project gets the right one, like rustup for Rust."],
      ["Lake", "Tạo dự án, tải thư viện, build. Có sẵn khi cài Lean.", "Creates projects, fetches libraries and builds. Comes with Lean."],
      ["Tactic", "Lệnh giải từng bước chứng minh, như omega, simp, exact.", "A command that solves one step of a proof, such as omega, simp or exact."],
      ["Rocq, Isabelle, Agda", "Các công cụ chứng minh khác. Rocq là tên mới của Coq.", "Other proof assistants. Rocq is the new name for Coq."],
      ["Cài ở đâu", "Cài VS Code rồi thêm extension Lean 4, nó hướng dẫn cài phần còn lại. Muốn thử ngay thì mở live.lean-lang.org.", "Install VS Code and add the Lean 4 extension, which guides you through the rest. To try it right away, open live.lean-lang.org."]
    ]]
  ],
  haskell: [
    ["Hệ sinh thái theo việc cần làm", "Ecosystem by task", [
      ["Web, API", "Servant mô tả API bằng kiểu, Yesod, IHP.", "Servant describes APIs as types; also Yesod and IHP."],
      ["Thư viện nền", "text, bytestring, containers, vector.", "text, bytestring, containers and vector."],
      ["Phân tích cú pháp", "Megaparsec, Parsec.", "Megaparsec and Parsec."],
      ["Test", "QuickCheck tự sinh dữ liệu để thử tính chất, Hspec.", "QuickCheck generates data to test properties; also Hspec."],
      ["Công cụ viết bằng Haskell", "Pandoc, ShellCheck, xmonad.", "Pandoc, ShellCheck and xmonad."]
    ]]
  ],
  r: [
    ["Hệ sinh thái theo việc cần làm", "Ecosystem by task", [
      ["Xử lý dữ liệu", "dplyr, tidyr, data.table khi dữ liệu lớn.", "dplyr, tidyr, and data.table for large data."],
      ["Biểu đồ", "ggplot2, plotly cho biểu đồ tương tác.", "ggplot2, and plotly for interactive charts."],
      ["Mô hình", "tidymodels, caret, lme4.", "tidymodels, caret and lme4."],
      ["Báo cáo, app", "Quarto, R Markdown, Shiny.", "Quarto, R Markdown and Shiny."],
      ["Sinh học", "Bioconductor.", "Bioconductor."]
    ]]
  ],
  julia: [
    ["Hệ sinh thái theo việc cần làm", "Ecosystem by task", [
      ["Dữ liệu, biểu đồ", "DataFrames, CSV, Plots, Makie.", "DataFrames, CSV, Plots and Makie."],
      ["Khoa học", "DifferentialEquations cho phương trình vi phân, JuMP cho tối ưu hóa.", "DifferentialEquations, and JuMP for optimisation."],
      ["Machine learning", "Flux, Lux, MLJ.", "Flux, Lux and MLJ."],
      ["GPU", "CUDA.jl viết code chạy trên GPU bằng chính Julia.", "CUDA.jl runs plain Julia code on the GPU."],
      ["Notebook", "Pluto tự chạy lại ô bị ảnh hưởng, Jupyter.", "Pluto reruns affected cells automatically; also Jupyter."]
    ]]
  ],
  solidity: [
    ["Hệ sinh thái theo việc cần làm", "Ecosystem by task", [
      ["Phát triển, test", "Foundry viết test bằng Solidity, Hardhat dùng TypeScript, Remix chạy trên trình duyệt.", "Foundry tests in Solidity, Hardhat in TypeScript, and Remix runs in the browser."],
      ["Thư viện contract", "OpenZeppelin, Solady.", "OpenZeppelin and Solady."],
      ["Kiểm tra bảo mật", "Slither phân tích tĩnh, Echidna thử dữ liệu ngẫu nhiên.", "Slither for static analysis, Echidna for fuzzing."],
      ["Nối với web", "viem, wagmi, ethers.", "viem, wagmi and ethers."],
      ["Dữ liệu ngoài chuỗi", "Chainlink cung cấp giá và số ngẫu nhiên, The Graph để truy vấn.", "Chainlink provides prices and randomness, and The Graph answers queries."]
    ]]
  ]
};
for (const [id, table] of [["javascript", JS_FILES], ["typescript", JS_FILES], ["nodejs", JS_FILES], ["python", PY_FILES]]) TABLES[id] = [...(TABLES[id] || []), table];
for (const id of ["claude-code","codex","agy","cursor","grok","muse","qwen-code","opencode","pi","cline","copilot","copilot-cli","ai-sdk","langchain"]) TABLES[id] = [...(TABLES[id] || []), AGENT_SDK, AGENT_SDKS];

// Tên mục trong các bảng trên bằng tiếng Anh. Tên riêng như V8 thì để nguyên.
for (const id of ["freertos", "zephyr", "linux"]) TABLES[id] = [OS_RTOS, ...(TABLES[id] || [])];
for (const id of ["antigravity", "antigravity-app", "cursor", "kiro"]) TABLES[id] = [...(TABLES[id] || []), FIRSTS];
for (const id of ["claude-code", "codex", "agy", "opencode", "copilot", "copilot-cli", "pi", "cline", "mistral-vibe", "openhands", "kilo-code"]) TABLES[id] = [HARNESS, ...(id.startsWith("copilot") ? [COPILOT_HOW] : []), ...(TABLES[id] || [])];
for (const id of ["opencode", "cline", "mistral-vibe", "openhands", "kilo-code"]) TABLES[id] = [...(TABLES[id] || []), OTHER_AGENTS];
TABLES.jetbrains = [...(TABLES.jetbrains || []), JETBRAINS_AI];
TABLES.perl = [PERL_INSTALL, ...(TABLES.perl || [])];
TABLES.python = [PY_WINDOWS, PY_VERSIONS, ...(TABLES.python || [])];
for (const id of ["uv", "pip"]) TABLES[id] = [...(TABLES[id] || []), UV_PIP];
for (const id of ["bash", "pwsh"]) TABLES[id] = [...(TABLES[id] || []), PATHS];
for (const id of ["gcc", "msys2"]) TABLES[id] = [GCC_NAMES, ...(TABLES[id] || [])];
for (const id of ["remote-desktop", "ssh"]) TABLES[id] = [...(TABLES[id] || []), REMOTE];
const TABLE_EN = {
  "Lỡ dùng gcc cho C++": "Using gcc for C++", "Cách cài mới": "The new installer", "Bộ cài cũ": "The older installer", "Dự án dùng uv add": "A project using uv add", "Môi trường do uv venv tạo": "An environment made by uv venv", "Tên file": "A file name", "Tên chương trình": "A program name", "Vừa sửa PATH": "After changing PATH", 
  "Chỉ cần để chạy LaTeX": "Only for LaTeX", "Trùng GCC": "Two copies of GCC",
  "Ai làm phần nào": "Who makes what", "Phần nào quan trọng hơn": "Which part matters more",
  "Code-first, hay editor-first": "Code-first, or editor-first", "Có phải tên loại chính thức không": "Are these official categories", "Code-first còn nghĩa khác": "Another meaning of code-first",
  "Mục tiêu": "Goal", "Thứ tự chạy": "What runs first", "Thời gian thực có phải là nhanh": "Does real-time mean fast", "Máy chạy": "Hardware", "Cài app": "Installing apps", "Ví dụ dùng": "Typical uses", "Linux làm được không": "Can Linux do it",
  "Vì sao nhiều vậy": "Why so many",
  "CLI chạy headless": "A headless CLI", "API của model": "The model API", "Hai loại": "Two kinds", "SDK của OpenCode, Pi, Cline": "OpenCode, Pi and Cline SDKs",
  "Agent viết code": "Coding agent", "Công cụ tự động hóa": "Automation tool", "Agent cá nhân": "Personal agent", "Một trợ lý hay cả nhóm": "One assistant or a team", "Có chủ động nhắn trước không": "Does it message you first", "Giao được việc viết code không": "Can it hand off coding", "Chủ động đến đâu": "How proactive they are", "Mở ở đâu trên máy tính": "Where to open it on a computer",
  "Cửa sổ đen cũ": "The old black window", "Nút Terminal trong Navigator": "Terminal button in Navigator", "Muốn dùng trong Windows Terminal": "Using it in Windows Terminal",
  "Vi điều khiển": "Microcontroller", "Máy tính nhỏ": "Small computer",
  "An toàn thông tin": "Information security", "An ninh mạng": "Cybersecurity", "Mũ trắng": "White hat", "Mũ đen": "Black hat", "Khi chọn": "How to choose",
  "Mới học, máy nào cũng được": "Learning, on any computer", "Windows, cần desktop Linux mượt": "Windows, smooth Linux desktop", "Windows Pro, chạy nền, viết script": "Windows Pro, background or scripted", "Windows, chỉ cần gõ lệnh Linux": "Windows, Linux commands only", "Mac, cần Windows": "Mac, needs Windows", "Một máy để riêng làm server": "A spare machine as a server", "Cả nhóm cần máy ảo giống nhau": "A team needing identical machines",
  "App điện thoại": "Phone app", "Mang việc qua lại": "Moving work across", "Codex CLI, extension IDE": "Codex CLI, IDE extension", "App ChatGPT trên máy tính": "ChatGPT desktop app", "Codex Cloud trên web, điện thoại": "Codex Cloud on web and phone", "Nên chọn": "Which to choose",
  "Cài ở đâu": "Where to install it",
  "Kích thước": "Size", "Kết nối": "Connection", "Khi nào thấy rõ": "When it shows", "Khi nào không đáng kể": "When it barely matters", "Cái giá": "The price",
  "Dùng chung với JavaScript": "Shared with JavaScript",
  "Điểm chung": "In common", ".NET 5 trở đi": ".NET 5 and later",
  "Thị phần": "Market share", "Cloud Việt Nam": "Vietnamese clouds",
  "GPU NVIDIA": "NVIDIA GPU", "GPU AMD": "AMD GPU", "Chip Intel": "Intel chips", "Máy Mac chip Apple": "Macs with Apple chips", "Nhiều hãng cùng lúc": "Several makers at once",
  "Là gì": "What it is", "Viết bằng": "Written in", "Chạy được": "Runs", "Cổng mặc định": "Default port", "File cấu hình": "Configuration", "Vị trí thường gặp": "Usual position",
  "Cú pháp": "Syntax", "Chú thích": "Comments", "Kiểu dữ liệu": "Types", "Hay gặp ở": "Found in", "Bẫy hay gặp": "Common trap", "Quan hệ": "Relationship",
  "Bản chất": "What it is", "Chạy trên": "Runs on", "Mang sang máy khác": "Portability", "Cách tính": "How it computes", "Quyền": "Access", "Ai viết": "Who writes it",
  "Engine đã ngừng": "Discontinued engines", "Và nhiều trình duyệt khác": "And many others", "Chrome, Firefox, Edge trên iPhone": "Chrome, Firefox and Edge on iPhone",
  "Ảnh": "Images",
  "Âm thanh": "Audio",
  "Nhạc": "Music",
  "Các bản vẫn gọi được": "Older, still available",
  "Grok 4.3 đến 4.6": "Grok 4.3 to 4.6",
  "Trên iPhone, iPad": "On iPhone and iPad",
  "Giao diện web": "Web UI",
  "Đồ họa, game": "Graphics, games",
  "Build, chất lượng code": "Build, code quality",
  "Dữ liệu": "Data",
  "Dùng model có sẵn": "Using ready-made models",
  "Tự động hóa": "Automation",
  "Chất lượng code": "Code quality",
  "Dữ liệu lớn, message": "Big data, messaging",
  "Hạ tầng": "Infrastructure",
  "Build, thư viện": "Build, libraries",
  "Tìm lỗi": "Debugging",
  "Nhúng": "Embedded",
  "Thư viện hay gặp": "Common libraries",
  "Game, đồ họa": "Games, graphics",
  "Giao diện desktop": "Desktop UI",
  "AI, tính toán": "AI, computing",
  "Thư viện chung": "General libraries",
  "Bất đồng bộ": "Async",
  "Lỗi": "Errors",
  "Biên dịch C, C++": "Compiling C, C++",
  "Dự án viết bằng Zig": "Projects written in Zig",
  "Công cụ": "Tools",
  "CMS, bán hàng": "CMS, e-commerce",
  "Chạy trên server": "Running on servers",
  "Việc chạy nền": "Background jobs",
  "Công cụ viết bằng Ruby": "Tools written in Ruby",
  "Đa nền tảng": "Cross-platform",
  "Thư viện chính": "Core libraries",
  "Giao diện Apple": "Apple UI",
  "Quản lý state": "State management",
  "Mạng, dữ liệu": "Networking, data",
  "Dữ liệu lớn": "Big data",
  "Đồng thời": "Concurrency",
  "Dữ liệu, AI": "Data, AI",
  "Thiết bị nhúng": "Embedded devices",
  "Thư viện nền": "Base libraries",
  "Phân tích cú pháp": "Parsing",
  "Công cụ viết bằng Haskell": "Tools written in Haskell",
  "Xử lý dữ liệu": "Data processing",
  "Biểu đồ": "Charts",
  "Mô hình": "Modelling",
  "Báo cáo, app": "Reports, apps",
  "Sinh học": "Biology",
  "Dữ liệu, biểu đồ": "Data, charts",
  "Khoa học": "Science",
  "Phát triển, test": "Development, testing",
  "Thư viện contract": "Contract libraries",
  "Kiểm tra bảo mật": "Security checks",
  "Nối với web": "Connecting to the web",
  "Dữ liệu ngoài chuỗi": "Off-chain data"
};
