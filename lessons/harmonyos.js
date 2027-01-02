LESSONS["harmonyos"] = [
    ["Làm app HarmonyOS đầu tiên", "A first HarmonyOS app", [
      ["Trang đầu bằng ArkTS", "A first page in ArkTS",
        "Tạo project Empty Ability trong DevEco Studio rồi sửa Index.ets. Bấm Previewer để xem, chưa cần máy thật.",
        "Create an Empty Ability project in DevEco Studio and edit Index.ets. Previewer shows the result without a real device.",
        [[`@Entry
@Component
struct Index {
  @State count: number = 0;

  build() {
    Column() {
      Text(\`Count: \${this.count}\`).fontSize(40)
      Button('Add').onClick(() => { this.count++; })
    }
    .width('100%')
    .height('100%')
  }
}`, "", "ts"]]],
      ["Cài app lên máy bằng hdc", "Installing on a device with hdc",
        "hdc giống adb của Android. Bật Developer options trên máy trước, và file HAP phải được ký.",
        "hdc is like Android's adb. Turn on Developer options on the device first, and the HAP file must be signed.",
        [[`hdc list targets
hdc install example.hap
hdc shell`, "", "sh"]]]
    ]]
];
