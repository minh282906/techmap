LESSONS["svelte"] = [
    ["Dùng Svelte", "Using Svelte", [
      ["Rune", "Runes",
        "Svelte 5 dùng rune để đánh dấu state. `$state` theo dõi cả thao tác sửa object và mảng, `$derived` tự tính lại, `$effect` cho side effect.",
        "Svelte 5 marks state with runes. `$state` tracks object and array mutations too, `$derived` recomputes, and `$effect` handles side effects.",
        [[`<script>
  let items = $state([]);
  let left = $derived(items.filter((t) => !t.done).length);
  const add = (title) => items.push({ id: crypto.randomUUID(), title, done: false });
</script>

{#each items as t (t.id)}
  <label><input type="checkbox" bind:checked={t.done}> {t.title}</label>
{:else}
  <p>Nothing to do.</p>
{/each}
<p>{left} left</p>`, ""]]],
      ["Props và snippet", "Props and snippets",
        "`$props` nhận giá trị từ cha, sự kiện chỉ là props dạng hàm. Snippet thay cho slot, truyền được tham số.",
        "`$props` receives values from the parent, and events are just function props. Snippets replace slots and can take arguments.",
        [[`<script>
  let { title, onclose, children } = $props();
</script>

<section>
  <h2>{title}</h2>
  {@render children()}
  <button onclick={onclose}>Close</button>
</section>`, ""]]],
      ["SvelteKit", "SvelteKit",
        "Thư mục trong `src/routes` là URL. `load` trong `+page.server.js` chạy ở server, `actions` xử lý form và vẫn chạy khi tắt JavaScript.",
        "Folders in `src/routes` are URLs. `load` in `+page.server.js` runs on the server, and `actions` handle forms even without JavaScript.",
        [[`// src/routes/todos/+page.server.js
export const load = async ({ locals }) => ({ todos: await locals.db.todos() });

export const actions = {
  default: async ({ request, locals }) => {
    const form = await request.formData();
    await locals.db.add(form.get("title"));
  }
};`, ""]]]
    ]]
];
