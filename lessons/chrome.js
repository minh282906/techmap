LESSONS["chrome"] = [
    ["Làm web trên Chromium", "Developing with Chromium", [
      ["DevTools", "DevTools",
        "Elements sửa CSS trực tiếp, Network xem từng request, Performance ghi lại việc gì làm trang giật. Tắt cache trong Network khi đang phát triển.",
        "Elements edits CSS live, Network shows each request and Performance records what makes a page stutter. Disable the cache in Network while developing.",
        [[`Ctrl+Shift+C   pick an element        Ctrl+Shift+P   command menu
$0             the selected element   $$("a")        query all
copy(obj)      copy to the clipboard  Esc            console drawer`, "", "text"]]],
      ["Core Web Vitals", "Core Web Vitals",
        "LCP dưới 2,5 giây, INP dưới 200 ms, CLS dưới 0,1. Lighthouse đo trên máy bạn, còn số liệu người dùng thật nằm trong báo cáo CrUX.",
        "LCP under 2.5 s, INP under 200 ms, CLS under 0.1. Lighthouse measures on your machine; real user data is in the CrUX report.",
        [[`import { onCLS, onINP, onLCP } from "web-vitals";

const send = (metric) => navigator.sendBeacon("/vitals", JSON.stringify(metric));
onLCP(send); onINP(send); onCLS(send);`, ""],
        [`npx lighthouse https://example.com --view`, "", "sh"]]],
      ["Extension", "Extensions",
        "Manifest V3 dùng service worker thay cho trang nền. Nạp thử ở `chrome://extensions` bằng Load unpacked. Xin ít quyền nhất, `activeTab` thường là đủ.",
        "Manifest V3 uses a service worker instead of a background page. Load it at `chrome://extensions` with Load unpacked. Request few permissions: `activeTab` is often enough.",
        [[`{
  "manifest_version": 3,
  "name": "Reading time",
  "version": "1.0",
  "permissions": ["activeTab", "scripting"],
  "action": { "default_title": "Count words" },
  "background": { "service_worker": "background.js" }
}`, ""]]]
    ]]
];
