LESSONS["vite"] = [
    ["Dùng Vite", "Using Vite", [
      ["Dev và build", "Dev and build",
        "Lúc dev, Vite đưa thẳng ES module cho trình duyệt nên khởi động nhanh. Vite không kiểm tra kiểu TypeScript, phải chạy `tsc` riêng.",
        "In development Vite serves ES modules straight to the browser, so it starts fast. Vite doesn't type-check TypeScript; run `tsc` separately.",
        [[`npm create vite@latest shop -- --template react-ts
npm run dev
npx tsc --noEmit && npx vite build
npx vite preview`, "", "sh"]]],
      ["Cấu hình", "Configuration",
        "`server.proxy` chuyển request API sang backend để khỏi vướng CORS khi dev. `base` cần đặt khi web nằm trong thư mục con.",
        "`server.proxy` forwards API calls to your backend and avoids CORS in development. Set `base` when the site lives in a subfolder.",
        [[`import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  base: "/shop/",
  resolve: { alias: { "@": "/src" } },
  server: { proxy: { "/api": "http://localhost:8000" } }
});`, ""]]],
      ["Biến môi trường và tài nguyên", "Env variables and assets",
        "Chỉ biến bắt đầu bằng `VITE_` mới có trong code, và giá trị nằm công khai trong bundle. Vì vậy không để khóa bí mật ở đó.",
        "Only variables starting with `VITE_` reach your code, and their values are public in the bundle. Never put secrets there.",
        [[`const api = import.meta.env.VITE_API_URL;
import logo from "./logo.svg";                       // hashed URL
const pages = import.meta.glob("./pages/*.tsx");     // lazy imports
if (import.meta.env.DEV) console.log("dev only");`, ""]]]
    ]]
];
