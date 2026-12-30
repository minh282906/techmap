LESSONS["phaser"] = [
    ["Dùng Phaser", "Using Phaser", [
      ["Scene", "Scenes",
        "Mỗi scene có `preload` nạp tài nguyên, `create` dựng cảnh, `update` chạy mỗi khung hình.",
        "Each scene has `preload` for assets, `create` to build the level and `update` for every frame.",
        [[`class Play extends Phaser.Scene {
  preload() { this.load.image("ship", "ship.png"); }
  create() {
    this.ship = this.physics.add.image(400, 300, "ship").setCollideWorldBounds(true);
    this.keys = this.input.keyboard.createCursorKeys();
  }
  update() {
    const { left, right } = this.keys;
    this.ship.setVelocityX(left.isDown ? -200 : right.isDown ? 200 : 0);
  }
}
new Phaser.Game({ width: 800, height: 600, physics: { default: "arcade" }, scene: Play });`, ""]]],
      ["Va chạm và nhóm", "Collisions and groups",
        "`collider` làm vật chặn nhau, `overlap` chỉ báo chạm. Group giữ và dùng lại sprite, hợp cho đạn.",
        "`collider` makes bodies block each other and `overlap` only reports contact. Groups recycle sprites, which suits bullets.",
        [[`this.bullets = this.physics.add.group({ defaultKey: "bullet", maxSize: 30 });
this.physics.add.overlap(this.bullets, this.enemies, (bullet, enemy) => {
  bullet.disableBody(true, true);
  enemy.destroy();
  this.score.setText(\`Score: \${this.points += 10}\`);
});
this.bullets.get(this.ship.x, this.ship.y)?.enableBody(true, this.ship.x, this.ship.y, true, true).setVelocityY(-400);`, ""]]],
      ["Co giãn màn hình", "Scaling",
        "`Scale.FIT` giữ tỉ lệ trên mọi màn hình. Trình duyệt chặn âm thanh tới lần chạm đầu tiên, nên bắt đầu nhạc sau khi người chơi bấm.",
        "`Scale.FIT` keeps the aspect ratio on any screen. Browsers block sound until the first interaction, so start music after a tap.",
        [[`new Phaser.Game({
  scale: { mode: Phaser.Scale.FIT, autoCenter: Phaser.Scale.CENTER_BOTH, width: 800, height: 600 },
  scene: [Menu, Play]
});`, ""]]]
    ]]
];
