LESSONS["swiftpm"] = [
    ["Dùng Swift Package Manager", "Using Swift Package Manager", [
      ["Thêm thư viện trong Xcode", "Adding a library in Xcode",
        "Làm bằng chuột, không cần gõ lệnh.",
        "All clicks, no commands.",
        [[`File > Add Package Dependencies...
Paste: https://github.com/apple/swift-collections
Dependency Rule: Up to Next Major Version
Add Package > choose your app target`, "", "text"]]],
      ["Package.swift", "Package.swift",
        "Dùng cho thư viện, công cụ dòng lệnh và server.",
        "For libraries, command-line tools and servers.",
        [[`// swift-tools-version: 6.0
import PackageDescription

let package = Package(
    name: "hello",
    dependencies: [
        .package(url: "https://github.com/apple/swift-argument-parser", from: "1.5.0")
    ],
    targets: [
        .executableTarget(
            name: "hello",
            dependencies: [
                .product(name: "ArgumentParser", package: "swift-argument-parser")
            ]
        )
    ]
)`, "", "swift"]]],
      ["Lệnh hay dùng", "Common commands",
        "Chạy trong thư mục có Package.swift.",
        "Run these in the folder with Package.swift.",
        [[`swift package init --type executable
swift build
swift run
swift test
swift package update`, "", "sh"]]]
    ]]
];
