LESSONS["capacitor"] = [
    ["Dùng Capacitor", "Using Capacitor", [
      ["Thêm vào web có sẵn", "Adding it to an existing site",
        "`webDir` là thư mục web sau khi build, với Vite là `dist`.",
        "`webDir` is the built site's folder, `dist` with Vite.",
        [[`npm install @capacitor/core
npm install -D @capacitor/cli
npx cap init "My Shop" com.example.shop --web-dir dist
npm install @capacitor/android @capacitor/ios
npx cap add android
npm run build && npx cap sync
npx cap open android`, "", "sh"]]],
      ["Gọi camera", "Using the camera",
        "Cùng một hàm cho cả iOS, Android. Phải khai báo lý do xin quyền trong `Info.plist` của iOS.",
        "One function for both iOS and Android. iOS needs a permission reason in `Info.plist`.",
        [[`import { Camera, CameraResultType } from "@capacitor/camera";

export async function takePhoto() {
  const photo = await Camera.getPhoto({
    quality: 80,
    resultType: CameraResultType.Uri,
  });
  return photo.webPath; // use as <img src>
}`, "", "ts"]]],
      ["Biết đang chạy ở đâu", "Knowing where it runs",
        "Cùng code chạy cả trên trình duyệt, nên kiểm tra trước khi dùng thứ chỉ app mới có.",
        "The same code also runs in a browser, so check before using app-only features.",
        [[`import { Capacitor } from "@capacitor/core";

if (Capacitor.isNativePlatform()) {
  console.log("App on", Capacitor.getPlatform()); // "ios" or "android"
} else {
  console.log("Running in a browser");
}`, "", "ts"]]]
    ]]
];
