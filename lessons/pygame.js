LESSONS["pygame"] = [
    ["Dùng pygame", "Using pygame", [
      ["Ô vuông di chuyển", "A moving square",
        "Đủ bốn việc của mọi game: đọc phím, tính, vẽ, lặp.",
        "The four jobs of every game: read keys, update, draw, repeat.",
        [[`pip install pygame-ce`, "", "sh"],
        [`import pygame

pygame.init()
screen = pygame.display.set_mode((640, 360))
clock = pygame.time.Clock()
player = pygame.Rect(300, 160, 40, 40)
speed = 240  # pixels per second
x = float(player.x)
running = True

while running:
    dt = clock.tick(60) / 1000
    for event in pygame.event.get():
        if event.type == pygame.QUIT:
            running = False

    keys = pygame.key.get_pressed()
    x += (keys[pygame.K_RIGHT] - keys[pygame.K_LEFT]) * speed * dt
    x = max(0, min(x, 600))
    player.x = round(x)

    screen.fill("#101418")
    pygame.draw.rect(screen, "#ffd84a", player)
    pygame.display.flip()

pygame.quit()`, "", "python"]]],
      ["Va chạm", "Collisions",
        "`Rect` có sẵn hàm kiểm tra hai hình chữ nhật chạm nhau.",
        "`Rect` already knows how to check whether two rectangles touch.",
        [[`import pygame

player = pygame.Rect(0, 0, 40, 40)
coins = [pygame.Rect(30, 30, 16, 16), pygame.Rect(200, 30, 16, 16)]

hit = player.collidelistall(coins)
coins = [c for i, c in enumerate(coins) if i not in hit]
print(len(hit), "collected,", len(coins), "left")`, "", "python"]]],
      ["Chữ và âm thanh", "Text and sound",
        "Nạp font, âm thanh một lần trước vòng lặp, không nạp lại mỗi khung.",
        "Load fonts and sounds once before the loop, not every frame.",
        [[`font = pygame.font.Font(None, 32)      # None = built-in font
coin_sound = pygame.mixer.Sound("coin.wav")

# inside the loop
screen.blit(font.render(f"Score: {score}", True, "white"), (16, 16))
if hit:
    coin_sound.play()`, "", "python"]]]
    ]]
];
