LESSONS["google-play"] = [
    ["Phát hành trên Google Play", "Publishing on Google Play", [
      ["Chuẩn bị", "Preparation",
        "Phí đăng ký 25 USD, trả một lần. Tài khoản cá nhân mới phải thử kín với một nhóm người dùng trong 14 ngày trước khi ra production, nên tính thời gian này vào kế hoạch.",
        "Registration costs 25 USD once. New personal accounts must run a closed test with a group of users for 14 days before production, so plan for it.",
        [[`./gradlew bundleRelease
bundletool build-apks --bundle=app-release.aab --output=app.apks --connected-device
bundletool install-apks --apks=app.apks`, "", "sh"]]],
      ["Các track và phát hành dần", "Tracks and staged rollouts",
        "Đi từ internal, closed, open rồi tới production. Phát hành cho một phần nhỏ người dùng trước, có lỗi thì dừng lại. Không quay về bản cũ được, phải đăng bản mới có `versionCode` cao hơn.",
        "Move through internal, closed and open to production. Release to a small share first and halt if something breaks. You can't roll back: publish a new build with a higher `versionCode`.",
        [[`internal   up to 100 testers, minutes to appear
closed     invited testers
open       anyone can join
production 5% -> 20% -> 50% -> 100%`, "", "text"]]],
      ["Lý do hay bị từ chối", "Common rejection reasons",
        "Khai Data safety không khớp với SDK thật sự dùng, xin quyền không cần thiết, thiếu cách xóa tài khoản, targetSdk quá cũ. Theo dõi tỉ lệ crash và ANR trong Android vitals vì nó ảnh hưởng tới thứ hạng.",
        "A Data safety form that doesn't match your SDKs, unneeded permissions, no way to delete an account, and an outdated targetSdk. Watch crash and ANR rates in Android vitals, since they affect ranking.",
        []]
    ]]
];
