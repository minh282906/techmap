LESSONS["vitepress"] = [
    ["Dùng VitePress", "Using VitePress", [
      ["Dựng trang", "Setting up",
        "Trình hướng dẫn hỏi vài câu rồi tạo file. `@next` là bản 2 alpha; bỏ đi nếu muốn bản 1 ổn định.",
        "The wizard asks a few questions and creates the files. `@next` is the version 2 alpha; drop it for stable version 1.",
        [[`npm add -D vitepress@next
npx vitepress init
npm run docs:dev`, "", "sh"]]],
      ["Menu và thanh bên", "Menu and sidebar",
        "Sửa trong `docs/.vitepress/config.mjs`.",
        "Edit `docs/.vitepress/config.mjs`.",
        [[`export default {
  title: 'My Lib',
  description: 'Docs for My Lib',
  themeConfig: {
    search: { provider: 'local' },
    nav: [{ text: 'Guide', link: '/guide/' }],
    sidebar: [
      { text: 'Start', items: [
        { text: 'Install', link: '/guide/install' },
        { text: 'First steps', link: '/guide/first-steps' }
      ] }
    ]
  }
}`, "", "js"]]]
    ]]
];
