LESSONS["dotnet"] = [
    ["Dùng .NET", "Using .NET", [
      ["Tạo và chạy app đầu tiên", "Create and run a first app",
        "Cài SDK rồi dùng lệnh `dotnet`. `new` tạo dự án từ mẫu, `run` dịch rồi chạy luôn.",
        "Install the SDK, then use the `dotnet` command. `new` creates a project from a template, and `run` compiles and starts it.",
        [[`dotnet --version
dotnet new console -o Hello
cd Hello
dotnet run`, "", "sh"]]],
      ["Chạy một file, không cần dự án", "Running a single file without a project",
        "Từ .NET 10, một file `.cs` chạy được ngay như script. Dòng `#:package` khai báo thư viện cần tải từ NuGet, kho thư viện của .NET.",
        "Since .NET 10 a single `.cs` file runs like a script. A `#:package` line names a library to fetch from NuGet, the .NET package store.",
        [[`#:package Humanizer@2.14.1
using Humanizer;

Console.WriteLine(TimeSpan.FromMinutes(90).Humanize());`, "", "csharp"],
        [`dotnet run app.cs`, "", "sh"]]],
      ["Thêm thư viện, test, đóng gói", "Adding libraries, testing, packaging",
        "`publish` tạo bản để đem đi chạy. Thêm `--self-contained` thì máy đích không cần cài .NET, đổi lại file lớn hơn.",
        "`publish` makes the version you ship. With `--self-contained` the target machine needs no .NET installed, but the files are larger.",
        [[`dotnet add package Serilog
dotnet test
dotnet publish -c Release
dotnet publish -c Release -r linux-x64 --self-contained`, "", "sh"]]],
      ["Cả nhóm dùng chung một bản SDK", "Keeping the team on one SDK version",
        "Đặt file `global.json` ở thư mục gốc. `latestFeature` cho phép dùng bản vá mới hơn trong cùng dòng 10.0.",
        "Put a `global.json` file in the root folder. `latestFeature` allows newer updates within the 10.0 line.",
        [[`{
  "sdk": {
    "version": "10.0.100",
    "rollForward": "latestFeature"
  }
}`, "", "json"]]]
    ]]
];
