LESSONS["d3"] = [
    ["Dùng D3", "Using D3", [
      ["Scale và trục", "Scales and axes",
        "Scale đổi dữ liệu thành toạ độ. Trục y trên màn hình đi xuống nên range viết ngược.",
        "Scales turn data into coordinates. Screen y grows downwards, so its range is reversed.",
        [[`const x = d3.scaleBand().domain(data.map((d) => d.name)).range([40, 600]).padding(0.2);
const y = d3.scaleLinear().domain([0, d3.max(data, (d) => d.value)]).nice().range([280, 20]);

svg.append("g").attr("transform", "translate(0,280)").call(d3.axisBottom(x));
svg.append("g").attr("transform", "translate(40,0)").call(d3.axisLeft(y));`, ""]]],
      ["Data join", "The data join",
        "`join` tạo, cập nhật và xóa phần tử cho khớp dữ liệu. Truyền hàm khóa để D3 nhận ra cùng một dòng khi dữ liệu đổi thứ tự.",
        "`join` creates, updates and removes elements to match the data. Pass a key function so D3 recognises the same row when the order changes.",
        [[`svg.selectAll("rect").data(data, (d) => d.name).join("rect")
  .attr("x", (d) => x(d.name))
  .attr("width", x.bandwidth())
  .transition().duration(400)
  .attr("y", (d) => y(d.value))
  .attr("height", (d) => y(0) - y(d.value));`, ""]]],
      ["Dùng chung với React", "Together with React",
        "Để React vẽ SVG, D3 chỉ lo tính toán. Cách này tránh hai thư viện cùng sửa một phần DOM.",
        "Let React render the SVG and D3 do the maths. That avoids two libraries editing the same DOM.",
        [[`function Line({ data, width = 600, height = 200 }) {
  const x = d3.scaleUtc(d3.extent(data, (d) => d.date), [0, width]);
  const y = d3.scaleLinear([0, d3.max(data, (d) => d.value)], [height, 0]);
  const path = d3.line((d) => x(d.date), (d) => y(d.value));
  return <svg viewBox={\`0 0 \${width} \${height}\`}><path d={path(data)} fill="none" stroke="currentColor" /></svg>;
}`, ""]]]
    ]]
];
