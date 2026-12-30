LESSONS["maven"] = [
    ["Dùng Maven", "Using Maven", [
      ["pom.xml", "pom.xml",
        "Dự án được định danh bằng group, artifact, version. Scope `test` và `provided` không đi vào bản chạy.",
        "A project is identified by group, artifact and version. The `test` and `provided` scopes stay out of the runtime.",
        [[`<project xmlns="http://maven.apache.org/POM/4.0.0">
  <modelVersion>4.0.0</modelVersion>
  <groupId>com.example</groupId>
  <artifactId>shop</artifactId>
  <version>1.0.0</version>
  <properties>
    <maven.compiler.release>21</maven.compiler.release>
    <project.build.sourceEncoding>UTF-8</project.build.sourceEncoding>
  </properties>
  <dependencies>
    <dependency>
      <groupId>org.junit.jupiter</groupId>
      <artifactId>junit-jupiter</artifactId>
      <version>5.11.4</version>
      <scope>test</scope>
    </dependency>
  </dependencies>
</project>`, ""]]],
      ["Vòng đời build", "The build lifecycle",
        "Các pha chạy theo thứ tự: `compile`, `test`, `package`, `verify`, `install`, `deploy`. Gọi một pha là chạy mọi pha trước nó.",
        "Phases run in order: `compile`, `test`, `package`, `verify`, `install`, `deploy`. Calling one runs everything before it.",
        [[`./mvnw verify
./mvnw test -Dtest=UserTest
./mvnw package -DskipTests
./mvnw -pl web -am package`, "", "sh"]]],
      ["Xung đột phiên bản", "Version conflicts",
        "Maven chọn bản gần gốc nhất trong cây dependency, không phải bản cao nhất. Ép phiên bản ở `dependencyManagement`.",
        "Maven picks the version nearest the root of the tree, not the highest. Force versions in `dependencyManagement`.",
        [[`./mvnw dependency:tree -Dincludes=com.google.guava
./mvnw dependency:analyze
./mvnw versions:display-dependency-updates`, "", "sh"]]]
    ]]
];
