LESSONS["rollup"] = [
    ["Dùng Rollup", "Using Rollup", [
      ["Đóng gói thư viện", "Bundling a library",
        "Rollup hợp cho thư viện: đầu ra gọn và loại code không dùng tốt. Đánh dấu dependency là `external` để không đóng gói kèm.",
        "Rollup suits libraries: clean output and good tree shaking. Mark dependencies `external` so they aren't bundled in.",
        [[`import typescript from "@rollup/plugin-typescript";

export default {
  input: "src/index.ts",
  external: ["react", /^react\\//],
  output: [
    { file: "dist/index.js", format: "es", sourcemap: true },
    { file: "dist/index.cjs", format: "cjs", exports: "named" }
  ],
  plugins: [typescript()]
};`, ""]]],
      ["package.json cho thư viện", "package.json for a library",
        "`exports` chỉ rõ file cho từng cách import, `types` phải đứng đầu. `sideEffects: false` cho bundler của người dùng bỏ phần không dùng.",
        "`exports` maps each import style to a file, with `types` first. `sideEffects: false` lets users' bundlers drop unused parts.",
        [[`{
  "name": "my-lib",
  "type": "module",
  "exports": {
    ".": { "types": "./dist/index.d.ts", "import": "./dist/index.js", "require": "./dist/index.cjs" }
  },
  "files": ["dist"],
  "sideEffects": false,
  "peerDependencies": { "react": ">=18" }
}`, ""]]],
      ["Viết plugin", "Writing a plugin",
        "Plugin là object có các hook. Vite dùng chung giao diện này, nên nhiều plugin chạy được ở cả hai.",
        "A plugin is an object of hooks. Vite shares this interface, so many plugins work in both.",
        [[`export function textFiles() {
  return {
    name: "text-files",
    transform(code, id) {
      if (!id.endsWith(".txt")) return null;
      return { code: \`export default \${JSON.stringify(code)}\`, map: null };
    }
  };
}`, ""]]]
    ]]
];
