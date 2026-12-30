LESSONS["solidjs"] = [
    ["Dùng SolidJS", "Using SolidJS", [
      ["Signal", "Signals",
        "Component chỉ chạy một lần. Đọc signal bằng cách gọi hàm, nơi nào gọi thì chỉ nơi đó cập nhật. Đọc ngoài JSX hoặc effect thì giá trị không được theo dõi.",
        "A component runs once. Read a signal by calling it, and only the places that call it update. Reads outside JSX or effects aren't tracked.",
        [[`function Counter() {
  const [count, setCount] = createSignal(0);
  const double = () => count() * 2;
  createEffect(() => console.log("count is", count()));
  return <button onClick={() => setCount((c) => c + 1)}>{count()} / {double()}</button>;
}`, ""]]],
      ["Danh sách và điều kiện", "Lists and conditions",
        "Dùng `For` và `Show` thay cho `map` và `&&` để DOM được giữ lại. Không destructure props vì sẽ mất tính phản ứng.",
        "Use `For` and `Show` instead of `map` and `&&` so DOM nodes are kept. Don't destructure props, or they lose reactivity.",
        [[`function List(props) {
  return (
    <Show when={props.items.length} fallback={<p>Empty</p>}>
      <ul><For each={props.items}>{(item) => <li>{item.name}</li>}</For></ul>
    </Show>
  );
}`, ""]]],
      ["Store", "Stores",
        "Store dành cho object lồng nhau, cập nhật đúng một trường mà không render lại cả danh sách.",
        "Stores suit nested objects: updating one field doesn't touch the rest of the list.",
        [[`const [state, setState] = createStore({ todos: [{ id: 1, done: false }] });
setState("todos", (t) => t.id === 1, "done", true);
setState("todos", state.todos.length, { id: 2, done: false });`, ""]]]
    ]]
];
