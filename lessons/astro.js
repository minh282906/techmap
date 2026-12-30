LESSONS["astro"] = [
    ["Dùng Astro", "Using Astro", [
      ["Trang tĩnh", "Static pages",
        "Phần giữa hai dấu `---` chạy lúc build, không gửi xuống trình duyệt. Trang mặc định không có JavaScript.",
        "Code between the `---` fences runs at build time and never reaches the browser. Pages ship no JavaScript by default.",
        [[`---
import Layout from "../layouts/Layout.astro";
const posts = await fetch("https://api.example.com/posts").then((r) => r.json());
---
<Layout title="Blog">
  {posts.map((p) => <a href={\`/blog/\${p.slug}\`}>{p.title}</a>)}
</Layout>`, ""]]],
      ["Content collection", "Content collections",
        "Bài viết Markdown được kiểm tra theo schema lúc build, sai kiểu hoặc thiếu trường là báo lỗi ngay.",
        "Markdown posts are validated against a schema at build time, so a wrong type or missing field fails at once.",
        [[`// src/content.config.ts
import { defineCollection } from "astro:content";
import { z } from "astro/zod";
import { glob } from "astro/loaders";

const blog = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/blog" }),
  schema: z.object({ title: z.string(), date: z.coerce.date(), draft: z.boolean().default(false) })
});
export const collections = { blog };`, ""]]],
      ["Island", "Islands",
        "Component React, Vue, Svelte chỉ được hydrate khi có chỉ thị `client:*`. `client:visible` đợi tới lúc cuộn tới, hợp cho biểu đồ nằm cuối trang.",
        "React, Vue and Svelte components hydrate only with a `client:*` directive. `client:visible` waits until the component scrolls into view, which suits charts far down a page.",
        [[`---
import Search from "../components/Search.jsx";
import Chart from "../components/Chart.svelte";
---
<Search client:load />
<Chart client:visible data={points} />`, ""]]]
    ]]
];
