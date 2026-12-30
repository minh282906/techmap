LESSONS["go"] = [
    ["Cú pháp và kiểu dữ liệu", "Syntax and types", [
      ["Chương trình đầu tiên", "A first program",
        "File thuộc một `package`, chương trình chạy từ hàm `main` trong `package main`. `go run` chạy thử, `go build` ra một file chạy duy nhất, không cần cài gì thêm trên server. Import hay biến không dùng tới là lỗi biên dịch. Các ví dụ sau bỏ dòng `package` và `import` cho ngắn.",
        "Files belong to a `package`, and a program starts at `main` in `package main`. `go run` tries it out and `go build` produces a single executable that needs nothing else on the server. Unused imports and variables are compile errors. Later examples leave out the `package` and `import` lines.",
        [[`package main

import "fmt"

func main() {
	name := "Go"
	fmt.Println("Hello", name)
}`, `Hello Go`]]],
      ["Biến và kiểu", "Variables and types",
        "`:=` khai báo và suy ra kiểu, chỉ dùng trong hàm. Biến chưa gán có giá trị không: `0`, `\"\"`, `false`, `nil`. Go không tự ép kiểu, kể cả giữa `int` và `float64`.",
        "`:=` declares and infers the type, inside functions only. Unassigned variables hold a zero value: `0`, `\"\"`, `false` or `nil`. Go never converts types for you, not even between `int` and `float64`.",
        [[`const Max = 100

func main() {
	var count int
	var name string
	x, y := 7, 2
	fmt.Println(count, name == "", x/y, float64(x)/float64(y), x%y)

	x, y = y, x
	fmt.Printf("%d %d %T %v\\n", x, y, 3.5, Max)
}`, `0 true 3 3.5 1
2 7 float64 100`]]],
      ["Chuỗi, byte, rune", "Strings, bytes, runes",
        "Chuỗi là dãy byte UTF-8 không sửa được. `len` đếm byte chứ không đếm ký tự. Duyệt bằng `range` cho ra từng `rune`, tức một ký tự Unicode. Gói `strings` có các hàm xử lý, `strconv` chuyển đổi số.",
        "A string is an immutable run of UTF-8 bytes. `len` counts bytes, not characters. `range` yields `rune`s, each a Unicode code point. The `strings` package has helpers and `strconv` converts numbers.",
        [[`func main() {
	s := "Hà Nội"
	fmt.Println(len(s), len([]rune(s)), s[:1])
	fmt.Println(strings.ToUpper(s), strings.Split("a,b,c", ","), strings.Contains(s, "Nội"))

	n, err := strconv.Atoi("4x")
	fmt.Println(n, err)

	var b strings.Builder
	for i := range 3 {
		fmt.Fprintf(&b, "%d;", i)
	}
	fmt.Println(b.String())
}`, `9 6 H
HÀ NỘI [a b c] true
0 strconv.Atoi: parsing "4x": invalid syntax
0;1;2;`]]]
    ]],
    ["Điều kiện và vòng lặp", "Conditions and loops", [
      ["if và switch", "if and switch",
        "Không có ngoặc tròn quanh điều kiện, ngoặc nhọn là bắt buộc. `if` có thể kèm câu lệnh khai báo, biến chỉ sống trong khối đó. `switch` không rơi xuống nhánh dưới và có thể bỏ trống giá trị để thay chuỗi if-else.",
        "No parentheses around conditions, and braces are required. `if` can include a short statement whose variable lives only in that block. `switch` doesn't fall through, and with no value it replaces an if-else chain.",
        [[`func grade(score int) string {
	switch {
	case score >= 80:
		return "A"
	case score >= 65:
		return "B"
	default:
		return "C"
	}
}

func main() {
	if g := grade(72); g != "C" {
		fmt.Println("pass", g)
	}
	switch day := "SAT"; day {
	case "SAT", "SUN":
		fmt.Println("rest")
	}
}`, `pass B
rest`]]],
      ["for", "for",
        "Go chỉ có một từ khóa lặp là `for`: dạng đầy đủ, dạng chỉ có điều kiện như `while`, dạng vô hạn, và `range`. Từ Go 1.22 có `range` trên số nguyên, và mỗi lượt lặp có biến riêng.",
        "Go has a single loop keyword, `for`: the full form, a condition-only form like `while`, an infinite one, and `range`. Since Go 1.22 you can `range` over an integer, and each iteration gets its own variable.",
        [[`func main() {
	for i := 0; i < 3; i++ {
		fmt.Print(i, " ")
	}
	for i, v := range []string{"a", "b"} {
		fmt.Print(i, v, " ")
	}
	n, steps := 27, 0
	for n != 1 {
		if n%2 == 0 {
			n /= 2
		} else {
			n = 3*n + 1
		}
		steps++
	}
	fmt.Println(steps)
}`, `0 1 2 0a 1b 111`]]]
    ]],
    ["Dữ liệu", "Data", [
      ["Slice", "Slices",
        "Slice là cửa sổ nhìn vào một mảng: gồm con trỏ, độ dài, sức chứa. `append` trả về slice mới nên phải gán lại. Cắt slice không chép dữ liệu, sửa phần cắt là sửa cả bản gốc; cần bản riêng thì dùng `slices.Clone`.",
        "A slice is a window onto an array: a pointer, a length and a capacity. `append` returns a new slice, so assign it back. Slicing copies nothing, so editing the part edits the original; use `slices.Clone` for a separate copy.",
        [[`func main() {
	nums := []int{3, 1, 2}
	nums = append(nums, 5)
	part := nums[1:3]
	part[0] = 99
	fmt.Println(nums, part, len(part), cap(part))

	own := slices.Clone(nums)
	slices.Sort(own)
	fmt.Println(own, nums[0], slices.Contains(own, 5))

	buf := make([]int, 0, 10) // length 0, capacity 10
	fmt.Println(len(buf), cap(buf))
}`, `[3 99 2 5] [99 2] 2 5
[2 3 5 99] 3 true
0 10`]]],
      ["Map", "Maps",
        "Tra khóa không có sẽ trả về giá trị không, dùng dạng hai biến để biết có thật hay không. Thứ tự duyệt map là ngẫu nhiên, muốn cố định thì sắp xếp khóa. Ghi vào map `nil` sẽ panic.",
        "A missing key returns the zero value; use the two-variable form to know whether it exists. Map iteration order is random, so sort the keys if you need it fixed. Writing to a `nil` map panics.",
        [[`func main() {
	count := map[string]int{}
	for _, w := range strings.Fields("to be or not to be") {
		count[w]++
	}
	v, ok := count["xyz"]
	fmt.Println(count["to"], v, ok, len(count))

	delete(count, "or")
	for _, k := range slices.Sorted(maps.Keys(count)) {
		fmt.Print(k, "=", count[k], " ")
	}
}`, `2 0 false 4
be=2 not=1 to=2`]]],
      ["Struct và phương thức", "Structs and methods",
        "Go không có class. Phương thức là hàm gắn với một kiểu qua receiver. Receiver con trỏ `*T` mới sửa được dữ liệu gốc. Tên viết hoa thì package khác dùng được, viết thường thì không. Nhúng struct để dùng lại thay cho kế thừa.",
        "Go has no classes. A method is a function attached to a type through a receiver. Only a pointer receiver `*T` can change the original. Capitalised names are visible to other packages, lower-case ones aren't. Embed structs to reuse code instead of inheriting.",
        [[`type Account struct {
	Owner   string
	balance int
}

func (a *Account) Deposit(n int) { a.balance += n }
func (a Account) Balance() int   { return a.balance }

type Premium struct {
	Account
	Level int
}

func main() {
	p := Premium{Account{Owner: "An"}, 3}
	p.Deposit(50)
	fmt.Println(p.Owner, p.Balance())
	fmt.Printf("%+v\\n", p)
}`, `An 50
{Account:{Owner:An balance:50} Level:3}`]]],
      ["Con trỏ", "Pointers",
        "`&` lấy địa chỉ, `*` đọc giá trị tại địa chỉ. Tham số luôn được chép, nên muốn hàm sửa biến của bạn thì truyền con trỏ. Không có phép cộng con trỏ như C, bộ nhớ do garbage collector dọn.",
        "`&` takes an address and `*` reads the value there. Arguments are always copied, so pass a pointer if a function should change your variable. There is no pointer arithmetic as in C, and the garbage collector frees memory.",
        [[`func byValue(n int)    { n++ }
func byPointer(n *int) { *n++ }

func main() {
	x := 1
	byValue(x)
	fmt.Println(x)
	byPointer(&x)
	fmt.Println(x)

	var p *int
	fmt.Println(p == nil)
}`, `1
2
true`]]],
      ["Bẫy của slice","Slice traps","Cắt slice không chép dữ liệu: hai slice dùng chung một mảng, sửa bên này bên kia cũng đổi. `append` có lúc ghi đè lên phần của slice kia, có lúc tạo mảng mới, tùy còn chỗ trống hay không. Cần tách hẳn thì dùng `slices.Clone`.","Slicing copies nothing: both slices share one array, so changing one changes the other. `append` sometimes overwrites the other slice's data and sometimes makes a new array, depending on spare room. Use `slices.Clone` for a real copy.",[["package main\n\nimport (\n\t\"fmt\"\n\t\"slices\"\n)\n\nfunc main() {\n\tall := []int{1, 2, 3, 4}\n\tfirst := all[:2]\n\tfirst = append(first, 99) // room left, so it overwrites all[2]\n\tfmt.Println(all, first)\n\n\tall = []int{1, 2, 3, 4}\n\tsafe := append(slices.Clone(all[:2]), 99)\n\tfmt.Println(all, safe)\n}","[1 2 99 4] [1 2 99]\n[1 2 3 4] [1 2 99]"]]],
      ["slices và maps","slices and maps","Hai package có sẵn thay cho những vòng lặp hay phải tự viết: sắp xếp, tìm, bỏ trùng, lấy khóa. Thứ tự duyệt `map` là ngẫu nhiên, nên muốn in ổn định phải lấy khóa ra và sắp xếp.","Two built-in packages replace loops people used to write: sorting, searching, removing duplicates, listing keys. A `map` is visited in random order, so for stable output take the keys and sort them.",[["package main\n\nimport (\n\t\"cmp\"\n\t\"fmt\"\n\t\"maps\"\n\t\"slices\"\n)\n\ntype Trip struct {\n\tCity string\n\tDays int\n}\n\nfunc main() {\n\ttrips := []Trip{{\"Nara\", 1}, {\"Kyoto\", 3}, {\"Osaka\", 3}}\n\tslices.SortFunc(trips, func(a, b Trip) int {\n\t\treturn cmp.Or(cmp.Compare(b.Days, a.Days), cmp.Compare(a.City, b.City))\n\t})\n\tfmt.Println(trips)\n\n\tstock := map[string]int{\"pen\": 3, \"book\": 7, \"cup\": 0}\n\tfmt.Println(slices.Sorted(maps.Keys(stock)))\n\n\tnums := []int{3, 1, 3, 2, 1}\n\tslices.Sort(nums)\n\tfmt.Println(slices.Compact(nums), slices.Contains(nums, 9))\n}","[{Kyoto 3} {Osaka 3} {Nara 1}]\n[book cup pen]\n[1 2 3] false"]]],
      ["Nhúng struct thay cho kế thừa","Embedding instead of inheritance","Go không có kế thừa. Đặt một struct vào trong struct khác mà không ghi tên trường thì dùng được luôn mọi trường và phương thức của nó. Đây là \"có một\" chứ không phải \"là một\": không thể đưa `Express` vào chỗ cần `Train`.","Go has no inheritance. Put one struct inside another without a field name and all its fields and methods are available directly. This means \"has a\", not \"is a\": an `Express` can't be passed where a `Train` is expected.",[["package main\n\nimport \"fmt\"\n\ntype Train struct {\n\tName  string\n\tSpeed int\n}\n\nfunc (t Train) Describe() string { return fmt.Sprintf(\"%s at %d km/h\", t.Name, t.Speed) }\n\ntype Express struct {\n\tTrain\n\tStops []string\n}\n\nfunc main() {\n\te := Express{Train{\"Nozomi\", 285}, []string{\"Nagoya\", \"Kyoto\"}}\n\tfmt.Println(e.Name, len(e.Stops))\n\tfmt.Println(e.Describe())\n}","Nozomi 2\nNozomi at 285 km/h"]]],
      ["Hằng số tăng dần với iota","Numbered constants with iota","Go không có `enum`. Thay vào đó là một kiểu riêng cộng với `iota` tự đếm. Thêm phương thức `String` thì in ra tên thay vì số. Compiler không kiểm tra bạn đã xử lý đủ các trường hợp hay chưa.","Go has no `enum`. Instead you use your own type with `iota`, which counts by itself. Add a `String` method to print names rather than numbers. The compiler doesn't check that you covered every case.",[["package main\n\nimport \"fmt\"\n\ntype Status int\n\nconst (\n\tNew Status = iota\n\tPaid\n\tShipped\n)\n\nfunc (s Status) String() string {\n\treturn [...]string{\"new\", \"paid\", \"shipped\"}[s]\n}\n\nconst (\n\tRead = 1 << iota\n\tWrite\n\tExec\n)\n\nfunc main() {\n\tfmt.Println(Paid, Shipped > New, int(Shipped))\n\tfmt.Println(Read|Exec, Read|Write|Exec)\n}","paid true 2\n5 7"]]]
    ]],
    ["Hàm, interface, lỗi", "Functions, interfaces, errors", [
      ["Hàm và defer", "Functions and defer",
        "Hàm trả về được nhiều giá trị và là giá trị truyền đi được. `defer` hoãn lời gọi tới khi hàm kết thúc, theo thứ tự ngược, thường để đóng file hoặc mở khóa.",
        "Functions can return several values and can be passed around. `defer` postpones a call until the function ends, in reverse order, usually to close a file or release a lock.",
        [[`func divmod(a, b int) (int, int) { return a / b, a % b }

func sum(nums ...int) (total int) {
	for _, n := range nums {
		total += n
	}
	return
}

func counter() func() int {
	n := 0
	return func() int { n++; return n }
}

func main() {
	defer fmt.Println("last")
	defer fmt.Println("second to last")

	q, r := divmod(7, 2)
	next := counter()
	fmt.Println(q, r, sum(1, 2, 3), next(), next())
}`, `3 1 6 1 2
second to last
last`]]],
      ["Interface", "Interfaces",
        "Một kiểu tự động thỏa interface khi có đủ phương thức, không cần khai báo. Interface nên nhỏ, một hai phương thức. Lấy lại kiểu cụ thể bằng type switch. `any` nhận mọi giá trị.",
        "A type satisfies an interface automatically when it has the methods; nothing is declared. Keep interfaces small, one or two methods. Recover the concrete type with a type switch. `any` accepts every value.",
        [[`type Shape interface{ Area() float64 }

type Square struct{ Side float64 }
type Rect struct{ W, H float64 }

func (s Square) Area() float64 { return s.Side * s.Side }
func (r Rect) Area() float64   { return r.W * r.H }
func (r Rect) String() string  { return fmt.Sprintf("%vx%v", r.W, r.H) }

func main() {
	for _, s := range []Shape{Square{2}, Rect{2, 3}} {
		switch v := s.(type) {
		case Square:
			fmt.Println("square", v.Side, s.Area())
		case fmt.Stringer:
			fmt.Println("printable", v, s.Area())
		}
	}
}`, `square 2 4
printable 2x3 6`]]],
      ["Xử lý lỗi", "Error handling",
        "Lỗi là giá trị trả về bình thường, kiểm tra ngay sau lời gọi. `%w` bọc lỗi gốc kèm ngữ cảnh. `errors.Is` so với một lỗi biết trước, `errors.As` lấy ra kiểu lỗi cụ thể. `panic` chỉ dành cho lỗi lập trình.",
        "Errors are ordinary return values, checked right after the call. `%w` wraps the cause with context. `errors.Is` compares with a known error and `errors.As` extracts a specific type. `panic` is only for programming mistakes.",
        [[`var ErrNotFound = errors.New("not found")

func find(id int) (string, error) {
	if id != 1 {
		return "", fmt.Errorf("find user %d: %w", id, ErrNotFound)
	}
	return "An", nil
}

func main() {
	if name, err := find(1); err == nil {
		fmt.Println(name)
	}
	_, err := find(7)
	fmt.Println(err)
	fmt.Println(errors.Is(err, ErrNotFound))
}`, `An
find user 7: not found
true`]]],
      ["Generic", "Generics",
        "Có từ Go 1.18. Tham số kiểu đặt trong ngoặc vuông, ràng buộc là một interface. Dùng cho hàm xử lý collection hoặc cấu trúc dữ liệu; phần lớn code Go vẫn không cần tới.",
        "Available since Go 1.18. Type parameters go in square brackets and constraints are interfaces. Use them for collection helpers and data structures; most Go code doesn't need them.",
        [[`func Map[T, U any](list []T, f func(T) U) []U {
	out := make([]U, 0, len(list))
	for _, v := range list {
		out = append(out, f(v))
	}
	return out
}

func Largest[T cmp.Ordered](first T, rest ...T) T {
	for _, v := range rest {
		first = max(first, v)
	}
	return first
}

func main() {
	fmt.Println(Map([]int{1, 2}, func(n int) string { return fmt.Sprint(n * 10) }))
	fmt.Println(Largest(3, 9, 4), Largest("a", "c"))
}`, `[10 20]
9 c`]]],
      ["errors.Is và errors.As","errors.Is and errors.As","Bọc lỗi bằng `%w` để thêm ngữ cảnh mà vẫn giữ lỗi gốc. `errors.Is` hỏi có phải lỗi đó không, `errors.As` lấy ra lỗi có kiểu riêng để đọc trường bên trong. So sánh nội dung chuỗi lỗi rất dễ hỏng.","Wrap errors with `%w` to add context while keeping the original. `errors.Is` asks whether it is that error; `errors.As` pulls out a typed error so you can read its fields. Comparing error text breaks easily.",[["package main\n\nimport (\n\t\"errors\"\n\t\"fmt\"\n)\n\nvar ErrNotFound = errors.New(\"not found\")\n\ntype LimitError struct{ Max int }\n\nfunc (e *LimitError) Error() string { return fmt.Sprintf(\"limit is %d\", e.Max) }\n\nfunc find(id int) error {\n\tswitch {\n\tcase id > 100:\n\t\treturn fmt.Errorf(\"find %d: %w\", id, &LimitError{100})\n\tcase id != 1:\n\t\treturn fmt.Errorf(\"find %d: %w\", id, ErrNotFound)\n\t}\n\treturn nil\n}\n\nfunc main() {\n\terr := find(7)\n\tfmt.Println(err, errors.Is(err, ErrNotFound))\n\n\tvar limit *LimitError\n\tif errors.As(find(500), &limit) {\n\t\tfmt.Println(\"max\", limit.Max)\n\t}\n}","find 7: not found true\nmax 100"]]],
      ["Tự viết dãy để range","Writing your own range sequence","Từ Go 1.23, một hàm nhận `yield` có thể đứng sau `range`. Dữ liệu được tạo từng phần tử một, nên duyệt được cả dãy vô hạn. `yield` trả về `false` khi vòng lặp dừng sớm, lúc đó phải `return`.","Since Go 1.23, a function that takes `yield` can be used with `range`. Items are produced one at a time, so endless sequences work. `yield` returns `false` when the loop stops early, and then you must `return`.",[["package main\n\nimport (\n\t\"fmt\"\n\t\"iter\"\n)\n\nfunc fibonacci() iter.Seq[int] {\n\treturn func(yield func(int) bool) {\n\t\ta, b := 0, 1\n\t\tfor {\n\t\t\tif !yield(a) {\n\t\t\t\treturn\n\t\t\t}\n\t\t\ta, b = b, a+b\n\t\t}\n\t}\n}\n\nfunc main() {\n\tfor n := range fibonacci() {\n\t\tif n > 50 {\n\t\t\tbreak\n\t\t}\n\t\tfmt.Print(n, \" \")\n\t}\n\tfmt.Println()\n}","0 1 1 2 3 5 8 13 21 34"]]],
      ["nil interface không bằng nil","A nil interface that isn't nil","Interface giữ hai thứ: kiểu và giá trị. Đặt một con trỏ `nil` vào đó thì kiểu vẫn có, nên `err != nil` là đúng dù không có lỗi. Hàm trả về `error` thì hãy viết thẳng `return nil`.","An interface holds two things: a type and a value. Put a `nil` pointer in it and the type is still there, so `err != nil` is true with no error at all. In a function that returns `error`, write `return nil` directly.",[["package main\n\nimport \"fmt\"\n\ntype MyError struct{}\n\nfunc (*MyError) Error() string { return \"failed\" }\n\nfunc wrong() error {\n\tvar e *MyError // nil\n\treturn e\n}\n\nfunc right() error { return nil }\n\nfunc main() {\n\tfmt.Println(wrong() == nil, right() == nil)\n}","false true"]]]
    ]],
    ["Chạy đồng thời", "Concurrency", [
      ["Goroutine và channel", "Goroutines and channels",
        "`go f()` chạy hàm trong một goroutine, nhẹ hơn thread nhiều. Channel chuyển dữ liệu giữa các goroutine: gửi sẽ chờ tới khi có người nhận, trừ khi channel có bộ đệm. Bên gửi đóng channel để báo hết dữ liệu.",
        "`go f()` runs a function in a goroutine, far lighter than a thread. Channels move data between goroutines: a send waits for a receiver unless the channel is buffered. The sender closes the channel to signal the end.",
        [[`func produce(n int, out chan<- int) {
	for i := range n {
		out <- i * i
	}
	close(out)
}

func main() {
	ch := make(chan int)
	go produce(4, ch)
	for v := range ch {
		fmt.Print(v, " ")
	}
	v, ok := <-ch
	fmt.Println(v, ok)
}`, `0 1 4 9 0 false`]]],
      ["WaitGroup và Mutex", "WaitGroup and Mutex",
        "`WaitGroup` chờ một nhóm goroutine xong; từ Go 1.25 có `wg.Go` cho gọn. `Mutex` bảo vệ dữ liệu dùng chung. Chạy test với `go test -race` để phát hiện hai goroutine tranh nhau một biến.",
        "`WaitGroup` waits for a group of goroutines; since Go 1.25 there is the shorter `wg.Go`. `Mutex` protects shared data. Run tests with `go test -race` to detect goroutines racing on a variable.",
        [[`func main() {
	var wg sync.WaitGroup
	var mu sync.Mutex
	total := 0
	for i := range 100 {
		wg.Go(func() {
			mu.Lock()
			defer mu.Unlock()
			total += i
		})
	}
	wg.Wait()
	fmt.Println(total)
}`, `4950`]]],
      ["select và context", "select and context",
        "`select` chờ nhiều channel, cái nào tới trước thì chạy nhánh đó. `context` truyền tín hiệu hủy và hạn thời gian qua các lớp hàm; luôn là tham số đầu tiên. Goroutine không có đường thoát sẽ bị rò rỉ.",
        "`select` waits on several channels and runs whichever is ready first. `context` carries cancellation and deadlines through your functions, always as the first parameter. A goroutine with no way out leaks.",
        [[`func slow(ctx context.Context) error {
	select {
	case <-time.After(5 * time.Second):
		return nil
	case <-ctx.Done():
		return ctx.Err()
	}
}

func main() {
	ctx, cancel := context.WithTimeout(context.Background(), 30*time.Millisecond)
	defer cancel()
	fmt.Println(slow(ctx))
}`, `context deadline exceeded`]]],
      ["Worker pool","Worker pool","Vài goroutine cùng lấy việc từ một channel, nên số việc chạy cùng lúc luôn có giới hạn. Đóng channel việc để worker biết đã hết, chờ tất cả xong rồi mới đóng channel kết quả. `wg.Go` có từ Go 1.25; bản cũ hơn dùng `wg.Add` và `wg.Done`.","A few goroutines take jobs from one channel, so the number running at once is always limited. Close the jobs channel to tell workers there is no more, and close the results channel only after they all finish. `wg.Go` needs Go 1.25; older versions use `wg.Add` and `wg.Done`.",[["package main\n\nimport (\n\t\"fmt\"\n\t\"sync\"\n)\n\nfunc main() {\n\tjobs, results := make(chan int), make(chan int)\n\tvar wg sync.WaitGroup\n\tfor range 3 {\n\t\twg.Go(func() {\n\t\t\tfor n := range jobs {\n\t\t\t\tresults <- n * n\n\t\t\t}\n\t\t})\n\t}\n\tgo func() {\n\t\tfor n := range 10 {\n\t\t\tjobs <- n\n\t\t}\n\t\tclose(jobs)\n\t\twg.Wait()\n\t\tclose(results)\n\t}()\n\n\tsum := 0\n\tfor r := range results {\n\t\tsum += r\n\t}\n\tfmt.Println(sum)\n}","285"]]],
      ["Đếm an toàn với atomic và Once","Safe counting with atomic and Once","Cho một con số dùng chung, `atomic` gọn hơn `Mutex`. `sync.OnceValue` bảo đảm phần khởi tạo chỉ chạy một lần dù nhiều goroutine cùng gọi. Chạy test với `go test -race` để Go tự tìm chỗ tranh nhau.","For one shared number, `atomic` is simpler than a `Mutex`. `sync.OnceValue` makes sure setup runs only once even when many goroutines call it. Run tests with `go test -race` and Go finds races for you.",[["package main\n\nimport (\n\t\"fmt\"\n\t\"sync\"\n\t\"sync/atomic\"\n)\n\nfunc main() {\n\tvar loads, hits atomic.Int64\n\tconfig := sync.OnceValue(func() string {\n\t\tloads.Add(1)\n\t\treturn \"ready\"\n\t})\n\n\tvar wg sync.WaitGroup\n\tfor range 1000 {\n\t\twg.Go(func() {\n\t\t\tif config() == \"ready\" {\n\t\t\t\thits.Add(1)\n\t\t\t}\n\t\t})\n\t}\n\twg.Wait()\n\tfmt.Println(loads.Load(), hits.Load())\n}","1 1000"]]]
    ]],
    ["Dùng trong dự án thật", "In real projects", [
      ["Module và lệnh go", "Modules and the go command",
        "`go.mod` khai báo tên module và thư viện, `go.sum` ghi mã kiểm tra, cả hai đều commit. Mọi công cụ có sẵn trong lệnh `go`, gồm cả format và test. Thư mục `internal` chỉ module của bạn import được.",
        "`go.mod` declares the module name and libraries, `go.sum` records checksums, and both are committed. Every tool is part of the `go` command, including formatting and tests. Only your own module can import from an `internal` directory.",
        [[`go mod init example.com/app
go get github.com/jackc/pgx/v5
go mod tidy
gofmt -w .
go vet ./...
GOOS=linux GOARCH=arm64 go build -o app ./cmd/app`, "", "sh"]]],
      ["JSON", "JSON",
        "Chỉ trường viết hoa mới được xuất ra JSON. Tag đặt tên khóa, `omitempty` bỏ qua giá trị rỗng.",
        "Only capitalised fields are exported to JSON. Tags set the key name, and `omitempty` skips empty values.",
        [[`type User struct {
	Name  string \`json:"name"\`
	Email string \`json:"email,omitempty"\`
	age   int
}

func main() {
	out, _ := json.Marshal(User{Name: "An", age: 20})
	fmt.Println(string(out))

	var u User
	err := json.Unmarshal([]byte(\`{"name":"Binh","email":"b@example.com"}\`), &u)
	fmt.Println(u.Name, u.Email, err)
}`, `{"name":"An"}
Binh b@example.com <nil>`]]],
      ["HTTP server", "An HTTP server",
        "Thư viện chuẩn đủ để làm API: từ Go 1.22 router hiểu phương thức và tham số đường dẫn. Mỗi request chạy trong goroutine riêng. Ví dụ dùng `httptest` để gọi thử mà không mở cổng thật.",
        "The standard library is enough for an API: since Go 1.22 the router understands methods and path parameters. Each request runs in its own goroutine. The example uses `httptest` to call it without opening a real port.",
        [[`func routes() http.Handler {
	mux := http.NewServeMux()
	mux.HandleFunc("GET /users/{id}", func(w http.ResponseWriter, r *http.Request) {
		w.Header().Set("Content-Type", "application/json")
		json.NewEncoder(w).Encode(map[string]string{"id": r.PathValue("id")})
	})
	return mux
}

func main() {
	// real server: http.ListenAndServe(":8080", routes())
	rec := httptest.NewRecorder()
	routes().ServeHTTP(rec, httptest.NewRequest("GET", "/users/7", nil))
	fmt.Print(rec.Code, " ", rec.Body)

	rec = httptest.NewRecorder()
	routes().ServeHTTP(rec, httptest.NewRequest("POST", "/users/7", nil))
	fmt.Println(rec.Code)
}`, `200 {"id":"7"}
405`]]],
      ["Test", "Testing",
        "File kết thúc bằng `_test.go`, hàm bắt đầu bằng `Test`. Kiểu viết quen thuộc là table test: một danh sách ca, chạy từng ca bằng `t.Run`.",
        "Files end in `_test.go` and functions start with `Test`. The usual style is a table test: a list of cases, each run with `t.Run`.",
        [[`func TestSlug(t *testing.T) {
	cases := map[string]string{
		"Hello World": "hello-world",
		"  a  b ":     "a-b",
	}
	for in, want := range cases {
		t.Run(in, func(t *testing.T) {
			if got := Slug(in); got != want {
				t.Errorf("Slug(%q) = %q, want %q", in, got, want)
			}
		})
	}
}`, ""]]],
      ["Đọc từng dòng, ghép chuỗi","Reading lines, building strings","`bufio.Scanner` đọc từng dòng nên file lớn cũng không tốn bộ nhớ; nhớ kiểm tra `Err` sau vòng lặp. Mọi thứ có `Read` đều dùng được: file, mạng, chuỗi. Ghép nhiều chuỗi thì dùng `strings.Builder`, vì `+=` chép lại từ đầu mỗi lần.","`bufio.Scanner` reads line by line, so big files use little memory; check `Err` after the loop. Anything with `Read` works: files, network, strings. To join many strings use `strings.Builder`, because `+=` copies everything each time.",[["package main\n\nimport (\n\t\"bufio\"\n\t\"fmt\"\n\t\"strings\"\n)\n\nfunc main() {\n\tinput := strings.NewReader(\"GET /home 200\\nGET /x 404\\nPOST /login 200\\n\")\n\tcount := map[string]int{}\n\tvar out strings.Builder\n\n\tscanner := bufio.NewScanner(input)\n\tfor scanner.Scan() {\n\t\tf := strings.Fields(scanner.Text())\n\t\tcount[f[2]]++\n\t\tfmt.Fprintf(&out, \"%-6s|\", f[1])\n\t}\n\tif err := scanner.Err(); err != nil {\n\t\tpanic(err)\n\t}\n\tfmt.Println(count, out.String())\n}","map[200:2 404:1] /home |/x    |/login|"]]],
      ["Nhúng file vào chương trình","Embedding files in the program","Dòng `//go:embed` đưa file vào thẳng file chạy lúc build. Web server cùng HTML, CSS thành đúng một file, chép lên máy chủ là chạy. Không được có dấu cách sau `//`.","The `//go:embed` line puts files into the program at build time. A web server with its HTML and CSS becomes a single file you copy to the server and run. There must be no space after `//`.",[["package main\n\nimport (\n\t\"embed\"\n\t\"io/fs\"\n\t\"log\"\n\t\"net/http\"\n)\n\n//go:embed public\nvar files embed.FS\n\nfunc main() {\n\tpublic, err := fs.Sub(files, \"public\")\n\tif err != nil {\n\t\tlog.Fatal(err)\n\t}\n\thttp.Handle(\"/\", http.FileServer(http.FS(public)))\n\tlog.Fatal(http.ListenAndServe(\":8080\", nil))\n}",""]]]
    ]]
];
