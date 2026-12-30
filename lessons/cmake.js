LESSONS["cmake"] = [
    ["Dùng CMake", "Using CMake", [
      ["Target", "Targets",
        "CMake sinh file build cho Ninja, Make hay Visual Studio. Gắn mọi thiết lập vào target. `PUBLIC` truyền tiếp cho nơi dùng, `PRIVATE` thì không.",
        "CMake generates build files for Ninja, Make or Visual Studio. Attach settings to targets. `PUBLIC` passes them to consumers and `PRIVATE` doesn't.",
        [[`cmake_minimum_required(VERSION 3.25)
project(shop LANGUAGES CXX)

add_library(core src/core.cpp)
target_include_directories(core PUBLIC include)
target_compile_features(core PUBLIC cxx_std_20)

add_executable(shop src/main.cpp)
target_link_libraries(shop PRIVATE core)`, ""]]],
      ["Cấu hình và build", "Configuring and building",
        "Build trong thư mục riêng, không lẫn với mã nguồn. Preset lưu cấu hình dùng chung cho máy dev và CI.",
        "Build in a separate folder, away from the source. Presets store settings shared by developers and CI.",
        [[`cmake -S . -B build -G Ninja -DCMAKE_BUILD_TYPE=Release
cmake --build build --parallel
ctest --test-dir build --output-on-failure
cmake --install build --prefix ./out`, "", "sh"]]],
      ["Thư viện ngoài", "External libraries",
        "`find_package` tìm thư viện đã cài. `FetchContent` tải mã nguồn về khi cấu hình, nên ghim vào một tag hoặc commit.",
        "`find_package` locates installed libraries. `FetchContent` downloads source while configuring, so pin a tag or commit.",
        [[`include(FetchContent)
FetchContent_Declare(googletest
  GIT_REPOSITORY https://github.com/google/googletest.git
  GIT_TAG v1.15.2)
FetchContent_MakeAvailable(googletest)

enable_testing()
add_executable(tests tests/core_test.cpp)
target_link_libraries(tests PRIVATE core GTest::gtest_main)
include(GoogleTest)
gtest_discover_tests(tests)`, ""]]]
    ]]
];
