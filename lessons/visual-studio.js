LESSONS["visual-studio"] = [
    ["Dùng Visual Studio", "Using Visual Studio", [
      ["Workload, solution", "Workloads and solutions",
        "Khi cài, chọn workload theo việc: web, desktop, C++. Solution gom nhiều project. Thiết lập chung đặt trong `.editorconfig` và `Directory.Build.props`.",
        "Choose workloads during setup: web, desktop, C++. A solution groups projects. Put shared settings in `.editorconfig` and `Directory.Build.props`.",
        [[`<Project>
  <PropertyGroup>
    <Nullable>enable</Nullable>
    <TreatWarningsAsErrors>true</TreatWarningsAsErrors>
  </PropertyGroup>
</Project>`, ""]]],
      ["Debug", "Debugging",
        "Hot Reload áp dụng thay đổi khi app đang chạy. Cửa sổ Diagnostic Tools hiện CPU và bộ nhớ theo thời gian.",
        "Hot Reload applies edits while the app runs. Diagnostic Tools plots CPU and memory over time.",
        [[`F5        start              F9        breakpoint
F10 F11   step over, into    Shift+F11 step out
Ctrl+T    go to anything     Ctrl+.    quick action
Ctrl+R,R  rename             Alt+F2    performance profiler`, "", "text"]]],
      ["Build từ dòng lệnh", "Building from the command line",
        "Mở Developer PowerShell để có sẵn MSBuild và trình biên dịch C++.",
        "Open Developer PowerShell to get MSBuild and the C++ compiler on the path.",
        [[`msbuild Shop.sln /p:Configuration=Release /m
dotnet test --logger trx
cl /std:c++20 /W4 /EHsc main.cpp`, ""]]]
    ]]
];
