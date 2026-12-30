LESSONS["jetpack-compose"] = [
    ["Dùng Jetpack Compose", "Using Jetpack Compose", [
      ["Composable và remember", "Composables and remember",
        "Hàm `@Composable` mô tả giao diện và được gọi lại khi state nó đọc thay đổi. `remember` giữ giá trị giữa các lần gọi, `rememberSaveable` giữ cả khi xoay màn hình.",
        "A `@Composable` function describes UI and re-runs when state it reads changes. `remember` keeps a value between runs, and `rememberSaveable` survives screen rotation.",
        [[`@Composable
fun Counter() {
    var count by rememberSaveable { mutableIntStateOf(0) }
    Column(Modifier.padding(16.dp)) {
        Text("Count: $count")
        Button(onClick = { count++ }) { Text("Add") }
    }
}`, ""]]],
      ["State hoisting và ViewModel", "State hoisting and ViewModel",
        "Đưa state lên cha, composable con chỉ nhận giá trị và callback. State của màn hình nằm trong `ViewModel`, phát ra bằng `StateFlow`.",
        "Lift state to the parent so children take only values and callbacks. Screen state lives in a `ViewModel` exposed as a `StateFlow`.",
        [[`class UsersViewModel(private val repo: UserRepo) : ViewModel() {
    val users = repo.users()
        .stateIn(viewModelScope, SharingStarted.WhileSubscribed(5_000), emptyList())
}

@Composable
fun UsersScreen(vm: UsersViewModel = viewModel()) {
    val users by vm.users.collectAsStateWithLifecycle()
    UserList(users, onPick = { })
}`, ""]]],
      ["Danh sách và side effect", "Lists and side effects",
        "`LazyColumn` chỉ dựng dòng đang thấy, thêm `key` để giữ state đúng dòng. Việc bất đồng bộ đặt trong `LaunchedEffect`, tự hủy khi khóa đổi hoặc màn hình đóng.",
        "`LazyColumn` builds only visible rows; add a `key` to keep state on the right row. Put async work in `LaunchedEffect`, which cancels when its key changes or the screen closes.",
        [[`@Composable
fun UserList(users: List<User>, onPick: (User) -> Unit) {
    LazyColumn {
        items(users, key = { it.id }) { user ->
            Text(user.name, Modifier.fillMaxWidth().clickable { onPick(user) }.padding(16.dp))
        }
    }
}`, ""]]]
    ]]
];
