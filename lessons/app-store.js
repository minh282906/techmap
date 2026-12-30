LESSONS["app-store"] = [
    ["Phát hành trên App Store", "Publishing on the App Store", [
      ["Tài khoản và chữ ký", "Accounts and signing",
        "Phí 99 USD mỗi năm. Certificate xác nhận bạn là ai, provisioning profile gắn app với certificate và quyền. Để Xcode tự quản lý ký cho tới khi có CI.",
        "The fee is 99 USD a year. A certificate proves who you are, and a provisioning profile ties the app to it and its capabilities. Let Xcode manage signing until you have CI.",
        [[`xcodebuild archive -scheme Shop -archivePath build/Shop.xcarchive
xcodebuild -exportArchive -archivePath build/Shop.xcarchive \\
  -exportOptionsPlist ExportOptions.plist -exportPath build`, "", "sh"]]],
      ["TestFlight và phát hành", "TestFlight and release",
        "Người trong đội thử được ngay, người ngoài cần một lượt duyệt beta. Chọn phased release để đưa bản cập nhật ra dần trong 7 ngày.",
        "Team members can test at once, and external testers need a beta review. Choose phased release to roll an update out over 7 days.",
        [[`lane :beta do
  increment_build_number
  build_app(scheme: "Shop")
  upload_to_testflight
end`, ""]]],
      ["Qua vòng duyệt", "Getting through review",
        "Cung cấp tài khoản demo hoạt động. Lỗi hay gặp: app crash, bán hàng số không qua In-App Purchase, có đăng ký tài khoản nhưng không cho xóa, thiếu mô tả quyền. Bị từ chối thì trả lời ngay trong App Store Connect.",
        "Provide a working demo account. Frequent problems are crashes, digital goods sold outside In-App Purchase, sign-up with no account deletion and missing permission text. Reply to rejections in App Store Connect.",
        []]
    ]]
];
