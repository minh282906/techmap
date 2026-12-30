LESSONS["flutter"] = [
    ["Dùng Flutter", "Using Flutter", [
      ["Widget và setState", "Widgets and setState",
        "Giao diện là cây widget bất biến. State nằm trong lớp `State`, gọi `setState` thì Flutter dựng lại phần cây đó. Thêm `const` cho widget không đổi để bỏ qua việc dựng lại.",
        "The UI is a tree of immutable widgets. State lives in a `State` class, and `setState` rebuilds that part of the tree. Mark unchanging widgets `const` to skip rebuilding them.",
        [[`class Counter extends StatefulWidget {
  const Counter({super.key});
  @override
  State<Counter> createState() => _CounterState();
}

class _CounterState extends State<Counter> {
  int count = 0;
  @override
  Widget build(BuildContext context) => Column(children: [
        Text('$count'),
        FilledButton(onPressed: () => setState(() => count++), child: const Text('Add')),
      ]);
}`, ""]]],
      ["Layout", "Layout",
        "Quy tắc: cha đưa giới hạn xuống, con chọn kích thước, cha đặt vị trí. Lỗi tràn vạch vàng đen thường sửa bằng `Expanded` trong `Row`, `Column`. Danh sách dài dùng `ListView.builder` để chỉ dựng dòng đang thấy.",
        "The rule: constraints go down, sizes go up, the parent sets the position. The yellow and black overflow stripes are usually fixed with `Expanded` in a `Row` or `Column`. Use `ListView.builder` for long lists so only visible rows are built.",
        [[`Row(children: [
  const Icon(Icons.person),
  Expanded(child: Text(user.name, overflow: TextOverflow.ellipsis)),
]);
ListView.builder(itemCount: users.length, itemBuilder: (context, i) => UserTile(users[i]));`, ""]]],
      ["Dữ liệu bất đồng bộ", "Async data",
        "Tạo `Future` trong `initState`, không tạo trong `build`, nếu không mỗi lần dựng lại sẽ gọi API một lần nữa. Kiểm tra `mounted` trước khi dùng `context` sau `await`.",
        "Create the `Future` in `initState`, not in `build`, or every rebuild calls the API again. Check `mounted` before using `context` after an `await`.",
        [[`late final Future<List<User>> users = api.fetchUsers();

@override
Widget build(BuildContext context) => FutureBuilder(
      future: users,
      builder: (context, snap) => switch (snap) {
        AsyncSnapshot(hasError: true) => Text('\${snap.error}'),
        AsyncSnapshot(hasData: true) => UserList(snap.data!),
        _ => const CircularProgressIndicator(),
      },
    );`, ""]]]
    ]],
    ["Đọc code AI viết", "Reading AI-written code", [
      ["Dùng context sau await", "Using context after await",
        "Trong lúc chờ mạng, người dùng có thể đã thoát màn hình. Dùng `context` hay `setState` lúc đó sẽ gây lỗi. Sau mỗi `await` trong State phải có `if (!mounted) return`.",
        "While the network call runs, the user may have left the screen. Using `context` or `setState` then throws. After every `await` in a State, add `if (!mounted) return`.",
        [[`Future<void> submit() async {
  setState(() => busy = true);
  final ok = await api.save(form);
  if (!mounted) return;
  setState(() => busy = false);
  if (ok) Navigator.of(context).pop();
}`, ""]]],
      ["Tạo mà không dọn", "Created but never disposed",
        "Controller, animation, subscription tạo trong State phải được hủy trong `dispose`. Đọc code thì đếm: có bao nhiêu thứ được tạo thì phải có bấy nhiêu dòng dọn. Tạo controller ngay trong `build` còn tệ hơn, vì chữ đang gõ mất mỗi lần vẽ lại.",
        "Controllers, animations and subscriptions made in a State must be released in `dispose`. When reading, count them: each thing created needs a matching cleanup. Creating a controller inside `build` is worse, since typed text vanishes on every rebuild.",
        [[`class _SearchState extends State<Search> {
  final query = TextEditingController();
  late final StreamSubscription sub = events.listen(onEvent);

  @override
  void dispose() {
    query.dispose();
    sub.cancel();
    super.dispose();
  }
}`, ""]]],
      ["Khóa API trong app", "API keys in the app",
        "File cài đặt giải nén được, nên mọi khóa nằm trong Dart hay `.env` đóng gói kèm đều bị đọc ra. `--dart-define` cũng không giấu được. Khóa bí mật phải ở server, app chỉ gọi server của mình.",
        "Anyone can unpack an app, so every key in Dart code or a bundled `.env` can be read. `--dart-define` doesn't hide it either. Keep secret keys on a server and let the app call that.",
        [[`grep -rnE "(api|secret)_?key" lib/ assets/ --include=*.dart --include=*.env -i
flutter analyze
flutter test`, "", "sh"]]]
    ]]
];
