LESSONS["expo"] = [
    ["Dùng Expo", "Using Expo", [
      ["Tạo và chạy", "Create and run",
        "Quét mã QR bằng app Expo Go để xem trên điện thoại cùng mạng Wi-Fi. Khác mạng thì thêm `--tunnel`.",
        "Scan the QR code with the Expo Go app to see it on a phone on the same Wi-Fi. On another network, add `--tunnel`.",
        [[`npx create-expo-app@latest shop
cd shop
npx expo start
npx expo install expo-camera   # picks the version that fits your SDK`, "", "sh"]]],
      ["Màn hình theo file", "Screens from files",
        "Với Expo Router, mỗi file trong `app` là một màn hình. File này là `app/product/[id].tsx`, mở bằng đường dẫn `/product/42`.",
        "With Expo Router, each file in `app` is a screen. This one is `app/product/[id].tsx`, opened with the path `/product/42`.",
        [[`import { Link, useLocalSearchParams } from "expo-router";
import { Text, View } from "react-native";

export default function Product() {
  const { id } = useLocalSearchParams<{ id: string }>();
  return (
    <View>
      <Text>Product {id}</Text>
      <Link href="/">Back to shop</Link>
    </View>
  );
}`, ""]]],
      ["Build và cập nhật", "Build and update",
        "`build` tạo file cài đặt trên cloud, `submit` gửi lên store, `update` đẩy riêng phần JavaScript tới app đã cài.",
        "`build` makes the installable file in the cloud, `submit` sends it to the store, and `update` pushes only the JavaScript to installed apps.",
        [[`npm install --global eas-cli
eas login
eas build --platform all
eas submit --platform android
eas update --channel production --message "Fix cart total"`, "", "sh"]]]
    ]]
];
