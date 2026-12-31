LESSONS["3dsmax"] = [
    ["Dùng 3ds Max", "Using 3ds Max", [
      ["Modifier stack", "The modifier stack",
        "Modifier tính từ dưới lên, đổi thứ tự là ra kết quả khác. Tắt bóng đèn cạnh modifier để so trước và sau. Giữ hình gốc ở đáy stack thì lúc nào cũng sửa lại được kích thước.",
        "Modifiers run from the bottom up, and changing the order changes the result. Switch off a modifier's icon to compare before and after. Keep the original shape at the bottom so its size stays editable.",
        [[`TurboSmooth      3. smooth everything
Bend             2. curve it
Edit Poly        1. add detail
Box              0. original size, still editable

W E R  move, rotate, scale     Z   zoom to selection
F3     wireframe               F4  show edges`, "", "text"]]],
      ["Đơn vị đo", "Units",
        "Có hai loại đơn vị: Display Unit chỉ đổi con số hiện ra, System Unit đổi kích thước thật trong file. Đặt System Unit bằng centimet trước khi dựng nếu làm cho Unreal, vì 1 đơn vị Unreal là 1 cm.",
        "There are two units: the Display Unit only changes the numbers shown, while the System Unit changes real size in the file. Set the System Unit to centimetres before modeling for Unreal, where 1 unit is 1 cm.",
        [[`units.SystemType = #centimeters
units.DisplayType = #Metric
units.MetricType = #Meters`, "", "text"]]],
      ["MAXScript và Python", "MAXScript and Python",
        "MAXScript ngắn, hợp với việc lặp trong cảnh. Python gọi cùng những lệnh đó qua `pymxs`, tiện khi cần đọc file hay gọi thư viện ngoài. Hai đoạn dưới dựng cùng một cầu thang.",
        "MAXScript is short and good for repetitive scene work. Python reaches the same commands through `pymxs`, useful for reading files or calling libraries. Both snippets build the same staircase.",
        [[`for i = 0 to 9 do
    box name:("bac_" + i as string) width:120 length:30 height:15 pos:[0, i * 30, i * 15]`, "", "text"],
        [`from pymxs import runtime as rt

for i in range(10):
    rt.Box(name=f"bac_{i}", width=120, length=30, height=15,
           pos=rt.Point3(0, i * 30, i * 15))`, "", "python"]]]
    ]]
];
