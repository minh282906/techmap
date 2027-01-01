LESSONS["vcpkg"] = [
    ["Dùng vcpkg", "Using vcpkg", [
      ["Cài vcpkg", "Installing vcpkg",
        "Trên Windows chạy `bootstrap-vcpkg.bat` thay cho file `.sh`.",
        "On Windows run `bootstrap-vcpkg.bat` instead of the `.sh` file.",
        [[`git clone https://github.com/microsoft/vcpkg.git ~/vcpkg
~/vcpkg/bootstrap-vcpkg.sh
export VCPKG_ROOT=~/vcpkg
export PATH="$VCPKG_ROOT:$PATH"`, "", "sh"]]],
      ["Ghi thư viện vào dự án", "Listing libraries in the project",
        "Hai lệnh tạo ra `vcpkg.json`, nhớ commit.",
        "The two commands create `vcpkg.json`; commit it.",
        [[`vcpkg new --application
vcpkg add port fmt`, "", "sh"],
        [`{
  "dependencies": [
    "fmt"
  ]
}`, "", "json"]]],
      ["Nối với CMake", "Connecting to CMake",
        "CMake tự gọi vcpkg cài thư viện lúc cấu hình.",
        "CMake calls vcpkg to install the libraries while configuring.",
        [[`cmake_minimum_required(VERSION 3.20)
project(hello CXX)

find_package(fmt CONFIG REQUIRED)
add_executable(hello main.cpp)
target_link_libraries(hello PRIVATE fmt::fmt)`, "", "cmake"],
        [`cmake -B build -DCMAKE_TOOLCHAIN_FILE="$VCPKG_ROOT/scripts/buildsystems/vcpkg.cmake"
cmake --build build`, "", "sh"]]]
    ]]
];
