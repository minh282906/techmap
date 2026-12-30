LESSONS["gradle"] = [
    ["Dùng Gradle", "Using Gradle", [
      ["File build", "The build file",
        "Luôn chạy qua wrapper `./gradlew` để cả đội dùng cùng phiên bản. `toolchain` chọn bản JDK riêng cho dự án.",
        "Always run the `./gradlew` wrapper so the team shares one version. `toolchain` selects the project's JDK.",
        [[`plugins {
    java
    application
}
repositories { mavenCentral() }
dependencies {
    implementation("com.google.guava:guava:33.4.0-jre")
    testImplementation(platform("org.junit:junit-bom:5.11.4"))
    testImplementation("org.junit.jupiter:junit-jupiter")
    testRuntimeOnly("org.junit.platform:junit-platform-launcher")
}
java { toolchain { languageVersion = JavaLanguageVersion.of(21) } }
application { mainClass = "com.example.App" }
tasks.test { useJUnitPlatform() }`, ""]]],
      ["Lệnh và dependency", "Commands and dependencies",
        "`implementation` giấu dependency khỏi người dùng thư viện, `api` thì lộ ra. Xung đột phiên bản được chọn theo bản cao nhất.",
        "`implementation` hides a dependency from library users, while `api` exposes it. Version conflicts resolve to the highest version.",
        [[`./gradlew build
./gradlew test --tests "*UserTest"
./gradlew dependencies --configuration runtimeClasspath
./gradlew dependencyInsight --dependency guava`, "", "sh"]]],
      ["Task và cache", "Tasks and caching",
        "Khai rõ input và output thì Gradle bỏ qua task không đổi. Phiên bản dùng chung để trong `gradle/libs.versions.toml`.",
        "Declare inputs and outputs and Gradle skips unchanged tasks. Keep shared versions in `gradle/libs.versions.toml`.",
        [[`tasks.register("writeVersion") {
    val out = layout.buildDirectory.file("version.txt")
    val v = version.toString()
    inputs.property("version", v)
    outputs.file(out)
    doLast { out.get().asFile.writeText(v) }
}`, ""],
        [`org.gradle.caching=true
org.gradle.parallel=true
org.gradle.configuration-cache=true`, ""]]]
    ]]
];
