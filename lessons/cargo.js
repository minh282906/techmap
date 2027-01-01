LESSONS["cargo"] = [
    ["Dùng Cargo", "Using Cargo", [
      ["Từ tạo dự án tới chạy", "From a new project to running it",
        "`cargo add` ghi thư viện vào Cargo.toml hộ bạn.",
        "`cargo add` writes the library into Cargo.toml for you.",
        [[`cargo new hello
cd hello
cargo add serde --features derive
cargo run`, "", "sh"]]],
      ["Mỗi ngày gõ gì", "Everyday commands",
        "`check` chỉ tìm lỗi, không tạo file chạy nên nhanh.",
        "`check` only looks for errors and makes no program, so it is quick.",
        [[`cargo check
cargo test
cargo clippy
cargo fmt
cargo build --release    # target/release/hello`, "", "sh"]]],
      ["Đọc Cargo.toml", "Reading Cargo.toml",
        "`\"1.0\"` nghĩa là nhận mọi bản 1.x từ 1.0 trở lên, không nhận 2.0.",
        "`\"1.0\"` accepts any 1.x from 1.0 up, but not 2.0.",
        [[`[package]
name = "hello"
version = "0.1.0"
edition = "2024"

[dependencies]
serde = { version = "1.0", features = ["derive"] }

[dev-dependencies]
tempfile = "3"`, "", "toml"]]],
      ["Cài công cụ viết bằng Rust", "Installing tools written in Rust",
        "Tải mã nguồn từ crates.io về build rồi đặt vào `~/.cargo/bin`.",
        "Downloads the source from crates.io, builds it and puts it in `~/.cargo/bin`.",
        [[`cargo install ripgrep
rg "TODO" src`, "", "sh"]]]
    ]]
];
