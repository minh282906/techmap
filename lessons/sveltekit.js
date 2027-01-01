LESSONS["sveltekit"] = [
    ["Dùng SvelteKit", "Using SvelteKit", [
      ["Tạo dự án", "Creating a project",
        "Mỗi thư mục trong `src/routes` là một đường dẫn.",
        "Each folder in `src/routes` is a path.",
        [[`npx sv create my-site
cd my-site
npm install
npm run dev`, "", "sh"],
        [`src/routes/+page.svelte             /
src/routes/about/+page.svelte       /about
src/routes/products/[id]/+page.svelte   /products/42
src/routes/api/health/+server.js    an API`, "", "text"]]],
      ["Lấy dữ liệu ở server", "Loading data on the server",
        "Hàm `load` chạy trước khi trang hiện, kết quả nằm trong `data`.",
        "`load` runs before the page appears, and its result is in `data`.",
        [[`// src/routes/products/[id]/+page.server.js
import { error } from "@sveltejs/kit";
import { getProduct } from "$lib/server/db";

export async function load({ params }) {
  const product = await getProduct(params.id);
  if (!product) error(404, "Not found");
  return { product };
}`, "", "js"],
        [`<script>
  let { data } = $props();
</script>

<h1>{data.product.name}</h1>
<p>{data.product.price}</p>`, "", "html"]]],
      ["Xử lý form", "Handling a form",
        "Form vẫn gửi được khi JavaScript chưa tải. `use:enhance` chỉ làm cho nó mượt hơn.",
        "The form works before JavaScript loads. `use:enhance` only makes it smoother.",
        [[`// +page.server.js
import { fail } from "@sveltejs/kit";

export const actions = {
  default: async ({ request }) => {
    const email = (await request.formData()).get("email");
    if (!email?.includes("@")) return fail(400, { message: "Check your email" });
    return { success: true };
  },
};`, "", "js"],
        [`<script>
  import { enhance } from "$app/forms";
  let { form } = $props();
</script>

<form method="POST" use:enhance>
  <input name="email" type="email" required />
  <button>Join</button>
</form>
{#if form?.message}<p role="alert">{form.message}</p>{/if}`, "", "html"]]]
    ]]
];
