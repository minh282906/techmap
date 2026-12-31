LESSONS["zustand"] = [
    ["Dùng Zustand", "Using Zustand", [
      ["Tạo store và đọc", "Creating and reading a store",
        "`create` trả về một hook. State và hàm sửa state nằm chung một chỗ, sửa bằng `set`. Component truyền selector để chỉ lấy phần mình cần, phần khác đổi thì nó không render lại.",
        "`create` returns a hook. State and the functions that change it live together, and changes go through `set`. A component passes a selector to take only what it needs, so other changes don't rerender it.",
        [[`import { create } from "zustand";

const useCart = create((set) => ({
  items: [],
  add: (item) => set((s) => ({ items: [...s.items, item] })),
  clear: () => set({ items: [] })
}));

function CartButton() {
  const count = useCart((s) => s.items.length);
  const add = useCart((s) => s.add);
  return <button onClick={() => add({ id: 1, price: 50 })}>Giỏ hàng: {count}</button>;
}`, ""]]],
      ["Lấy nhiều trường cùng lúc", "Reading several fields",
        "Selector tạo object hoặc mảng mới mỗi lần thì Zustand luôn thấy là đã đổi. Từ bản 5, lỗi này làm React báo `Maximum update depth exceeded`. Bọc bằng `useShallow` để so từng trường.",
        "A selector that builds a new object or array every time always looks changed to Zustand. Since version 5 this makes React fail with `Maximum update depth exceeded`. Wrap it in `useShallow` to compare field by field.",
        [[`import { create } from "zustand";
import { useShallow } from "zustand/react/shallow";

const useUser = create(() => ({ name: "An", city: "Huế", visits: 3 }));

function Profile() {
  // Sai: useUser((s) => ({ name: s.name, city: s.city }))
  const { name, city } = useUser(useShallow((s) => ({ name: s.name, city: s.city })));
  return <p>{name}, {city}</p>;
}`, ""]]],
      ["Gọi API trong store", "Calling an API in the store",
        "Hàm trong store viết `async` được ngay, không cần middleware. Có kết quả thì gọi `set`. `get` đọc state hiện tại, ở đây dùng để không tải hai lần. Dữ liệu server nhiều thì nên giao cho TanStack Query.",
        "Functions in the store can be `async` with no middleware. Call `set` once the result arrives. `get` reads the current state, used here to avoid loading twice. With a lot of server data, use TanStack Query instead.",
        [[`import { create } from "zustand";

const usePosts = create((set, get) => ({
  posts: [],
  status: "idle",
  load: async () => {
    if (get().status === "loading") return;
    set({ status: "loading" });
    try {
      const res = await fetch("/api/posts");
      if (!res.ok) throw new Error(res.status);
      set({ posts: await res.json(), status: "done" });
    } catch {
      set({ status: "error" });
    }
  }
}));`, ""]]]
    ]],
    ["Ngoài component", "Outside components", [
      ["Đọc, sửa và theo dõi store", "Reading, changing and watching a store",
        "Store dùng được ở bất cứ đâu, không chỉ trong component: `getState` đọc, `setState` sửa, `subscribe` nghe thay đổi và trả về hàm để ngừng nghe. Tiện cho WebSocket, hàm gọi API và test.",
        "A store works anywhere, not only in components: `getState` reads, `setState` changes, and `subscribe` listens and returns a function that stops listening. Handy for WebSockets, API helpers and tests.",
        [[`import { create } from "zustand";

const useCounter = create((set) => ({
  count: 0,
  inc: () => set((s) => ({ count: s.count + 1 }))
}));

const stop = useCounter.subscribe((now, before) => console.log(before.count, "->", now.count));
useCounter.getState().inc();
useCounter.setState({ count: 10 });
stop();
useCounter.getState().inc();
console.log(useCounter.getState().count);`, "0 -> 1\n1 -> 10\n11"]]],
      ["Lưu lại sau khi tải trang", "Keeping state across reloads",
        "Middleware `persist` ghi state vào localStorage và đọc lại khi mở trang. `partialize` chọn phần cần lưu. Không lưu token hay mật khẩu ở đây, vì script nào chạy trên trang cũng đọc được localStorage.",
        "The `persist` middleware writes state to localStorage and reads it back when the page opens. `partialize` picks what to save. Don't keep tokens or passwords there, because any script on the page can read localStorage.",
        [[`import { create } from "zustand";
import { persist } from "zustand/middleware";

const useSettings = create(persist(
  (set) => ({
    theme: "dark",
    menuOpen: false,
    setTheme: (theme) => set({ theme })
  }),
  { name: "settings", partialize: (s) => ({ theme: s.theme }) }
));

useSettings.getState().setTheme("light");
console.log(localStorage.getItem("settings"));`, "{\"state\":{\"theme\":\"light\"},\"version\":0}"]]]
    ]]
];
