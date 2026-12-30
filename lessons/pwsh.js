LESSONS["pwsh"] = [
    ["Dùng PowerShell", "Using PowerShell", [
      ["Pipeline truyền object", "Pipelines carry objects",
        "Lệnh trả về object có thuộc tính, không phải text, nên lọc và sắp xếp không cần cắt chuỗi. `Get-Member` cho biết object có gì.",
        "Commands return objects with properties, not text, so filtering and sorting need no string cutting. `Get-Member` shows what an object has.",
        [[`Get-ChildItem -Recurse -File |
  Where-Object Length -gt 10MB |
  Sort-Object Length -Descending |
  Select-Object -First 5 Name, @{ n = 'MB'; e = { [math]::Round($_.Length / 1MB, 1) } }

Get-Process | Get-Member`, ""]]],
      ["JSON, API, CSV", "JSON, APIs, CSV",
        "`Invoke-RestMethod` đổi JSON thành object. Khi xuất JSON lồng sâu nhớ thêm `-Depth`, mặc định chỉ có 2 tầng.",
        "`Invoke-RestMethod` turns JSON into objects. When exporting nested JSON, set `-Depth`; the default is only 2 levels.",
        [[`$repo = Invoke-RestMethod https://api.github.com/repos/PowerShell/PowerShell
"$($repo.full_name): $($repo.stargazers_count)"

Import-Csv users.csv | Where-Object City -eq 'Hue' | ConvertTo-Json -Depth 5 | Set-Content hue.json`, ""]]],
      ["Hàm và xử lý lỗi", "Functions and errors",
        "Nhiều lỗi mặc định không dừng script. Đặt `$ErrorActionPreference = 'Stop'` để `try/catch` bắt được. Chương trình ngoài thì kiểm tra `$LASTEXITCODE`.",
        "Many errors don't stop a script by default. Set `$ErrorActionPreference = 'Stop'` so `try/catch` sees them. For external programs, check `$LASTEXITCODE`.",
        [[`$ErrorActionPreference = 'Stop'

function Backup-Folder {
    param([Parameter(Mandatory)][string]$Path, [string]$To = "$HOME\\Backup")
    try {
        New-Item -ItemType Directory -Force $To | Out-Null
        Compress-Archive -Path $Path -DestinationPath "$To\\$(Get-Date -Format yyyy-MM-dd).zip"
    } catch {
        Write-Error "Backup failed: $_"
    }
}`, ""]]],
      ["Hashtable, splatting, đếm","Hashtables, splatting, counting","Hashtable viết bằng `@{}`, thêm `[ordered]` để giữ thứ tự. Lệnh nhiều tham số thì gom vào hashtable rồi truyền bằng `@ten`, gọi là splatting, khỏi phải viết một dòng dài. `Group-Object` đếm và gom nhóm.","Write hashtables with `@{}`, and add `[ordered]` to keep the order. For commands with many parameters, put them in a hashtable and pass it as `@name`, called splatting, instead of one long line. `Group-Object` counts and groups.",[["$stock = [ordered]@{ pen = 3; book = 7 }\n$stock['cup'] = 1\n$stock.GetEnumerator() | ForEach-Object { \"$($_.Key)=$($_.Value)\" }\n\nfunction Show-Trip { param([string]$City, [int]$Days = 1) \"$City for $Days days\" }\n$options = @{ City = 'Kyoto'; Days = 3 }\nShow-Trip @options\n\n'to be or not to be' -split ' ' | Group-Object | Sort-Object Name |\n    ForEach-Object { \"$($_.Name) $($_.Count)\" }","pen=3\nbook=7\ncup=1\nKyoto for 3 days\nbe 2\nnot 1\nor 1\nto 2"]]],
      ["So khớp chuỗi và regex","Matching text and regex","`-like` dùng dấu `*`, `-match` dùng regex và để kết quả trong `$Matches`, `-replace` thay thế. Mặc định đều không phân biệt hoa thường; thêm chữ `c` ở đầu, như `-cmatch`, để phân biệt.","`-like` uses `*`, `-match` uses regex and leaves the result in `$Matches`, and `-replace` substitutes. All ignore upper and lower case by default; add a `c`, as in `-cmatch`, to be strict.",[["$line = '09:15 ERROR disk full'\nif ($line -match '^(?<time>\\d\\d:\\d\\d) ERROR (?<text>.+)$') {\n    \"$($Matches.time) -> $($Matches.text)\"\n}\n'photo.PNG' -like '*.png'\n'Tokyo' -cmatch 'tokyo'\n'2026-12-31' -replace '(\\d+)-(\\d+)-(\\d+)', '$3/$2/$1'\n'{0:N2} | {1,6} | {2:yyyy}' -f 3.14159, 'right', [datetime]'2026-12-31'","09:15 -> disk full\nTrue\nFalse\n31/12/2026\n3.14 |  right | 2026"]]],
      ["Chạy song song","Running in parallel","`ForEach-Object -Parallel` có từ PowerShell 7, giới hạn số việc bằng `-ThrottleLimit`. Mỗi việc chạy trong không gian riêng, nên biến bên ngoài phải viết `$using:ten`. Việc quá nhỏ thì chạy song song còn chậm hơn.","`ForEach-Object -Parallel` arrived in PowerShell 7; limit it with `-ThrottleLimit`. Each job runs in its own space, so outside variables are written `$using:name`. For tiny jobs, running in parallel is actually slower.",[["$rate = 10\n$result = 1..4 | ForEach-Object -ThrottleLimit 4 -Parallel {\n    Start-Sleep -Milliseconds 50\n    $_ * $using:rate\n}\n($result | Sort-Object) -join ' '","10 20 30 40"]]]
    ]],
    ["Đọc code AI viết", "Reading AI-written code", [
      ["Thử trước với -WhatIf", "Try it with -WhatIf",
        "Lệnh xóa, di chuyển, đổi tên đều có `-WhatIf` để in ra việc sẽ làm mà không làm. Tập thói quen chạy bản này trước với mọi lệnh AI đưa.",
        "Delete, move and rename commands accept `-WhatIf`, which prints the plan without acting. Make it a habit to run that version first for anything AI hands you.",
        [[`$dir = New-Item -ItemType Directory (Join-Path ([IO.Path]::GetTempPath()) "demo-$PID")
1..3 | ForEach-Object { New-Item (Join-Path $dir "log$_.txt") | Out-Null }

Remove-Item "$dir\\*.txt" -WhatIf
"still there: $((Get-ChildItem $dir).Count)"
Remove-Item $dir -Recurse`, `What if: Performing the operation "Remove File" on target "C:\\Temp\\demo\\log1.txt".
What if: Performing the operation "Remove File" on target "C:\\Temp\\demo\\log2.txt".
What if: Performing the operation "Remove File" on target "C:\\Temp\\demo\\log3.txt".
still there: 3`]]],
      ["Chương trình ngoài không dừng script", "External programs don't stop scripts",
        "`$ErrorActionPreference = 'Stop'` không áp dụng cho `git`, `npm`, `python`. Lệnh hỏng mà script vẫn chạy tiếp và deploy. Kiểm tra `$LASTEXITCODE` hoặc bật tùy chọn dưới đây ở bản 7.4 trở lên.",
        "`$ErrorActionPreference = 'Stop'` doesn't cover `git`, `npm` or `python`. The command fails and the script carries on to deploy. Check `$LASTEXITCODE`, or enable the option below in 7.4 and later.",
        [[`$ErrorActionPreference = 'Stop'
$PSNativeCommandUseErrorActionPreference = $false
cmd /c exit 3
"kept going, exit code $LASTEXITCODE"

$PSNativeCommandUseErrorActionPreference = $true
try { cmd /c exit 3; "not reached" } catch { "stopped" }`, `kept going, exit code 3
stopped`]]],
      ["Một phần tử không phải mảng", "One item isn't an array",
        "Kết quả có một phần tử thì PowerShell trả về chính phần tử đó, không phải mảng. Code chạy tốt với nhiều file rồi hỏng khi chỉ có một. Bọc trong `@()`.",
        "When a result has one item, PowerShell returns the item, not an array. Code that works with many files breaks with just one. Wrap it in `@()`.",
        [[`$names = 'an', 'binh' | Where-Object { $_ -like 'b*' }
"first: $($names[0])"

$names = @('an', 'binh' | Where-Object { $_ -like 'b*' })
"first: $($names[0])"`, `first: b
first: binh`]]]
    ]]
];
