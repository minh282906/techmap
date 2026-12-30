// Lộ trình theo thứ muốn làm: tên, mô tả, rồi các ga theo thứ tự nên đi.
// Mỗi ga: mã ga, 1 nếu tàu tốc hành cũng dừng, lý do tiếng Việt, lý do tiếng Anh, các ga thay thế được.
const JOURNEYS = {
  shop: ["Web bán hàng", "An online shop", "Có danh mục, giỏ hàng, đơn hàng và trang quản trị.", "A catalogue, cart, orders and an admin page.", [
    ["figma", 0, "Vẽ trước ba màn hình: danh sách, chi tiết, giỏ hàng.", "Sketch three screens first: list, detail and cart.", ["penpot"]],
    ["html", 1, "Dựng nội dung trang, biết trước khi học framework.", "Builds the page content. Know it before any framework."],
    ["css", 1, "Cho trang có màu, bố cục và vừa với điện thoại.", "Gives the page colour and layout, and makes it fit phones."],
    ["python", 1, "Ngôn ngữ viết phần server.", "The language for the server side."],
    ["git", 1, "Tạo repo trước khi viết code, để luôn quay lại được.", "Create the repo before coding, so you can always go back."],
    ["django", 1, "Có sẵn trang quản trị, đăng nhập và form nên hợp với web bán hàng.", "Comes with an admin page, sign-in and forms, which suits a shop.", ["laravel", "nextjs"]],
    ["postgresql", 1, "Lưu sản phẩm, đơn hàng, tồn kho.", "Stores products, orders and stock.", ["mysql"]],
    ["redis", 0, "Giữ phiên đăng nhập và cache khi khách đông.", "Holds sessions and cache once traffic grows."],
    ["playwright", 0, "Tự thử luồng đặt hàng sau mỗi lần sửa.", "Tries the checkout flow for you after each change.", ["cypress"]],
    ["docker", 0, "Máy bạn và server chạy giống nhau.", "Your machine and the server behave the same."],
    ["vps", 1, "Nơi web chạy thật.", "Where the site really runs.", ["heroku"]],
    ["caddy", 1, "Nhận tên miền và tự lo HTTPS.", "Answers on your domain and handles HTTPS by itself.", ["nginx"]],
    ["sentry", 0, "Báo cho bạn khi khách gặp lỗi.", "Tells you when a customer hits an error."]
  ]],
  data: ["Web quản lý dữ liệu", "A data management site", "Nhập từ Excel, lọc, phân quyền, xuất báo cáo cho nội bộ.", "Import from Excel, filter, set permissions and export reports for a team.", [
    ["python", 1, "Một ngôn ngữ cho cả xử lý dữ liệu lẫn server.", "One language for both data work and the server."],
    ["uv", 1, "Khóa phiên bản thư viện, máy nào cài cũng giống nhau.", "Pins library versions so every machine installs the same.", ["pip"]],
    ["git", 1, "Tạo repo trước khi viết code, để luôn quay lại được.", "Create the repo before coding, so you can always go back."],
    ["pandas", 1, "Đọc và làm sạch file Excel, CSV trước khi đưa vào database.", "Reads and cleans Excel and CSV files before they reach the database."],
    ["postgresql", 1, "Lưu dữ liệu có ràng buộc, nhiều người sửa cùng lúc được.", "Stores data with constraints and lets several people edit at once."],
    ["django", 1, "Có sẵn tài khoản, phân quyền và trang quản trị.", "Comes with accounts, permissions and an admin page.", ["laravel"]],
    ["html", 1, "Dựng bảng, bộ lọc và biểu mẫu.", "Builds the tables, filters and forms."],
    ["css", 1, "Cho bảng nhiều cột vẫn dễ đọc.", "Keeps wide tables easy to read."],
    ["htmx", 0, "Lọc, phân trang không tải lại trang mà vẫn ít JavaScript.", "Filters and pages without reloading, with little JavaScript.", ["alpinejs"]],
    ["d3", 0, "Khi cần biểu đồ vẽ riêng.", "For custom charts."],
    ["playwright", 0, "Thử đăng nhập và phân quyền sau mỗi lần sửa.", "Checks sign-in and permissions after each change."],
    ["vps", 1, "Nơi web chạy thật, dữ liệu nằm trên server của mình.", "Where the site runs, with the data on your own server."],
    ["caddy", 1, "Nhận tên miền và tự lo HTTPS.", "Answers on your domain and handles HTTPS by itself.", ["nginx"]],
    ["uptime-kuma", 0, "Báo khi web sập.", "Alerts you when the site goes down."]
  ]],
  app: ["App điện thoại chạy offline", "An offline mobile app", "Một bộ code cho Android và iOS, dữ liệu nằm trên máy.", "One codebase for Android and iOS, with data on the device.", [
    ["figma", 0, "Vẽ các màn hình và luồng bấm.", "Sketch the screens and how they connect.", ["penpot"]],
    ["dart", 1, "Ngôn ngữ của Flutter.", "The language Flutter uses."],
    ["git", 1, "Tạo repo trước khi viết code, để luôn quay lại được.", "Create the repo before coding, so you can always go back."],
    ["flutter", 1, "Dựng giao diện cho cả hai hệ máy.", "Builds the interface for both systems.", ["react-native"]],
    ["android-studio", 1, "Cho máy ảo và bộ công cụ Android.", "Provides the emulator and Android tools."],
    ["sqlite", 1, "Lưu dữ liệu ngay trên điện thoại.", "Keeps data on the phone itself."],
    ["github-actions", 0, "Tự chạy test mỗi lần push.", "Runs the tests on every push."],
    ["sentry", 0, "Gom lỗi từ máy người dùng.", "Collects errors from users' phones."],
    ["google-play", 1, "Đưa app tới người dùng Android.", "Gets the app to Android users."],
    ["app-store", 0, "Cần máy Mac và tài khoản Apple trả phí.", "Needs a Mac and a paid Apple account."]
  ]],
  ai: ["App desktop có AI chạy trên máy", "A desktop app with local AI", "Nhận ảnh, đọc hoặc phân loại mà không gửi gì lên mạng.", "Reads or sorts images without sending anything online.", [
    ["python", 1, "Phần lớn thư viện AI viết cho Python.", "Most AI libraries are written for Python."],
    ["uv", 1, "Cài đúng bản thư viện, máy nào cũng giống nhau.", "Installs exact library versions on every machine.", ["pip"]],
    ["git", 1, "Tạo repo trước khi viết code. File model để ngoài repo.", "Create the repo before coding, and keep model files out of it."],
    ["numpy", 1, "Ảnh và kết quả của model đều là mảng số.", "Images and model outputs are all arrays of numbers."],
    ["opencv", 1, "Cắt, xoay, làm sạch ảnh trước khi đưa vào model.", "Crops, rotates and cleans images before the model sees them."],
    ["huggingface", 1, "Tìm model có sẵn thay vì tự train.", "Find a ready model instead of training one."],
    ["llamacpp", 0, "Khi app cần thêm model ngôn ngữ chạy offline.", "When the app also needs an offline language model.", ["ollama"]],
    ["pytorch", 0, "Chỉ cần khi muốn train hoặc chỉnh model.", "Only needed to train or tune a model."],
    ["cuda", 0, "Chạy nhanh hơn trên card NVIDIA.", "Runs faster on NVIDIA cards."],
    ["windows", 1, "Đóng gói thành file cài và thử trên máy sạch.", "Package an installer and test it on a clean machine."],
    ["github", 1, "Nơi đăng bản tải về.", "Where you publish downloads."]
  ]],
  ext: ["Tiện ích trình duyệt", "A browser extension", "Thêm nút, sửa giao diện hoặc lấy dữ liệu trên trang có sẵn.", "Adds buttons, changes the look or collects data on existing pages.", [
    ["javascript", 1, "Ngôn ngữ duy nhất trình duyệt chạy trực tiếp.", "The one language browsers run directly."],
    ["html", 1, "Phải đọc được cấu trúc trang mới biết sửa chỗ nào.", "You need to read a page's structure to know what to change."],
    ["css", 1, "Chọn đúng phần tử cần sửa và chỉnh giao diện của nó.", "Picks the elements to change and restyles them."],
    ["git", 1, "Trang web đổi là code hỏng, nên cần lịch sử để so lại.", "Sites change and break your code, so you need history to compare."],
    ["typescript", 0, "Khi code dài, bắt lỗi trước khi chạy.", "For longer code, catches mistakes before running."],
    ["vite", 0, "Gộp nhiều file thành một bản để đăng.", "Bundles many files into one build to publish.", ["rollup"]],
    ["playwright", 0, "Mở trang thật và thử tiện ích tự động.", "Opens real pages and tries the extension automatically."],
    ["github", 1, "Để mã nguồn và nhận báo lỗi.", "Holds the source and receives bug reports."],
    ["chrome", 1, "Đăng lên Chrome Web Store.", "Publish on the Chrome Web Store."],
    ["firefox", 0, "Đăng thêm cho người dùng Firefox.", "Also publish for Firefox users."]
  ]],
  game: ["Game 2D đầu tay", "A first 2D game", "Một màn chơi hoàn chỉnh, đăng cho mọi người thử.", "One finished level, published for people to try.", [
    ["git", 1, "Tạo repo trước khi làm, để thử ý tưởng mà không sợ hỏng.", "Create the repo first, so you can try ideas without fear."],
    ["godot", 1, "Nhẹ, miễn phí, làm 2D thuận tay.", "Light, free and comfortable for 2D.", ["unity", "gamemaker"]],
    ["itch", 1, "Đăng miễn phí, chơi được ngay trên trình duyệt.", "Publish for free and let people play in the browser."],
    ["steam", 0, "Khi game đủ lớn để bán.", "When the game is big enough to sell."]
  ]],
  game3d: ["Game 3D đầu tay", "A first 3D game", "Một khu vực nhỏ đi lại được, có vật thể và một mục tiêu.", "One small area to walk around, with objects and a goal.", [
    ["git", 1, "Tạo repo trước khi làm. File model và texture nặng thì bật thêm Git LFS, phần mở rộng của Git cho file lớn.", "Create the repo first, and turn on Git LFS, Git's extension for large files, for models and textures."],
    ["csharp", 1, "Ngôn ngữ viết script trong Unity.", "The scripting language in Unity."],
    ["unity", 1, "Nhiều bài hướng dẫn và asset 3D có sẵn cho người mới.", "Plenty of tutorials and ready 3D assets for beginners.", ["unreal", "godot"]],
    ["visual-studio", 0, "Đặt breakpoint, debug thẳng vào game đang chạy.", "Set breakpoints and debug the running game.", ["jetbrains", "vscode"]],
    ["blender", 0, "Khi muốn tự làm model. Lúc đầu dùng asset có sẵn cũng được.", "For making your own models. Ready assets are fine at first."],
    ["itch", 1, "Đăng miễn phí để mọi người tải về thử.", "Publish for free so people can download and try it."],
    ["steam", 0, "Khi game đủ lớn để bán.", "When the game is big enough to sell.", ["epic"]]
  ]],
  // Tuyến vòng trên bản đồ: đi hết thì quay lại ga đầu.
  vong: ["Vòng đời phần mềm", "The software loop", "Đưa code ra cho người dùng chưa phải là hết: theo dõi, sửa rồi lại phát hành.", "Shipping is not the end: you watch it, fix it and ship again.", [
    ["github", 1, "Push code lên, mở pull request để người khác xem.", "Push your code and open a pull request for review.", ["gitlab"]],
    ["github-actions", 1, "Tự chạy test và build mỗi lần push. Lỗi thì dừng ở đây.", "Runs tests and the build on every push. A failure stops here.", ["jenkins"]],
    ["docker", 1, "Đóng gói app thành image, chạy đâu cũng giống nhau.", "Packs the app into an image that runs the same everywhere.", ["podman"]],
    ["kubernetes", 1, "Đưa bản mới lên server, hỏng thì quay về bản cũ. App nhỏ chỉ cần một VPS.", "Rolls out the new version and can go back if it breaks. A small app only needs a VPS.", ["vps"]],
    ["prometheus", 1, "Đo số request, độ trễ, RAM và báo khi vượt ngưỡng.", "Measures requests, latency and RAM, and drives alerts when limits are crossed."],
    ["sentry", 1, "Gom lỗi người dùng gặp, chỉ ra dòng code và release gây lỗi.", "Collects the errors users hit, with the line of code and release behind them."]
  ]]
};
