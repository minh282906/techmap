LESSONS["react"] = [
    ["Component và state", "Components and state", [
      ["Component, props, danh sách", "Components, props, lists",
        "Component là hàm nhận props và trả về JSX. Danh sách cần `key` ổn định, thường là id. Dùng index làm key sẽ khiến state gắn nhầm dòng khi thêm, xóa hoặc sắp xếp lại.",
        "A component is a function from props to JSX. Lists need stable `key`s, usually an id. Using the index attaches state to the wrong row when items are added, removed or reordered.",
        [[`function Todo({ title, done }) {
  return <li className={done ? "done" : ""}>{title}</li>;
}

function TodoList({ items }) {
  if (items.length === 0) return <p>Nothing to do.</p>;
  return <ul>{items.map((t) => <Todo key={t.id} {...t} />)}</ul>;
}`, ""]]],
      ["useState", "useState",
        "Không sửa trực tiếp state, luôn tạo giá trị mới. Khi giá trị mới phụ thuộc giá trị cũ thì truyền một hàm, vì React gộp nhiều lần cập nhật lại.",
        "Never mutate state; create a new value. When the new value depends on the old one, pass a function, because React batches updates.",
        [[`const [items, setItems] = useState([]);

const add = (title) => setItems((old) => [...old, { id: crypto.randomUUID(), title }]);
const toggle = (id) => setItems((old) => old.map((t) => t.id === id ? { ...t, done: !t.done } : t));
const left = items.filter((t) => !t.done).length;   // derive it, don't store it`, ""]]],
      ["useEffect", "useEffect",
        "Effect dùng để đồng bộ với thứ nằm ngoài React: mạng, timer, DOM API. Trả về hàm dọn dẹp. Giá trị tính được từ props và state thì tính luôn khi render, không cần effect.",
        "Effects synchronise with things outside React: network, timers, DOM APIs. Return a cleanup function. Values you can compute from props and state belong in render, not an effect.",
        [[`useEffect(() => {
  const control = new AbortController();
  fetch(\`/api/users/\${id}\`, { signal: control.signal })
    .then((r) => r.json()).then(setUser)
    .catch((e) => { if (e.name !== "AbortError") setError(e); });
  return () => control.abort();
}, [id]);`, ""]]]
    ]],
    ["Tổ chức app", "Structuring an app", [
      ["Hook riêng", "Custom hooks",
        "Tách logic dùng lại vào hàm bắt đầu bằng `use`. Hook chỉ được gọi ở cấp cao nhất của component, không gọi trong `if` hay vòng lặp.",
        "Move reusable logic into functions that start with `use`. Call hooks only at the top level of a component, never inside an `if` or a loop.",
        [[`function useDebounced(value, delay = 300) {
  const [slow, setSlow] = useState(value);
  useEffect(() => {
    const id = setTimeout(() => setSlow(value), delay);
    return () => clearTimeout(id);
  }, [value, delay]);
  return slow;
}`, ""]]],
      ["Context", "Context",
        "Context truyền giá trị xuống sâu mà không qua từng tầng props: theme, ngôn ngữ, người dùng. Mọi component đọc context đều render lại khi giá trị đổi, nên không để state đổi liên tục vào đó.",
        "Context passes values deep without threading props: theme, language, user. Every reader re-renders when the value changes, so keep fast-changing state out of it.",
        [[`const Theme = createContext("dark");

function App() {
  return <Theme value="light"><Toolbar /></Theme>;   // React 19
}
function Toolbar() {
  const theme = useContext(Theme);
  return <div data-theme={theme}>...</div>;
}`, ""]]],
      ["Hiệu năng", "Performance",
        "Đo bằng React DevTools Profiler trước khi tối ưu. Cách rẻ nhất là hạ state xuống gần nơi dùng. React Compiler tự memo hóa, nên dự án có bật nó ít khi cần `useMemo` và `memo` viết tay.",
        "Measure with the React DevTools Profiler first. The cheapest fix is moving state closer to where it's used. React Compiler memoises automatically, so projects using it rarely need manual `useMemo` or `memo`.",
        [[`const Row = memo(function Row({ item, onPick }) {
  return <li onClick={() => onPick(item.id)}>{item.name}</li>;
});

const sorted = useMemo(() => items.toSorted(byName), [items]);
const Chart = lazy(() => import("./Chart"));   // loaded only when rendered`, ""]]]
    ]],
    ["Đọc code AI viết", "Reading AI-written code", [
      ["Effect thừa", "Unneeded effects",
        "Đây là lỗi AI viết React hay mắc nhất: lưu một giá trị tính được vào state rồi đồng bộ bằng effect. Kết quả là render hai lần và có lúc hiện số cũ. Tính thẳng khi render.",
        "This is the most common flaw in AI-written React: storing a computable value in state and syncing it with an effect. It renders twice and briefly shows the old number. Compute it during render.",
        [[`// before
const [total, setTotal] = useState(0);
useEffect(() => { setTotal(items.reduce((s, i) => s + i.price, 0)); }, [items]);

// after
const total = items.reduce((s, i) => s + i.price, 0);`, ""]]],
      ["Giá trị cũ trong closure", "Stale values in closures",
        "Timer giữ `count` của lần render đầu, nên số đứng ở 1. Dòng `eslint-disable` cạnh mảng dependency gần như luôn che một lỗi kiểu này.",
        "The timer keeps `count` from the first render, so the number stops at 1. An `eslint-disable` next to a dependency array almost always hides a bug like this.",
        [[`useEffect(() => {
  const id = setInterval(() => setCount(count + 1), 1000);      // always 0 + 1
  return () => clearInterval(id);
  // eslint-disable-next-line react-hooks/exhaustive-deps
}, []);

const id = setInterval(() => setCount((c) => c + 1), 1000);     // correct`, ""]]],
      ["Vòng lặp gọi API", "Endless requests",
        "Object tạo trong component là object mới ở mỗi lần render, nên effect phụ thuộc vào nó chạy mãi. Mở tab Network: thấy cùng một request lặp lại không ngừng là gặp lỗi này.",
        "An object created in a component is new on every render, so an effect depending on it runs forever. Open the Network tab: the same request repeating nonstop is this bug.",
        [[`const filter = { status };                                  // new object each render
useEffect(() => { load(filter).then(setRows); }, [filter]); // loops

useEffect(() => { load({ status }).then(setRows); }, [status]);`, ""]]]
    ]]
];
