LESSONS["rspack"] = [
    ["Dùng Rspack", "Using Rspack", [
      ["Tạo dự án mới", "Starting a project",
        "App web thì dùng Rsbuild cho gọn. Muốn tự cấu hình từng phần thì tạo thẳng bằng Rspack.",
        "For a web app, Rsbuild keeps things short. To control every setting, create a plain Rspack project.",
        [[`npm create rsbuild@latest

# plain Rspack
npm create rspack@latest`, "", "sh"]]],
      ["Chuyển từ webpack sang", "Moving from webpack",
        "Cài gói mới, đổi tên file cấu hình, rồi đổi lệnh trong package.json.",
        "Install the packages, rename the config file, then change the scripts in package.json.",
        [[`npm remove webpack webpack-cli webpack-dev-server
npm add -D @rspack/core @rspack/cli @rspack/dev-server
mv webpack.config.js rspack.config.js

npx rspack dev
npx rspack build`, "", "sh"]]],
      ["Xử lý TypeScript và JSX", "Handling TypeScript and JSX",
        "Loader có sẵn này thay cho babel-loader và ts-loader.",
        "This built-in loader replaces babel-loader and ts-loader.",
        [[`export default {
  entry: "./src/index.tsx",
  resolve: { extensions: ["...", ".ts", ".tsx"] },
  module: {
    rules: [{
      test: /\\.(?:js|jsx|ts|tsx)$/,
      exclude: /node_modules/,
      loader: "builtin:swc-loader",
      options: { detectSyntax: "auto" },
      type: "javascript/auto"
    }]
  }
};`, "", "js"]]]
    ]]
];
