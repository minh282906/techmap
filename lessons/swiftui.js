LESSONS["swiftui"] = [
    ["Dùng SwiftUI", "Using SwiftUI", [
      ["View và state", "Views and state",
        "View là struct mô tả giao diện. `@State` giữ dữ liệu riêng của view, `@Binding` cho view con sửa dữ liệu của cha qua dấu `$`.",
        "A view is a struct describing UI. `@State` holds a view's own data, and `@Binding` lets a child edit the parent's data through `$`.",
        [[`struct TodoRow: View {
    @Binding var todo: Todo
    var body: some View {
        Toggle(todo.title, isOn: $todo.done)
    }
}

struct TodoList: View {
    @State private var todos = [Todo(title: "Buy milk")]
    var body: some View {
        List($todos) { $todo in TodoRow(todo: $todo) }
    }
}`, ""]]],
      ["Model với @Observable", "Models with @Observable",
        "Từ iOS 17, macro `@Observable` thay cho `ObservableObject`. View chỉ vẽ lại khi thuộc tính nó đọc thay đổi.",
        "From iOS 17 the `@Observable` macro replaces `ObservableObject`. A view redraws only when a property it reads changes.",
        [[`@Observable @MainActor
final class Store {
    var users: [User] = []
    var error: String?
    func load() async {
        do { users = try await api.users() } catch { self.error = error.localizedDescription }
    }
}

struct UsersView: View {
    @State private var store = Store()
    var body: some View {
        List(store.users) { Text($0.name) }
            .task { await store.load() }     // cancelled when the view goes away
    }
}`, ""]]],
      ["Điều hướng", "Navigation",
        "`NavigationStack` điều hướng theo dữ liệu: đẩy một giá trị, khai báo màn hình cho kiểu của giá trị đó. Thứ tự modifier có ảnh hưởng, `padding` trước `background` khác với đặt sau.",
        "`NavigationStack` navigates by data: push a value and declare the screen for its type. Modifier order matters: `padding` before `background` differs from after.",
        [[`NavigationStack {
    List(users) { user in NavigationLink(user.name, value: user) }
        .navigationDestination(for: User.self) { UserDetail(user: $0) }
        .navigationTitle("Users")
}`, ""]]]
    ]]
];
