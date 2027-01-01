LESSONS["raylib"] = [
    ["Dùng raylib", "Using raylib", [
      ["Mở cửa sổ", "Opening a window",
        "Chương trình C ngắn nhất có hình.",
        "About the shortest C program that shows graphics.",
        [[`#include "raylib.h"

int main(void) {
    InitWindow(640, 360, "Hello raylib");
    SetTargetFPS(60);
    Vector2 ball = {320, 180};

    while (!WindowShouldClose()) {
        float step = 240 * GetFrameTime();
        if (IsKeyDown(KEY_RIGHT)) ball.x += step;
        if (IsKeyDown(KEY_LEFT))  ball.x -= step;

        BeginDrawing();
        ClearBackground(BLACK);
        DrawCircleV(ball, 20, GOLD);
        DrawText("Left / Right", 16, 16, 20, RAYWHITE);
        EndDrawing();
    }
    CloseWindow();
    return 0;
}`, "", "c"]]],
      ["Biên dịch", "Compiling",
        "CMake tự tải raylib về, khỏi cài tay.",
        "CMake downloads raylib itself, with no manual install.",
        [[`cmake_minimum_required(VERSION 3.24)
project(hello C)
include(FetchContent)
FetchContent_Declare(raylib
  GIT_REPOSITORY https://github.com/raysan5/raylib.git
  GIT_TAG master GIT_SHALLOW TRUE)   # pin a release tag in real projects
FetchContent_MakeAvailable(raylib)
add_executable(hello main.c)
target_link_libraries(hello PRIVATE raylib)`, "", "text"],
        [`cmake -B build
cmake --build build`, "", "sh"]]],
      ["Camera đi theo nhân vật", "A camera that follows",
        "Mọi thứ vẽ giữa `BeginMode2D` và `EndMode2D` sẽ dịch theo camera.",
        "Anything drawn between `BeginMode2D` and `EndMode2D` moves with the camera.",
        [[`Camera2D camera = { .offset = {320, 180}, .zoom = 1.0f };

// inside the loop
camera.target = player;
BeginDrawing();
ClearBackground(DARKBLUE);
BeginMode2D(camera);
DrawRectangle(0, 300, 2000, 40, GREEN);
DrawCircleV(player, 20, GOLD);
EndMode2D();
DrawText("Score: 0", 16, 16, 20, WHITE);   // stays on screen
EndDrawing();`, "", "c"]]]
    ]]
];
