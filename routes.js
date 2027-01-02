// Lộ trình theo thứ muốn làm: tên, mô tả, rồi các ga theo thứ tự nên đi.
// Mỗi ga: mã ga, 1 nếu tàu tốc hành cũng dừng, lý do tiếng Việt, lý do tiếng Anh, các ga thay thế được.
const JOURNEYS = {
  cv: ["Web giới thiệu cá nhân", "A personal website", "Vài trang tĩnh về bạn và dự án đã làm, không tốn tiền server.", "A few static pages about you and your projects, with no server to pay for.", [
    ["git", 1, "Lưu từng bước, sửa hỏng thì quay lại được.", "Saves each step, so you can undo a bad change.", ["github-desktop"]],
    ["github", 1, "Nơi lưu code. Nhà tuyển dụng cũng hay xem ở đây.", "Holds the code, and recruiters often look here too."],
    ["figma", 0, "Vẽ nháp một trang trước, đỡ phải sửa code nhiều lần.", "Sketch one page first and you'll rewrite less code.", ["penpot"]],
    ["vscode", 1, "Nơi viết code, bấm lưu là xem lại được trên trình duyệt.", "Where you write the code, then check it in the browser."],
    ["html", 1, "Dựng nội dung: tên, giới thiệu, dự án, cách liên hệ.", "Builds the content: name, introduction, projects and contact details."],
    ["css", 1, "Cho trang có màu, bố cục và vừa với điện thoại.", "Gives the page colour and layout, and makes it fit phones."],
    ["github-pages", 1, "Biến repo thành trang web miễn phí, có sẵn HTTPS.", "Turns the repo into a free website with HTTPS included.", ["netlify", "cloudflare", "vercel"]],
    ["claude-code", 0, "Nhờ AI viết và sửa code cùng bạn. Đọc lại từng thay đổi, mở web xem thử rồi mới commit.", "Have AI write and edit code with you. Read each change and try the site before you commit.", ["codex", "copilot", "cursor"]],
    ["javascript", 0, "Chỉ cần khi muốn thêm menu, đổi màu sáng tối.", "Only needed for extras such as a menu or a dark mode switch."],
    ["astro", 0, "Khi có nhiều bài viết, khỏi chép lại phần đầu và chân trang.", "Once you have many posts, saves copying the header and footer around."]
  ]],
  shop: ["Web bán hàng", "An online shop", "Có danh mục, giỏ hàng, đơn hàng và trang quản trị.", "A catalogue, cart, orders and an admin page.", [
    ["git", 1, "Tạo repo trước khi viết code, để luôn quay lại được.", "Create the repo before coding, so you can always go back."],
    ["figma", 0, "Vẽ trước ba màn hình: danh sách, chi tiết, giỏ hàng.", "Sketch three screens first: list, detail and cart.", ["penpot"]],
    ["html", 1, "Dựng nội dung trang, biết trước khi học framework.", "Builds the page content. Know it before any framework."],
    ["css", 1, "Cho trang có màu, bố cục và vừa với điện thoại.", "Gives the page colour and layout, and makes it fit phones."],
    ["python", 1, "Ngôn ngữ viết phần server.", "The language for the server side."],
    ["django", 1, "Có sẵn trang quản trị, đăng nhập và form nên hợp với web bán hàng.", "Comes with an admin page, sign-in and forms, which suits a shop.", ["laravel", "nextjs"]],
    ["docker", 0, "Máy bạn và server chạy giống nhau.", "Your machine and the server behave the same."],
    ["postgresql", 1, "Lưu sản phẩm, đơn hàng, tồn kho.", "Stores products, orders and stock.", ["mysql"]],
    ["redis", 0, "Giữ phiên đăng nhập và cache khi khách đông.", "Holds sessions and cache once traffic grows."],
    ["stripe", 0, "Nhận thẻ của khách nước ngoài. Bán trong nước thì gắn VNPAY, MoMo.", "Takes cards from customers abroad. For Vietnam, connect VNPAY or MoMo."],
    ["playwright", 0, "Tự thử luồng đặt hàng sau mỗi lần sửa.", "Tries the checkout flow for you after each change.", ["cypress"]],
    ["vps", 1, "Nơi web chạy thật.", "Where the site really runs.", ["render", "heroku"]],
    ["caddy", 1, "Nhận tên miền và tự lo HTTPS.", "Answers on your domain and handles HTTPS by itself.", ["nginx"]],
    ["sentry", 0, "Báo cho bạn khi khách gặp lỗi.", "Tells you when a customer hits an error."]
  ]],
  data: ["Web quản lý dữ liệu", "A data management site", "Nhập từ Excel, lọc, phân quyền, xuất báo cáo cho nội bộ.", "Import from Excel, filter, set permissions and export reports for a team.", [
    ["git", 1, "Tạo repo trước khi viết code, để luôn quay lại được.", "Create the repo before coding, so you can always go back."],
    ["sql", 1, "Hiểu bảng và cách lọc, gộp trước, vì cả web xoay quanh database.", "Learn tables, filters and joins first, since the whole site revolves around the database."],
    ["python", 1, "Một ngôn ngữ cho cả xử lý dữ liệu lẫn server.", "One language for both data work and the server."],
    ["uv", 1, "Khóa phiên bản thư viện, máy nào cài cũng giống nhau.", "Pins library versions so every machine installs the same.", ["pip"]],
    ["pandas", 1, "Đọc và làm sạch file Excel, CSV trước khi đưa vào database.", "Reads and cleans Excel and CSV files before they reach the database."],
    ["postgresql", 1, "Lưu dữ liệu có ràng buộc, nhiều người sửa cùng lúc được.", "Stores data with constraints and lets several people edit at once."],
    ["django", 1, "Có sẵn tài khoản, phân quyền và trang quản trị.", "Comes with accounts, permissions and an admin page.", ["laravel"]],
    ["html", 1, "Dựng bảng, bộ lọc và biểu mẫu.", "Builds the tables, filters and forms."],
    ["css", 1, "Cho bảng nhiều cột vẫn dễ đọc.", "Keeps wide tables easy to read."],
    ["htmx", 0, "Lọc, phân trang không tải lại trang mà vẫn ít JavaScript.", "Filters and pages without reloading, with little JavaScript.", ["alpinejs"]],
    ["chartjs", 0, "Vẽ biểu đồ từ số liệu đã lọc.", "Draws charts from the filtered numbers.", ["d3", "metabase"]],
    ["playwright", 0, "Thử đăng nhập và phân quyền sau mỗi lần sửa.", "Checks sign-in and permissions after each change."],
    ["vps", 1, "Nơi web chạy thật, dữ liệu nằm trên server của mình.", "Where the site runs, with the data on your own server."],
    ["caddy", 1, "Nhận tên miền và tự lo HTTPS.", "Answers on your domain and handles HTTPS by itself.", ["nginx"]],
    ["uptime-kuma", 0, "Báo khi web sập.", "Alerts you when the site goes down."]
  ]],
  bizai: ["Trợ lý AI cho doanh nghiệp", "An AI assistant for a business", "Trả lời theo tài liệu công ty qua AI API, có dẫn nguồn.", "Answers from company documents through an AI API, with sources.", [
    ["python", 1, "Đọc file PDF, Word và gọi AI API đều có sẵn thư viện.", "Has libraries for reading PDF and Word files and for calling AI APIs."],
    ["git", 1, "Tạo repo trước khi viết code. API key để ngoài repo.", "Create the repo before coding, and keep API keys out of it."],
    ["claude-api", 1, "Thử vài câu hỏi thật trước khi dựng app. Đặt hạn mức chi tiêu và chốt dữ liệu nào không được gửi đi.", "Try a few real questions before building. Set a spending limit and decide which data must never be sent.", ["openai-api", "gemini-api"]],
    ["postgresql", 1, "Lưu tài liệu đã chia đoạn và quyền xem. Thêm extension pgvector để tìm đoạn có nghĩa gần với câu hỏi.", "Stores documents in pieces, along with who may see them. The pgvector extension finds pieces close in meaning to the question.", ["qdrant"]],
    ["llamaindex", 0, "Khi nhiều loại tài liệu, đỡ phải tự viết phần đọc và chia đoạn.", "For many document types, saves writing the reading and splitting yourself.", ["langchain"]],
    ["fastapi", 1, "Server giữ API key, kiểm tra quyền rồi mới gọi AI. Đừng gọi thẳng từ trình duyệt.", "The server holds the API key and checks permissions before calling the AI. Never call it straight from the browser.", ["django"]],
    ["mcp", 0, "Khi trợ lý cần tra thêm lịch, kho, CRM. Cho quyền chỉ đọc trước.", "When the assistant also needs calendars, stock or a CRM. Give it read-only access first."],
    ["pytest", 1, "Chạy lại một bộ câu hỏi mẫu mỗi lần đổi prompt hoặc model, xem có trả lời sai đi không.", "Reruns a set of sample questions whenever the prompt or model changes, to catch worse answers."],
    ["react", 0, "Khi cần khung chat hiện chữ dần. Bản đầu dùng HTML thường cũng đủ.", "For a chat box that shows text as it arrives. Plain HTML is enough for a first version.", ["vue", "htmx"]],
    ["docker", 0, "Máy bạn và server chạy giống nhau.", "Your machine and the server behave the same."],
    ["vps", 1, "Nơi app chạy thật.", "Where the app really runs.", ["aws", "gcp", "azure"]],
    ["caddy", 1, "Nhận tên miền và tự lo HTTPS.", "Answers on your domain and handles HTTPS by itself.", ["nginx"]],
    ["sentry", 0, "Báo khi gọi AI bị lỗi hoặc quá chậm.", "Tells you when AI calls fail or take too long."]
  ]],
  auto: ["Tự động hóa việc văn phòng", "Office work on autopilot", "Có đơn mới thì ghi bảng, nhờ AI tóm tắt rồi báo vào nhóm chat.", "A new order is logged, summarised by AI and posted to the team chat.", [
    ["docker", 1, "Cài sẵn để lát nữa chạy thử n8n trên máy mình bằng vài lệnh.", "Set it up first, so you can try n8n on your own machine with a few commands.", ["podman"]],
    ["rest", 1, "Các app nói chuyện với nhau qua API, nên cần hiểu GET, POST và mã lỗi.", "Apps talk through APIs, so learn GET, POST and error codes."],
    ["json", 1, "Dữ liệu đi giữa các bước đều ở dạng này.", "The format data takes between steps."],
    ["n8n", 1, "Nối các bước lại. Thử bằng dữ liệu giả trước khi bật thật.", "Connects the steps. Test with fake data before switching it on.", ["make", "zapier"]],
    ["gemini-api", 1, "Tóm tắt hoặc phân loại nội dung. Việc gửi cho khách thì để người duyệt.", "Summarises or sorts text. Let a person approve anything sent to customers.", ["openai-api", "claude-api"]],
    ["postgresql", 0, "Khi chạy nhiều, thay cho SQLite mặc định của n8n.", "Replaces n8n's default SQLite once it runs a lot."],
    ["vps", 1, "Chạy cả ngày lẫn đêm mà không cần mở máy mình.", "Runs day and night without your own computer."],
    ["caddy", 1, "Cho n8n địa chỉ HTTPS để nhận webhook từ app khác.", "Gives n8n an HTTPS address so other apps can send webhooks.", ["nginx"]],
    ["uptime-kuma", 0, "Báo khi quy trình ngừng chạy, vì hỏng thường không ai để ý.", "Alerts you when it stops, since nobody notices a silent failure."]
  ]],
  app: ["App điện thoại chạy offline", "An offline mobile app", "Một bộ code cho Android và iOS, dữ liệu nằm trên máy.", "One codebase for Android and iOS, with data on the device.", [
    ["git", 1, "Tạo repo trước khi viết code, để luôn quay lại được.", "Create the repo before coding, so you can always go back."],
    ["figma", 0, "Vẽ các màn hình và luồng bấm.", "Sketch the screens and how they connect.", ["penpot"]],
    ["dart", 1, "Ngôn ngữ của Flutter.", "The language Flutter uses."],
    ["flutter", 1, "Dựng giao diện cho cả hai hệ máy.", "Builds the interface for both systems.", ["react-native", "kmp"]],
    ["android-studio", 1, "Có máy ảo để chạy thử app và bộ công cụ Android.", "Gives you an emulator to try the app and the Android tools."],
    ["sqlite", 1, "Lưu dữ liệu ngay trên điện thoại.", "Keeps data on the phone itself."],
    ["github-actions", 0, "Tự chạy test mỗi lần push.", "Runs the tests on every push."],
    ["sentry", 0, "Gom lỗi từ máy người dùng.", "Collects errors from users' phones."],
    ["google-play", 1, "Đưa app tới người dùng Android.", "Gets the app to Android users."],
    ["app-store", 0, "Cần máy Mac và tài khoản Apple trả phí.", "Needs a Mac and a paid Apple account."]
  ]],
  ai: ["App desktop có AI chạy trên máy", "A desktop app with local AI", "Nhận ảnh, đọc hoặc phân loại mà không gửi gì lên mạng.", "Reads or sorts images without sending anything online.", [
    ["git", 1, "Tạo repo trước khi viết code. File model để ngoài repo.", "Create the repo before coding, and keep model files out of it."],
    ["github", 1, "Lưu code từ đầu, sau này đăng bản tải về ở đây luôn.", "Holds the code from day one, and your downloads later."],
    ["python", 1, "Phần lớn thư viện AI viết cho Python.", "Most AI libraries are written for Python."],
    ["uv", 1, "Cài đúng bản thư viện, máy nào cũng giống nhau.", "Installs exact library versions on every machine.", ["pip"]],
    ["numpy", 1, "Ảnh và kết quả của model đều là mảng số.", "Images and model outputs are all arrays of numbers."],
    ["opencv", 1, "Cắt, xoay, làm sạch ảnh trước khi đưa vào model.", "Crops, rotates and cleans images before the model sees them."],
    ["yolo", 0, "Khi cần tìm và khoanh vật trong ảnh. Xem giấy phép AGPL trước khi bán app.", "For finding and boxing objects in images. Check its AGPL licence before selling the app."],
    ["pytorch", 0, "Chỉ cần khi muốn train hoặc chỉnh model.", "Only needed to train or tune a model."],
    ["huggingface", 1, "Tìm model có sẵn thay vì tự train.", "Find a ready model instead of training one."],
    ["cuda", 0, "Chạy nhanh hơn trên card NVIDIA.", "Runs faster on NVIDIA cards."],
    ["llamacpp", 0, "Khi app cần thêm model ngôn ngữ chạy offline.", "When the app also needs an offline language model.", ["ollama"]],
    ["windows", 1, "Đóng gói thành file cài và thử trên máy sạch.", "Package an installer and test it on a clean machine."]
  ]],
  ext: ["Tiện ích trình duyệt", "A browser extension", "Thêm nút, sửa giao diện hoặc lấy dữ liệu trên trang có sẵn.", "Adds buttons, changes the look or collects data on existing pages.", [
    ["git", 1, "Trang web đổi là code hỏng, nên cần lịch sử để so lại.", "Sites change and break your code, so you need history to compare."],
    ["github", 1, "Lưu mã nguồn và nhận báo lỗi.", "Holds the source and receives bug reports."],
    ["html", 1, "Phải đọc được cấu trúc trang mới biết sửa chỗ nào.", "You need to read a page's structure to know what to change."],
    ["css", 1, "Chọn đúng phần tử cần sửa và chỉnh giao diện của nó.", "Picks the elements to change and restyles them."],
    ["javascript", 1, "Ngôn ngữ duy nhất trình duyệt chạy trực tiếp.", "The one language browsers run directly."],
    ["typescript", 0, "Khi code dài, bắt lỗi trước khi chạy.", "For longer code, catches mistakes before running."],
    ["vite", 0, "Gộp nhiều file thành một bản để đăng.", "Bundles many files into one build to publish.", ["rollup"]],
    ["playwright", 0, "Mở trang thật và thử tiện ích tự động.", "Opens real pages and tries the extension automatically."],
    ["chrome-web-store", 1, "Nơi người dùng Chrome, Edge, Brave tìm và cài.", "Where Chrome, Edge and Brave users find and install it."],
    ["firefox", 0, "Đăng thêm cho người dùng Firefox.", "Also publish for Firefox users."]
  ]],
  game: ["Game 2D đầu tay", "A first 2D game", "Một màn chơi hoàn chỉnh, đăng cho mọi người thử.", "One finished level, published for people to try.", [
    ["git", 1, "Tạo repo trước khi làm, để thử ý tưởng mà không sợ hỏng.", "Create the repo first, so you can try ideas without fear."],
    ["aseprite", 0, "Vẽ nhân vật, ô gạch kiểu pixel. Chưa vẽ được thì dùng hình có sẵn.", "Draws pixel characters and tiles. Ready-made art is fine at first.", ["krita"]],
    ["godot", 1, "Nhẹ, miễn phí, làm 2D thuận tay.", "Light, free and comfortable for 2D.", ["unity", "gamemaker", "pygame"]],
    ["itch", 1, "Đăng miễn phí, chơi được ngay trên trình duyệt.", "Publish for free and let people play in the browser."],
    ["steam", 0, "Khi game đủ lớn để bán.", "When the game is big enough to sell."]
  ]],
  game3d: ["Game 3D đầu tay", "A first 3D game", "Một khu vực nhỏ đi lại được, có vật thể và một mục tiêu.", "One small area to walk around, with objects and a goal.", [
    ["git", 1, "Tạo repo trước khi làm. File model và texture nặng thì bật thêm Git LFS, phần mở rộng của Git cho file lớn.", "Create the repo first, and turn on Git LFS, Git's extension for large files, for models and textures."],
    ["csharp", 1, "Ngôn ngữ viết script trong Unity.", "The scripting language in Unity."],
    ["unity", 1, "Nhiều bài hướng dẫn và asset 3D có sẵn cho người mới.", "Plenty of tutorials and ready 3D assets for beginners.", ["unreal", "godot"]],
    ["blender", 0, "Khi muốn tự làm model. Lúc đầu dùng asset có sẵn cũng được.", "For making your own models. Ready assets are fine at first."],
    ["visual-studio", 0, "Đặt breakpoint, debug thẳng vào game đang chạy.", "Set breakpoints and debug the running game.", ["jetbrains", "vscode"]],
    ["itch", 1, "Đăng miễn phí để mọi người tải về thử.", "Publish for free so people can download and try it."],
    ["steam", 0, "Khi game đủ lớn để bán.", "When the game is big enough to sell.", ["epic"]]
  ]]
};
