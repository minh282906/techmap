LESSONS["blood"] = [
    ["Làm quen với Blood", "Getting to know Blood", [
      ["Chương trình đầu tiên", "A first program",
        "Blood còn là bản pre-alpha, cú pháp dưới đây theo tài liệu bản 0.0.28 và có thể đổi. `needs` nói hàm được in ra màn hình, `fails` nói nó có thể gặp lỗi gì, dấu `?` chuyển lỗi lên trên. Test viết ngay trong file.",
        "Blood is pre-alpha; the syntax below follows the 0.0.28 docs and may change. `needs` says the function may print, `fails` says which error it can hit, and `?` passes the error up. Tests live in the same file.",
        [[`namespace hello

pub fn greet(name: str) -> str {
    "hello, $name"
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("\${greet("world")}\\n")?
}

test "greets" {
    assert greet("blood") == "hello, blood"
}`, "", "blood"],
        [`blood new hello
cd hello
blood test
blood run`, "", "sh"]]],
      ["Thay file thật bằng file giả khi test", "Swapping real files for fake ones in tests",
        "`page_size` cần đọc file. Trong test, `provide` đưa vào một ổ đĩa giả nằm trong bộ nhớ, nên không đụng tới file thật trên máy. `??` là giá trị dùng khi có lỗi.",
        "`page_size` needs to read a file. In the test, `provide` supplies a fake disk held in memory, so no real file is touched. `??` gives the value to use on failure.",
        [[`fn page_size() -> u64 needs { std.sys.Fs } {
    let text = std.sys.Fs.read_text("page_size.txt") ?? ""
    std.num.parse_u64(text.trim()) ?? 25
}

test "read the page size from a file" {
    provide { std.sys.MemFs } {
        std.sys.write_text("page_size.txt", "50\\n")?
        assert page_size() == 50
    }
}`, "", "blood"]]]
    ]]
];
