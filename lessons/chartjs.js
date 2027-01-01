LESSONS["chartjs"] = [
    ["Dùng Chart.js", "Using Chart.js", [
      ["Biểu đồ đầu tiên", "A first chart",
        "Khung bao quanh phải có chiều cao. `chart.js/auto` nạp sẵn mọi loại.",
        "The surrounding box needs a height. `chart.js/auto` loads every chart type.",
        [[`<div style="position: relative; height: 300px">
  <canvas id="orders" role="img" aria-label="Orders per day: 12, 18, 9"></canvas>
</div>`, "", "html"],
        [`import Chart from "chart.js/auto";

new Chart(document.getElementById("orders"), {
  type: "bar",
  data: {
    labels: ["Mon", "Tue", "Wed"],
    datasets: [{ label: "Orders", data: [12, 18, 9], backgroundColor: "#2a9d8f" }],
  },
  options: { maintainAspectRatio: false, scales: { y: { beginAtZero: true } } },
});`, "", "js"]]],
      ["Cập nhật dữ liệu", "Updating the data",
        "Sửa mảng rồi gọi `update`, không cần vẽ lại từ đầu.",
        "Change the array and call `update`; there is no need to rebuild the chart.",
        [[`function addDay(chart, label, value) {
  chart.data.labels.push(label);
  chart.data.datasets[0].data.push(value);
  if (chart.data.labels.length > 7) {
    chart.data.labels.shift();
    chart.data.datasets[0].data.shift();
  }
  chart.update();
}`, "", "js"]]],
      ["Dùng trong React", "In React",
        "`react-chartjs-2` tự hủy biểu đồ khi component biến mất.",
        "`react-chartjs-2` destroys the chart when the component goes away.",
        [[`import "chart.js/auto";
import { Line } from "react-chartjs-2";

export function Visits({ days, counts }) {
  return (
    <div style={{ height: 300 }}>
      <Line
        data={{ labels: days, datasets: [{ label: "Visits", data: counts, tension: 0.3 }] }}
        options={{ maintainAspectRatio: false }}
      />
    </div>
  );
}`, "", "js"]]]
    ]]
];
