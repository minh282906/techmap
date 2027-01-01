LESSONS["strapi"] = [
    ["Dùng Strapi", "Using Strapi", [
      ["Tạo dự án", "Creating a project",
        "Mở `http://localhost:1337/admin` để tạo tài khoản quản lý.",
        "Open `http://localhost:1337/admin` to create the admin account.",
        [[`npx create-strapi@latest my-cms
cd my-cms
npm run develop`, "", "sh"]]],
      ["Lấy bài viết từ web", "Fetching articles from a site",
        "Token tạo trong Settings, chỉ cho quyền đọc. `populate` lấy thêm ảnh bìa.",
        "Create a read-only token in Settings. `populate` also fetches the cover image.",
        [[`const params = new URLSearchParams({
  "filters[slug][$eq]": "hello",
  "populate": "cover",
});

const res = await fetch(\`http://localhost:1337/api/articles?\${params}\`, {
  headers: { Authorization: \`Bearer \${process.env.STRAPI_TOKEN}\` },
});
if (!res.ok) throw new Error(\`Strapi: \${res.status}\`);
const { data } = await res.json();
console.log(data[0]?.title);`, "", "js"]]],
      ["Chạy thêm việc khi lưu", "Extra work on save",
        "Lifecycle chạy trước hoặc sau mỗi lần ghi. Ví dụ tự tạo đường dẫn từ tiêu đề.",
        "Lifecycles run before or after each write. Here the slug comes from the title.",
        [[`// src/api/article/content-types/article/lifecycles.js
module.exports = {
  beforeCreate(event) {
    const { data } = event.params;
    if (data.title && !data.slug) {
      data.slug = data.title
        .normalize("NFD").replace(/[\\u0300-\\u036f]/g, "")
        .toLowerCase().replace(/đ/g, "d")
        .replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    }
  },
};`, "", "js"]]]
    ]]
];
