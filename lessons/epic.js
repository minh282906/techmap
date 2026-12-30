LESSONS["epic"] = [
    ["Phát hành trên Epic Games Store", "Publishing on the Epic Games Store", [
      ["Quy trình", "The process",
        "Đăng ký tổ chức trong Dev Portal, trả phí nộp game, rồi tạo sản phẩm, trang store và bản build. Epic duyệt nội dung trước khi mở bán. Nếu bán ở nhiều store, giữ cùng một bộ hình và mô tả để đỡ công cập nhật.",
        "Register an organisation in the Dev Portal, pay the submission fee, then create the product, store page and build. Epic reviews the content before it goes on sale. If you sell on several stores, keep one set of images and copy to save work.",
        []],
      ["Đẩy bản build", "Uploading builds",
        "BuildPatchTool tải lên theo từng phần thay đổi. Khóa bí mật nên truyền qua biến môi trường.",
        "BuildPatchTool uploads only changed chunks. Pass the client secret through an environment variable.",
        [[`BuildPatchTool -mode=UploadBinary \\
  -OrganizationId="<org>" -ProductId="<product>" -ArtifactId="<artifact>" \\
  -ClientId="<client>" -ClientSecretEnvVar=EPIC_CLIENT_SECRET \\
  -BuildRoot="./build" -CloudDir="./cloud" \\
  -BuildVersion="1.2.0-win" -AppLaunch="Game.exe" -AppArgs=""`, "", "sh"]]],
      ["Epic Online Services", "Epic Online Services",
        "EOS cho lobby, matchmaking, achievement, chống gian lận và chạy được trên mọi nền tảng, kể cả game bán ở Steam. Tách product cho dev và bản thật để dữ liệu không lẫn.",
        "EOS offers lobbies, matchmaking, achievements and anti-cheat on any platform, including games sold on Steam. Separate development from live so data doesn't mix.",
        []]
    ]]
];
