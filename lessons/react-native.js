LESSONS["react-native"] = [
    ["Dùng React Native", "Using React Native", [
      ["Component gốc", "Core components",
        "Không có HTML: dùng `View`, `Text`, `Pressable`. Chữ phải nằm trong `Text`. Style là object, flexbox mặc định xếp theo cột.",
        "There's no HTML: use `View`, `Text` and `Pressable`. Text must sit inside `Text`. Styles are objects, and flexbox defaults to a column.",
        [[`import { Pressable, StyleSheet, Text, View } from "react-native";

export function Row({ name, onPress }) {
  return (
    <Pressable onPress={onPress} style={({ pressed }) => [styles.row, pressed && { opacity: 0.6 }]}>
      <Text style={styles.name}>{name}</Text>
    </Pressable>
  );
}
const styles = StyleSheet.create({ row: { padding: 16 }, name: { fontSize: 16 } });`, ""]]],
      ["Expo", "Expo",
        "Tài liệu React Native khuyên bắt đầu bằng Expo. Expo Router dùng file làm màn hình, EAS build app iOS trên cloud nên không bắt buộc có máy Mac.",
        "React Native's docs recommend starting with Expo. Expo Router turns files into screens, and EAS builds iOS apps in the cloud, so a Mac isn't required.",
        [[`npx create-expo-app@latest shop
cd shop && npx expo start
npx expo install expo-camera      # picks a compatible version
npx eas-cli build --platform ios`, "", "sh"]]],
      ["Danh sách và nền tảng", "Lists and platforms",
        "`FlatList` chỉ render phần gần màn hình, đừng `map` hàng trăm phần tử trong `ScrollView`. Khác biệt giữa hai hệ xử lý bằng `Platform` hoặc đuôi file `.ios.tsx`, `.android.tsx`.",
        "`FlatList` renders only rows near the screen; don't `map` hundreds of items in a `ScrollView`. Handle platform differences with `Platform` or `.ios.tsx` and `.android.tsx` files.",
        [[`<FlatList
  data={users}
  keyExtractor={(u) => u.id}
  renderItem={({ item }) => <Row name={item.name} />}
  onEndReached={loadMore}
/>
const shadow = Platform.select({ ios: { shadowOpacity: 0.2 }, android: { elevation: 4 } });`, ""]]]
    ]]
];
