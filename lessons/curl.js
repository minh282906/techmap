LESSONS["curl"] = [
    ["Dùng curl", "Using curl", [
      ["Gọi API", "Calling APIs",
        "`--json` đặt sẵn POST cùng header JSON. `-i` in header trả về, `-v` in cả quá trình bắt tay.",
        "`--json` sets POST and the JSON headers for you. `-i` prints response headers and `-v` the whole exchange.",
        [[`curl https://api.example.com/users/1
curl --json '{"name": "An"}' https://api.example.com/users
curl -i -X DELETE -H "Authorization: Bearer $TOKEN" https://api.example.com/users/1
curl -F "file=@photo.jpg" https://api.example.com/upload`, "", "sh"]]],
      ["Dùng trong script", "In scripts",
        "Mặc định curl trả mã 0 cả khi server báo 500. `--fail` sửa điều đó. Thêm thời hạn và số lần thử lại.",
        "By default curl exits 0 even on a 500. `--fail` fixes that. Add a timeout and retries.",
        [[`curl --fail --silent --show-error --location \\
     --max-time 20 --retry 3 --output app.tar.gz https://example.com/app.tar.gz`, "", "sh"]]],
      ["Đo thời gian", "Measuring time",
        "`-w` in các mốc thời gian, giúp biết chậm ở DNS, TLS hay ở server.",
        "`-w` prints timings, showing whether DNS, TLS or the server is slow.",
        [[`curl -s -o /dev/null -w "dns %{time_namelookup}\\ntls %{time_appconnect}\\nfirst byte %{time_starttransfer}\\ntotal %{time_total}\\nstatus %{http_code}\\n" https://example.com
curl --resolve example.com:443:203.0.113.10 https://example.com`, "", "sh"]]]
    ]]
];
