LESSONS["influxdb"] = [
    ["Dùng InfluxDB 3", "Using InfluxDB 3", [
      ["Định dạng một dòng dữ liệu", "The shape of one line",
        "Tên bảng, tag cách nhau bằng dấu phẩy, dấu cách rồi tới field, cuối cùng là thời điểm.",
        "Table name and tags separated by commas, a space, then fields, and finally the time.",
        [[`climate,room=kitchen,floor=1 temp=27.4,humidity=61 1767225600
climate,room=office,floor=2 temp=24.9,humidity=48 1767225600`, "", "text"]]],
      ["Ghi và đọc bằng lệnh", "Writing and reading by command",
        "Tạo database, ghi vài dòng, rồi hỏi bằng SQL. Token tạo một lần lúc đầu, cất ngoài code.",
        "Create a database, write a few lines and query with SQL. The token is made once at the start; keep it out of your code.",
        [[`export INFLUXDB3_AUTH_TOKEN="$(cat token.txt)"
influxdb3 create database home
influxdb3 write --database home --file readings.lp
influxdb3 query --database home "SELECT * FROM climate LIMIT 5"`, "", "sh"]]],
      ["Tính trung bình theo giờ", "Hourly averages",
        "`date_bin` gom thời điểm vào từng khoảng bằng nhau, đủ để vẽ biểu đồ.",
        "`date_bin` groups times into equal slots, ready for a chart.",
        [[`SELECT date_bin(INTERVAL '1 hour', time) AS hour,
       room, AVG(temp) AS avg_temp
FROM climate
WHERE time >= now() - INTERVAL '1 day'
GROUP BY hour, room
ORDER BY hour;`, "", "sql"]]]
    ]]
];
