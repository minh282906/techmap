LESSONS["steam"] = [
    ["Phát hành trên Steam", "Publishing on Steam", [
      ["Từ đăng ký tới ngày ra mắt", "From sign-up to launch",
        "Phí Steam Direct 100 USD cho mỗi game, được trả lại sau khi đạt 1.000 USD doanh thu. Trang Coming Soon phải mở ít nhất hai tuần trước ngày phát hành. Mở càng sớm càng tốt để gom wishlist.",
        "Steam Direct costs 100 USD per game, returned after 1,000 USD in revenue. The Coming Soon page must be up at least two weeks before release. Open it as early as you can to gather wishlists.",
        []],
      ["Đẩy bản build", "Uploading builds",
        "SteamPipe chỉ gửi phần thay đổi. Đẩy lên branch beta để thử, rồi chuyển sang `default` trong Steamworks.",
        "SteamPipe uploads only what changed. Push to a beta branch for testing, then move it to `default` in Steamworks.",
        [[`"AppBuild"
{
  "AppID" "480"
  "Desc" "1.2.0"
  "ContentRoot" "..\\build\\"
  "BuildOutput" "..\\output\\"
  "SetLive" "beta"
  "Depots" { "481" { "FileMapping" { "LocalPath" "*" "DepotPath" "." "recursive" "1" } } }
}`, ""],
        [`steamcmd +login builder +run_app_build ../scripts/app_build.vdf +quit`, "", "sh"]]],
      ["Steamworks SDK", "The Steamworks SDK",
        "SDK cho achievement, lưu cloud, workshop, multiplayer. Gọi `SteamAPI_RunCallbacks` đều đặn, thiếu nó thì không nhận được phản hồi nào.",
        "The SDK provides achievements, cloud saves, workshop and multiplayer. Call `SteamAPI_RunCallbacks` regularly, or no responses arrive.",
        [[`if (SteamAPI_RestartAppIfNecessary(480)) return 1;
if (!SteamAPI_Init()) return 1;

SteamUserStats()->SetAchievement("FIRST_WIN");
SteamUserStats()->StoreStats();

while (running) { SteamAPI_RunCallbacks(); update(); }
SteamAPI_Shutdown();`, ""]]]
    ]]
];
