LESSONS["webpack"] = [
    ["Dùng webpack", "Using webpack", [
      ["Entry, loader, plugin", "Entry, loaders, plugins",
        "webpack chỉ hiểu JavaScript và JSON. Loader đổi loại file khác thành module, plugin can thiệp vào toàn bộ quá trình. Loader chạy từ phải sang trái.",
        "webpack understands only JavaScript and JSON. Loaders turn other files into modules and plugins act on the whole build. Loaders run right to left.",
        [[`const HtmlWebpackPlugin = require("html-webpack-plugin");

module.exports = {
  entry: "./src/index.js",
  output: { filename: "[name].[contenthash].js", clean: true },
  module: { rules: [
    { test: /\\.css$/, use: ["style-loader", "css-loader"] },
    { test: /\\.(png|svg)$/, type: "asset" }
  ] },
  plugins: [new HtmlWebpackPlugin({ template: "./src/index.html" })]
};`, ""]]],
      ["Tách bundle", "Code splitting",
        "`import()` tạo chunk tải khi cần. Tách thư viện ra chunk riêng để trình duyệt cache lâu hơn.",
        "`import()` creates a chunk loaded on demand. Put libraries in their own chunk so browsers cache them longer.",
        [[`button.onclick = async () => {
  const { openEditor } = await import("./editor.js");
  openEditor();
};
// webpack.config.js
optimization: { splitChunks: { chunks: "all" }, runtimeChunk: "single" }`, ""]]],
      ["Build chậm hoặc nặng", "Slow or heavy builds",
        "Bật cache trên đĩa để build lại nhanh. Xem bundle có gì trước khi tối ưu.",
        "Enable the disk cache for quick rebuilds. Look at what's in the bundle before optimising.",
        [[`npx webpack --mode production --json > stats.json
npx webpack-bundle-analyzer stats.json
npx webpack serve --mode development`, "", "sh"],
        [`module.exports = { cache: { type: "filesystem" }, devtool: "source-map" };`, ""]]]
    ]]
];
