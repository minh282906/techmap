LESSONS["alpinejs"] = [
    ["Dùng Alpine.js", "Using Alpine.js", [
      ["x-data và sự kiện", "x-data and events",
        "`x-data` khai báo state cho một vùng HTML. `@click` gắn sự kiện, `x-show` ẩn hiện, `:class` gắn thuộc tính theo state.",
        "`x-data` declares state for a piece of HTML. `@click` attaches events, `x-show` toggles visibility and `:class` binds attributes to state.",
        [[`<div x-data="{ open: false }" @keydown.escape="open = false">
  <button @click="open = !open" :aria-expanded="open">Menu</button>
  <ul x-show="open" @click.outside="open = false" x-cloak>
    <li><a href="/profile">Profile</a></li>
  </ul>
</div>`, ""]]],
      ["Danh sách và form", "Lists and forms",
        "`x-model` nối ô nhập với state, `x-for` đặt trên thẻ `template`. Thêm rule `[x-cloak] { display: none }` để không nháy lúc tải.",
        "`x-model` binds an input to state, and `x-for` goes on a `template` tag. Add `[x-cloak] { display: none }` to avoid a flash while loading.",
        [[`<div x-data="{ q: '', names: ['An', 'Binh', 'Chi'] }">
  <input x-model="q" placeholder="Filter">
  <template x-for="n in names.filter(n => n.toLowerCase().includes(q.toLowerCase()))" :key="n">
    <p x-text="n"></p>
  </template>
</div>`, ""]]],
      ["Tách component", "Extracting components",
        "Khi `x-data` dài hơn vài dòng thì chuyển vào `Alpine.data`. `Alpine.store` giữ state dùng chung toàn trang.",
        "When `x-data` grows past a few lines, move it to `Alpine.data`. `Alpine.store` holds state shared across the page.",
        [[`document.addEventListener("alpine:init", () => {
  Alpine.store("cart", { count: 0 });
  Alpine.data("addButton", (id) => ({
    busy: false,
    async add() {
      this.busy = true;
      await fetch(\`/cart/\${id}\`, { method: "POST" });
      this.$store.cart.count++;
      this.busy = false;
    }
  }));
});`, ""]]]
    ]]
];
