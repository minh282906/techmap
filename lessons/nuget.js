LESSONS["nuget"] = [
    ["Dùng NuGet", "Using NuGet", [
      ["Thêm thư viện", "Adding a library",
        "Không ghi phiên bản thì lấy bản ổn định mới nhất.",
        "Without a version you get the newest stable one.",
        [[`dotnet new console -o Hello
cd Hello
dotnet add package Spectre.Console
dotnet run`, "", "sh"]]],
      ["Trong file dự án", "In the project file",
        "Dòng này do lệnh trên thêm vào. Xóa dòng là bỏ thư viện.",
        "The command above adds this line. Delete it to drop the library.",
        [[`<ItemGroup>
  <PackageReference Include="Spectre.Console" Version="0.49.1" />
</ItemGroup>`, "", "xml"]]],
      ["Kiểm tra định kỳ", "Regular checks",
        "Xem bản cũ và lỗ hổng, tính cả thư viện của thư viện.",
        "See outdated and vulnerable packages, including libraries of libraries.",
        [[`dotnet list package --outdated
dotnet list package --vulnerable --include-transitive`, "", "sh"]]]
    ]]
];
