LESSONS["google-analytics"] = [
    ["Dùng Google Analytics", "Using Google Analytics", [
      ["Gắn thẻ và sự kiện", "The tag and events",
        "GA4 ghi mọi thứ dưới dạng sự kiện. Dùng tên sự kiện Google gợi ý khi có, vì báo cáo có sẵn dựa vào đó.",
        "GA4 records everything as events. Use Google's recommended event names where they exist, since built-in reports depend on them.",
        [[`<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXX"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag() { dataLayer.push(arguments); }
  gtag("js", new Date());
  gtag("config", "G-XXXXXXX");
</script>`, ""],
        [`gtag("event", "add_to_cart", { currency: "USD", value: 25, items: [{ item_id: "A1", item_name: "Mouse" }] });`, ""]]],
      ["Đồng ý và dữ liệu cá nhân", "Consent and personal data",
        "Với người dùng ở châu Âu phải có sự đồng ý trước. Consent Mode để mặc định là từ chối, rồi cập nhật khi người dùng chọn. Không gửi email hay tên vào sự kiện hoặc URL.",
        "Users in Europe must consent first. Default Consent Mode to denied and update it when they choose. Never send emails or names in events or URLs.",
        [[`gtag("consent", "default", { ad_storage: "denied", analytics_storage: "denied", ad_user_data: "denied", ad_personalization: "denied" });
acceptButton.onclick = () => gtag("consent", "update", { analytics_storage: "granted" });`, ""]]],
      ["Kiểm tra và phân tích sâu", "Debugging and deeper analysis",
        "DebugView hiện sự kiện gần như ngay lập tức, báo cáo thường trễ một ngày. Muốn dữ liệu thô thì nối BigQuery từ sớm, vì dữ liệu cũ không được chép ngược lại.",
        "DebugView shows events almost immediately, while reports can lag a day. Link BigQuery early for raw data, because past data isn't backfilled.",
        [[`SELECT event_name, COUNT(*) AS n, COUNT(DISTINCT user_pseudo_id) AS users
FROM \`shop.analytics_123.events_*\`
WHERE _TABLE_SUFFIX BETWEEN '20260501' AND '20260531'
GROUP BY event_name ORDER BY n DESC;`, ""]]]
    ]]
];
