LESSONS["k6"] = [
    ["Dùng k6", "Using k6", [
      ["Kịch bản đầu tiên", "A first scenario",
        "10 người dùng ảo trong 30 giây.",
        "10 virtual users for 30 seconds.",
        [[`import http from "k6/http";
import { check, sleep } from "k6";

export const options = { vus: 10, duration: "30s" };

export default function () {
  const res = http.get("http://localhost:3000/products");
  check(res, { "status is 200": (r) => r.status === 200 });
  sleep(1);
}`, "", "js"],
        [`k6 run load.js`, "", "sh"]]],
      ["Tăng dần và đặt ngưỡng", "Ramping up with thresholds",
        "Vượt ngưỡng thì k6 trả mã lỗi, CI dừng lại.",
        "If a threshold is crossed, k6 exits with an error and CI stops.",
        [[`export const options = {
  stages: [
    { duration: "1m", target: 50 },
    { duration: "3m", target: 200 },
    { duration: "1m", target: 0 },
  ],
  thresholds: {
    http_req_failed: ["rate<0.01"],
    http_req_duration: ["p(95)<400"],
  },
};`, "", "js"]]],
      ["Đọc kết quả", "Reading the results",
        "Xem ba dòng này trước.",
        "Look at these three lines first.",
        [[`http_req_duration   p(95)   95% of requests were faster than this
http_req_failed             share of requests that failed
http_reqs           /s      how many requests per second it served

Slow but no errors:  look at the database and CPU
Errors from some point: that is your limit`, "", "text"]]]
    ]]
];
