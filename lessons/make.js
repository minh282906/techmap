LESSONS["make"] = [
    ["Dùng Make", "Using Make", [
      ["Scenario đầu tiên", "A first scenario",
        "Chọn module kích hoạt, nối tới module tiếp theo, rồi kéo dữ liệu từ bước trước vào ô của bước sau. Bấm Run once để xem dữ liệu thật chạy qua.",
        "Pick a trigger module, connect the next one, then map data from earlier steps into its fields. Press Run once to watch real data pass through.",
        [["Google Forms: watch responses\n  > Google Sheets: add a row\n      Name   = 1. Name\n      Email  = 1. Email\n      Date   = {{formatDate(now; \"YYYY-MM-DD\")}}", ""]]],
      ["Lọc sớm cho đỡ tốn", "Filter early to save credits",
        "Các bước sau trigger thường tốn một credit cho mỗi bản ghi. 1.000 bản ghi qua 4 bước là khoảng 4.000 credit, còn lọc xuống 100 bản ghi ngay từ đầu thì chỉ khoảng 400.",
        "Steps after the trigger usually cost one credit per record. 1,000 records through 4 steps is about 4,000 credits; filtering to 100 records at the start brings it to about 400.",
        [["without a filter   1,000 records x 4 steps = 4,000\nwith a filter        100 records x 4 steps =   400", ""]]],
      ["Rẽ nhánh và lặp", "Branches and loops",
        "Router chia dữ liệu theo điều kiện. Iterator tách một đơn hàng thành từng món, aggregator gộp kết quả lại thành một tin nhắn.",
        "A router splits data by condition. An iterator breaks an order into items, and an aggregator joins the results into one message.",
        [["Webhook: new order\n  > Iterator: order.items\n  > Inventory: check stock for each item\n  > Text aggregator: one line per item\n  > Slack: send a single message", ""]]],
      ["Khi một bước bị lỗi", "When a step fails",
        "Gắn error handler vào bước gọi API ngoài. Break cất lần chạy lại để thử sau, Ignore bỏ qua bản ghi lỗi, Resume đi tiếp với giá trị thay thế.",
        "Attach an error handler to steps that call outside APIs. Break stores the run to retry later, Ignore skips the bad record and Resume carries on with a substitute value.",
        [["API is briefly down        Break, then retry\nOne record has bad data    Ignore, and log it\nOptional value is missing  Resume with a default", ""]]]
    ]]
];
