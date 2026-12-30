LESSONS["neovim"] = [
    ["Dùng Neovim", "Using Neovim", [
      ["init.lua", "init.lua",
        "Neovim cấu hình bằng Lua ở `~/.config/nvim/init.lua`, trên Windows là `~/AppData/Local/nvim`. Phím của Vim giữ nguyên.",
        "Neovim is configured in Lua at `~/.config/nvim/init.lua`, or `~/AppData/Local/nvim` on Windows. Vim's keys stay the same.",
        [[`vim.g.mapleader = " "
vim.opt.number = true
vim.opt.expandtab = true
vim.opt.shiftwidth = 2
vim.opt.clipboard = "unnamedplus"

vim.keymap.set("n", "<leader>w", "<cmd>write<cr>", { desc = "Save" })
vim.api.nvim_create_autocmd("TextYankPost", {
  callback = function() vim.hl.on_yank() end,
})`, ""]]],
      ["LSP có sẵn", "Built-in LSP",
        "Từ bản 0.11, khai báo server bằng `vim.lsp.config` rồi bật bằng `vim.lsp.enable`. Phải tự cài chương trình language server. Lệnh `:checkhealth vim.lsp` cho biết vì sao server không chạy.",
        "Since 0.11, describe servers with `vim.lsp.config` and turn them on with `vim.lsp.enable`. You install the language server yourself. `:checkhealth vim.lsp` shows why one isn't running.",
        [[`vim.lsp.config("ts_ls", {
  cmd = { "typescript-language-server", "--stdio" },
  filetypes = { "typescript", "typescriptreact", "javascript" },
  root_markers = { "tsconfig.json", "package.json", ".git" },
})
vim.lsp.enable("ts_ls")
vim.keymap.set("n", "gd", vim.lsp.buf.definition)
-- defaults: K hover, grn rename, grr references, gra code action`, ""]]],
      ["Plugin", "Plugins",
        "lazy.nvim tải plugin khi cần và khóa phiên bản trong `lazy-lock.json`. Bắt đầu với vài plugin rồi thêm dần.",
        "lazy.nvim loads plugins on demand and pins versions in `lazy-lock.json`. Start with a few and add more later.",
        [[`require("lazy").setup({
  { "nvim-telescope/telescope.nvim", dependencies = { "nvim-lua/plenary.nvim" },
    keys = { { "<leader>f", "<cmd>Telescope find_files<cr>" } } },
  { "lewis6991/gitsigns.nvim", opts = {} },
})`, ""]]]
    ]]
];
