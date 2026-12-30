LESSONS["remix"] = [
    ["React Router ở framework mode", "React Router in framework mode", [
      ["Loader và action", "Loaders and actions",
        "`loader` lấy dữ liệu trước khi render, `action` xử lý form. Action chạy xong thì mọi loader đang dùng tự chạy lại, nên giao diện luôn khớp với server.",
        "`loader` fetches data before rendering and `action` handles forms. After an action, active loaders re-run, so the UI stays in step with the server.",
        [[`// app/routes/todos.tsx
export async function loader() { return { todos: await db.todos() }; }

export async function action({ request }: Route.ActionArgs) {
  const form = await request.formData();
  await db.add(String(form.get("title")));
  return { ok: true };
}

export default function Todos({ loaderData }: Route.ComponentProps) {
  return <Form method="post"><input name="title" />{loaderData.todos.length} items</Form>;
}`, ""]]],
      ["Route lồng nhau", "Nested routes",
        "Route con render vào `Outlet` của route cha. Các loader trong cùng nhánh chạy song song, và mỗi route có `ErrorBoundary` riêng nên lỗi một phần không làm sập cả trang.",
        "Child routes render into the parent's `Outlet`. Loaders in a branch run in parallel, and each route has its own `ErrorBoundary`, so one failure doesn't take down the page.",
        [[`// app/routes.ts
import { type RouteConfig, index, layout, route } from "@react-router/dev/routes";

export default [
  index("routes/home.tsx"),
  layout("routes/dashboard.tsx", [route("todos", "routes/todos.tsx")])
] satisfies RouteConfig;`, ""]]]
    ]]
];
