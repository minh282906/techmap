LESSONS["junit"] = [
    ["Dùng JUnit", "Using JUnit", [
      ["Test đầu tiên", "A first test",
        "Để trong `src/test/java`. Chạy bằng `mvn test` hoặc `gradle test`.",
        "Put it in `src/test/java` and run `mvn test` or `gradle test`.",
        [[`import static org.junit.jupiter.api.Assertions.*;
import org.junit.jupiter.api.Test;

class PriceTest {
    static int discounted(int price, int percent) {
        if (percent < 0 || percent > 100) throw new IllegalArgumentException("percent");
        return price - price * percent / 100;
    }

    @Test
    void takesTenPercentOff() {
        assertEquals(90, discounted(100, 10));
    }

    @Test
    void rejectsImpossiblePercent() {
        assertThrows(IllegalArgumentException.class, () -> discounted(100, 150));
    }
}`, "", "text"]]],
      ["Nhiều bộ dữ liệu", "Many data sets",
        "Mỗi dòng là một lần chạy, sai dòng nào báo dòng đó.",
        "Each line is one run, and failures name the line.",
        [[`import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.CsvSource;

@ParameterizedTest
@CsvSource({
    "100, 0, 100",
    "100, 10, 90",
    "50, 100, 0"
})
void discounts(int price, int percent, int expected) {
    assertEquals(expected, discounted(price, percent));
}`, "", "text"]]],
      ["Chuẩn bị và dọn dẹp", "Setup and cleanup",
        "`@TempDir` cho một thư mục tạm, test xong tự xóa.",
        "`@TempDir` gives a temporary folder that is removed afterwards.",
        [[`import java.nio.file.*;
import org.junit.jupiter.api.*;
import org.junit.jupiter.api.io.TempDir;

class NotesTest {
    @TempDir Path folder;
    Path file;

    @BeforeEach
    void createFile() throws Exception {
        file = Files.writeString(folder.resolve("note.txt"), "hello");
    }

    @Test
    void readsBack() throws Exception {
        Assertions.assertEquals("hello", Files.readString(file));
    }
}`, "", "text"]]]
    ]]
];
