LESSONS["lean"] = [
    ["Dùng Lean", "Using Lean", [
      ["Chạy thử vài dòng", "Trying a few lines",
        "Viết code như ngôn ngữ hàm bình thường. `#eval` tính ngay trong editor, `#check` cho xem kiểu. Số mặc định là `Nat`, số tự nhiên, nên 7 / 2 ra 3.",
        "You write code as in any functional language. `#eval` computes right in the editor and `#check` shows a type. Numbers default to `Nat`, the natural numbers, so 7 / 2 gives 3.",
        [[`def greet (name : String) : String :=
  s!"Hello {name}"

#eval greet "Lean"
#eval 7 / 2
#check greet`, `"Hello Lean"
3
greet (name : String) : String`]]],
      ["Tự tạo kiểu", "Making your own types",
        "`inductive` liệt kê mọi dạng của một kiểu. Hàm xử lý từng dạng, bỏ sót dạng nào là Lean báo lỗi.",
        "`inductive` lists every form a type can take. A function handles each form, and Lean reports an error if you miss one.",
        [[`inductive Shape where
  | circle (r : Nat)
  | rect (w h : Nat)

def area : Shape → Nat
  | .circle r => 3 * r * r
  | .rect w h => w * h

#eval area (.rect 3 4)
#eval [1, 2, 3].map (fun n => n * n)`, `12
[1, 4, 9]`]]],
      ["Chứng minh đầu tiên", "A first proof",
        "Đề bài: nếu p và q đều đúng thì q và p đều đúng. Sau `by` là các tactic, mỗi dòng giải một bước. `constructor` tách thành hai việc nhỏ, `exact` đưa ra đúng thứ cần. Không có lỗi nghĩa là chứng minh đúng.",
        "The claim: if p and q both hold, then q and p both hold. After `by` come tactics, each line solving one step. `constructor` splits the goal in two and `exact` supplies what is needed. No error means the proof is correct.",
        [[`theorem swap (p q : Prop) (h : p ∧ q) : q ∧ p := by
  constructor
  · exact h.right
  · exact h.left`, ``]]],
      ["Chứng minh hàm chạy đúng", "Proving a function correct",
        "Test chỉ thử vài số. Ở đây Lean chứng minh `double` đúng với mọi số tự nhiên. `omega` tự giải các phép cộng, nhân với hằng số, so sánh trên số nguyên.",
        "A test tries a few numbers. Here Lean proves `double` correct for every natural number. `omega` solves integer addition, multiplication by constants and comparisons on its own.",
        [[`def double (n : Nat) : Nat := n + n

theorem double_eq (n : Nat) : double n = 2 * n := by
  unfold double
  omega`, ``]]],
      ["Khi chứng minh sai", "When a proof is wrong",
        "Điều sai thì không qua được. Lean chỉ luôn một trường hợp có thể làm nó sai.",
        "A false claim does not get through. Lean even points to a case that may break it.",
        [[`theorem wrong (n : Nat) : n + 1 = n := by
  omega`, `omega could not prove the goal:
a possible counterexample may satisfy the constraints
  a ≥ 0
where
 a := ↑n`, "err"]]],
      ["Bắt lỗi trước khi chạy", "Catching errors before running",
        "Hàm này đòi bằng chứng rằng danh sách không rỗng. Gọi mà không chứng minh được thì code không biên dịch.",
        "This function demands evidence that the list isn't empty. If the caller can't prove it, the code doesn't compile.",
        [[`def first (xs : List Nat) (h : xs ≠ []) : Nat :=
  xs.head h

#eval first [5, 6] (by decide)`, `5`]]],
      ["sorry: để đó làm sau", "sorry: leaving it for later",
        "`sorry` cho qua một chứng minh còn thiếu, Lean chỉ cảnh báo. Nhận chứng minh từ người khác hay từ AI thì tìm `sorry` trước, rồi gõ `#print axioms` kèm tên định lý: thấy `sorryAx` là chưa xong.",
        "`sorry` lets a missing proof through with only a warning. When you get a proof from someone else or from AI, search for `sorry` first, then run `#print axioms` with the theorem's name: `sorryAx` means it isn't finished.",
        [[`theorem later (a b : Nat) : a * b = b * a := by
  sorry`, `warning: declaration uses \`sorry\``]]],
      ["Viết chương trình chạy được", "Writing a real program",
        "Lean cũng biên dịch ra file chạy. Việc có tác dụng phụ như in ra màn hình nằm trong `IO`. Lake là công cụ tạo và build dự án, có sẵn khi cài Lean.",
        "Lean also compiles to an executable. Side effects such as printing live in `IO`. Lake creates and builds projects and comes with Lean.",
        [[`def main : IO Unit := do
  let total := [3, 4, 5].foldl (· + ·) 0
  IO.println s!"Total: {total}"`, `Total: 12`],
        [`lake new hello
cd hello
lake build`, ``, "sh"]]]
    ]]
];
