LESSONS["bevy"] = [
    ["Dùng Bevy", "Using Bevy", [
      ["Entity, component, system", "Entities, components, systems",
        "Component là struct dữ liệu, entity là tập component, system là hàm chạy trên các entity khớp truy vấn. API còn đổi giữa các bản, nên khóa phiên bản trong `Cargo.toml`.",
        "Components are data structs, entities are sets of components and systems are functions over matching entities. The API still changes between releases, so pin the version in `Cargo.toml`.",
        [[`use bevy::prelude::*;

#[derive(Component)]
struct Velocity(Vec3);

fn main() {
    App::new()
        .add_plugins(DefaultPlugins)
        .add_systems(Startup, setup)
        .add_systems(Update, movement)
        .run();
}

fn setup(mut commands: Commands) {
    commands.spawn(Camera2d);
    commands.spawn((Sprite::from_color(Color::WHITE, Vec2::splat(40.0)), Velocity(Vec3::X * 50.0)));
}

fn movement(time: Res<Time>, mut query: Query<(&mut Transform, &Velocity)>) {
    for (mut transform, velocity) in &mut query {
        transform.translation += velocity.0 * time.delta_secs();
    }
}`, ""]]],
      ["Resource và bộ lọc", "Resources and filters",
        "Resource là dữ liệu chỉ có một bản, như điểm số. `With`, `Without` lọc entity mà không đọc dữ liệu của component đó.",
        "A resource is single-instance data such as the score. `With` and `Without` filter entities without reading that component.",
        [[`#[derive(Resource, Default)]
struct Score(u32);

fn collect(
    mut commands: Commands,
    mut score: ResMut<Score>,
    player: Single<&Transform, With<Player>>,
    coins: Query<(Entity, &Transform), With<Coin>>,
) {
    for (entity, at) in &coins {
        if at.translation.distance(player.translation) < 30.0 {
            commands.entity(entity).despawn();
            score.0 += 1;
        }
    }
}`, ""]]],
      ["Biên dịch nhanh hơn", "Faster builds",
        "Bật `dynamic_linking` khi phát triển để build lại nhanh, và tối ưu dependency ở profile dev vì Bevy chạy debug rất chậm. Bỏ `dynamic_linking` khi phát hành.",
        "Enable `dynamic_linking` in development for quick rebuilds and optimise dependencies in the dev profile, since Bevy is slow in debug. Drop `dynamic_linking` for releases.",
        [[`[profile.dev]
opt-level = 1
[profile.dev.package."*"]
opt-level = 3`, ""],
        [`cargo run --features bevy/dynamic_linking`, "", "sh"]]]
    ]]
];
