LESSONS["nuxt"] = [
    ["Dùng Nuxt", "Using Nuxt", [
      ["Trang và auto-import", "Pages and auto-imports",
        "File trong `pages/` thành route, component và composable tự được import. Trong Nuxt 4 các thư mục này nằm trong `app/`.",
        "Files in `pages/` become routes, and components and composables are imported automatically. In Nuxt 4 these folders live inside `app/`.",
        [[`<!-- app/pages/posts/[id].vue -->
<script setup>
const route = useRoute();
const { data: post, error } = await useFetch(\`/api/posts/\${route.params.id}\`);
if (error.value) throw createError({ statusCode: 404 });
</script>

<template><h1>{{ post.title }}</h1></template>`, ""]]],
      ["Lấy dữ liệu", "Fetching data",
        "`useFetch` chạy ở server rồi chuyển kết quả xuống client, tránh gọi hai lần. `$fetch` trần chỉ nên dùng trong xử lý sự kiện.",
        "`useFetch` runs on the server and passes the result to the client, avoiding a double request. Use bare `$fetch` only in event handlers.",
        [[`const page = ref(1);
const { data, status, refresh } = await useFetch("/api/posts", { query: { page } });

async function remove(id) {
  await $fetch(\`/api/posts/\${id}\`, { method: "DELETE" });
  refresh();
}`, ""]]],
      ["Server route", "Server routes",
        "File trong `server/api` là endpoint chạy trên Nitro. Biến bí mật để trong `runtimeConfig`, chỉ phần `public` mới lộ ra client.",
        "Files in `server/api` are endpoints on Nitro. Put secrets in `runtimeConfig`; only the `public` part reaches the client.",
        [[`// server/api/posts/index.post.ts
export default defineEventHandler(async (event) => {
  const { title } = await readBody(event);
  if (!title) throw createError({ statusCode: 400, statusMessage: "Title is required" });
  const { dbUrl } = useRuntimeConfig(event);
  return savePost(dbUrl, title);
});`, ""]]]
    ]]
];
