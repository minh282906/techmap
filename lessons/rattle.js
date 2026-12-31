LESSONS["rattle"] = [
    ["Làm quen với Rattle", "Getting to know Rattle", [
      ["Hàm kèm lời cam kết", "A function with a promise",
        "`ensures` ghi điều hàm phải bảo đảm: kết quả đúng bằng số lớn hơn trong hai số. `#[total]` nói hàm luôn chạy xong và không dừng vì lỗi. Compiler phải chứng minh được cả hai thì mới build.",
        "`ensures` states what the function must guarantee: the result equals the larger number. `#[total]` says it always finishes and never stops on an error. The compiler must prove both before it builds.",
        [[`#[total]
pub fn max(x: u8, y: u8) -> u8
    ensures { result ≡ specs.larger x y }
{
    if x < y { y } else { x }
}`, "", "rattle"]]],
      ["Định nghĩa thế nào là đúng", "Defining what correct means",
        "`specs.larger` ở trên nằm trong một file riêng, viết bằng AnTT. Dòng đầu nói nó nhận hai số tự nhiên và trả về một số, dòng sau nói cách tính. Người đọc chỉ cần kiểm tra phần ngắn này, còn chứng minh để máy lo.",
        "`specs.larger` above lives in its own file, written in AnTT. The first line says it takes two natural numbers and returns one, and the next says how. A reader only has to check this short part, and the machine checks the proof.",
        [[`from Prim.Native.Nat use ℕ
from native.Bool use ltb
from std.Bool use cond

abbrev pub larger : ℕ → ℕ → ℕ
larger x y = cond (ltb x y) y x`, "", "text"]]],
      ["Đòi điều kiện ở người gọi", "Asking something of the caller",
        "`requires` bắt nơi gọi phải chứng minh vị trí nằm trong danh sách. Nhờ vậy hàm không cần kiểm tra lại lúc chạy mà vẫn không đọc nhầm bộ nhớ.",
        "`requires` makes each caller prove the position is inside the list. The function can then skip the run-time check and still never read the wrong memory.",
        [[`#[total]
pub fn at(&self, index: usize) -> &T
    requires { index < length self.now }
    ensures { specs.IsAt self.now index result.now }
{
    unsafe { &*self.buffer.as_ptr().add(index) }
}`, "", "rattle"]]]
    ]]
];
