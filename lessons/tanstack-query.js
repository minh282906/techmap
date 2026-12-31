LESSONS["tanstack-query"] = [
    ["Đọc dữ liệu", "Reading data", [
      ["useQuery", "useQuery",
        "Khai báo `queryKey` để đặt tên cho dữ liệu và `queryFn` để tải nó. Thư viện trả về sẵn trạng thái đang tải, lỗi và dữ liệu. `fetch` không tự báo lỗi khi server trả 404 hay 500, nên phải tự kiểm tra `res.ok`.",
        "`queryKey` names the data and `queryFn` loads it. The library hands back the loading state, error and data. `fetch` doesn't fail on a 404 or 500, so check `res.ok` yourself.",
        [[`import { QueryClient, QueryClientProvider, useQuery } from "@tanstack/react-query";

const client = new QueryClient();

function Posts() {
  const { data, error, isPending } = useQuery({
    queryKey: ["posts"],
    queryFn: async () => {
      const res = await fetch("/api/posts");
      if (!res.ok) throw new Error("HTTP " + res.status);
      return res.json();
    }
  });
  if (isPending) return <p>Đang tải...</p>;
  if (error) return <p>Lỗi: {error.message}</p>;
  return <ul>{data.map((p) => <li key={p.id}>{p.title}</li>)}</ul>;
}

function App() {
  return <QueryClientProvider client={client}><Posts /></QueryClientProvider>;
}`, ""]]],
      ["Query key và tham số", "Query keys and parameters",
        "Biến nào `queryFn` dùng thì phải có trong key. Key đổi thì dữ liệu mới được tải, key cũ vẫn nằm trong cache nên quay lại là thấy ngay. `enabled` giữ query chờ tới khi có đủ tham số.",
        "Every variable `queryFn` uses belongs in the key. When the key changes, new data loads, while the old key stays cached so going back is instant. `enabled` holds a query until its parameters are ready.",
        [[`import { useQuery } from "@tanstack/react-query";

function Orders({ userId, page }) {
  const { data = [] } = useQuery({
    queryKey: ["orders", userId, page],
    queryFn: () => fetch(\`/api/users/\${userId}/orders?page=\${page}\`).then((r) => r.json()),
    enabled: userId != null
  });
  return <p>{data.length} đơn hàng</p>;
}`, ""]]],
      ["Khi nào dữ liệu bị coi là cũ", "When data counts as stale",
        "`staleTime` là thời gian dữ liệu còn mới, trong lúc đó không gọi lại API. Mặc định là 0 nên mở lại component hay quay lại tab là tải ngầm. `gcTime` là chuyện khác: dữ liệu không còn ai dùng thì giữ bao lâu trước khi xóa, mặc định 5 phút.",
        "`staleTime` is how long data stays fresh, and the API isn't called again during it. The default is 0, so remounting a component or returning to the tab refetches in the background. `gcTime` is different: how long unused data is kept before removal, 5 minutes by default.",
        [[`import { QueryClient } from "@tanstack/react-query";

const client = new QueryClient();
let calls = 0;
const load = (staleTime) => client.fetchQuery({
  queryKey: ["rate"],
  queryFn: async () => { calls++; return 25000; },
  staleTime
});

await load(60_000);
await load(60_000);
console.log("staleTime 1 phút:", calls);
await load(0);
console.log("staleTime 0:", calls);`, "staleTime 1 phút: 1\nstaleTime 0: 2"]]]
    ]],
    ["Ghi dữ liệu", "Writing data", [
      ["useMutation và invalidate", "useMutation and invalidation",
        "`useMutation` dùng cho thêm, sửa, xóa. Ghi xong thì gọi `invalidateQueries` để các query liên quan tự tải lại, không phải sửa danh sách bằng tay. `[\"posts\"]` khớp với mọi key bắt đầu bằng `posts`.",
        "`useMutation` is for creating, updating and deleting. Afterwards call `invalidateQueries` so related queries reload, instead of editing lists by hand. `[\"posts\"]` matches every key that starts with `posts`.",
        [[`import { useMutation, useQueryClient } from "@tanstack/react-query";

function AddPost() {
  const client = useQueryClient();
  const add = useMutation({
    mutationFn: (title) => fetch("/api/posts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title })
    }),
    onSuccess: () => client.invalidateQueries({ queryKey: ["posts"] })
  });
  return <button disabled={add.isPending} onClick={() => add.mutate("Bài mới")}>Thêm</button>;
}`, ""]]],
      ["Sửa thẳng trong cache", "Updating the cache directly",
        "Server đã trả về bản mới thì ghi luôn vào cache bằng `setQueryData`, khỏi tải lại. Phải trả về mảng hoặc object mới, không sửa cái cũ, nếu không React không biết là có thay đổi.",
        "If the server already returned the new version, write it to the cache with `setQueryData` instead of refetching. Return a new array or object rather than changing the old one, or React won't see the change.",
        [[`import { QueryClient } from "@tanstack/react-query";

const client = new QueryClient();
client.setQueryData(["posts"], [{ id: 1, title: "Cũ" }, { id: 2, title: "Hai" }]);

const saved = { id: 1, title: "Mới" };
client.setQueryData(["posts"], (old) => old.map((p) => (p.id === saved.id ? saved : p)));

console.log(client.getQueryData(["posts"]).map((p) => p.title).join(", "));`, "Mới, Hai"]]]
    ]]
];
