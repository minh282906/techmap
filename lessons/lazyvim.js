LESSONS["lazyvim"] = [
    ["Dùng LazyVim", "Using LazyVim", [
      ["Cài", "Installing",
        "Sao lưu cấu hình cũ, chép bản khởi đầu về rồi bỏ thư mục `.git` để biến nó thành cấu hình của bạn.",
        "Back up your old config, clone the starter, then remove `.git` so the config becomes yours.",
        [[`mv ~/.config/nvim ~/.config/nvim.bak
mv ~/.local/share/nvim ~/.local/share/nvim.bak
git clone https://github.com/LazyVim/starter ~/.config/nvim
rm -rf ~/.config/nvim/.git
nvim`, "", "sh"]]],
      ["Phím chính", "Main keys",
        "Bấm phím cách rồi chờ, which-key hiện mọi lệnh tiếp theo.",
        "Press space and wait: which-key lists what comes next.",
        [[`<Space><Space>   find a file         <Space>/    search the project
<Space>e         file explorer       <Space>gg   lazygit
gd  gr           definition, references
<Space>ca        code action         <Space>cr   rename
<Space>l         plugin manager      :LazyExtras language packs`, "", "text"]]],
      ["Đổi theo ý mình", "Making it yours",
        "Mỗi file trong `lua/plugins/` được gộp với cấu hình mặc định. Ghi đè bằng `opts`, tắt bằng `enabled = false`.",
        "Every file in `lua/plugins/` merges with the defaults. Override with `opts` and disable with `enabled = false`.",
        [[`-- lua/plugins/custom.lua
return {
  { "LazyVim/LazyVim", opts = { colorscheme = "tokyonight-night" } },
  { "folke/flash.nvim", enabled = false },
  { "stevearc/conform.nvim", opts = { formatters_by_ft = { python = { "ruff_format" } } } },
}`, ""]]]
    ]]
];
