LESSONS["julia"] = [
    ["Cú pháp và kiểu dữ liệu", "Syntax and types", [
      ["Chạy Julia", "Running Julia",
        "Julia dành cho tính toán khoa học: viết ngắn như Python nhưng biên dịch ra mã máy lúc chạy, tốc độ gần C. Lần gọi hàm đầu tiên chậm hơn vì phải biên dịch. Chỉ số đếm từ 1.",
        "Julia targets scientific computing: as concise as Python but compiled to machine code at runtime, with speed near C. The first call to a function is slower because it compiles. Indexes start at 1.",
        [[`name = "Julia"
println("Hello $name")
println(7 / 2, " ", 7 ÷ 2, " ", 7 % 2, " ", 2^10, " ", 1 // 3 + 1 // 6)`, `Hello Julia
3.5 3 1 1024 1//2`]]],
      ["Kiểu và chuỗi", "Types and strings",
        "Kiểu là tùy chọn và chủ yếu để chọn phương thức. Hỗ trợ sẵn phân số, số phức, số lớn tùy ý. Chuỗi nối bằng `*`. Viết được `2x` thay cho `2 * x`.",
        "Types are optional and mainly used to choose methods. Fractions, complex numbers and big integers are built in. Strings join with `*`. You can write `2x` for `2 * x`.",
        [[`x = 3
println(typeof(x), " ", typeof(2.5), " ", typeof("a"), " ", typeof('a'))
println(2x + 1, " ", big(2)^70, " ", (1 + 2im) * im)
println("to" * "kyo", " ", uppercase("tokyo"), " ", "tokyo"[1:3], " ", parse(Int, "42") + 1)
println(join(split("a,b,c", ","), "-"), " ", round(3.14159, digits = 2))
println(something(nothing, "default"))`, `Int64 Float64 String Char
7 1180591620717411303424 -2 + 1im
tokyo TOKYO tok 43
a-b-c 3.14
default`]]],
      ["if và vòng lặp", "if and loops",
        "Khối kết thúc bằng `end`. Vòng lặp nhanh ngang phép toán trên mảng, không cần né như Python. Điều kiện phải là `Bool`.",
        "Blocks finish with `end`. Loops are as fast as array operations, so there's no need to avoid them as in Python. Conditions must be `Bool`.",
        [[`score = 72
grade = score >= 80 ? "A" : score >= 65 ? "B" : "C"
println(grade)

for i in 1:3, j in 1:3
    i < j && print((i, j), " ")
end
for (i, s) in enumerate(["a", "b"])
    print(i, s, " ")
end

function collatz(n)
    steps = 0
    while n != 1
        n = iseven(n) ? n ÷ 2 : 3n + 1
        steps += 1
    end
    steps
end
println(collatz(27))`, `B
(1, 2) (1, 3) (2, 3) 1a 2b 111`]]]
    ]],
    ["Hàm và kiểu", "Functions and types", [
      ["Hàm", "Functions",
        "Hàm ngắn viết trên một dòng. Tham số sau dấu `;` gọi theo tên. Dấu chấm áp hàm bất kỳ lên từng phần tử. Tên kết thúc bằng `!` là hàm sửa tham số.",
        "Short functions fit on one line. Parameters after `;` are named. A dot applies any function element by element. A name ending in `!` means the function modifies its argument.",
        [[`square(x) = x^2
greet(name; prefix = "Hi") = "$prefix $name"

println(square(5), " ", square.([1, 2, 3]), " ", greet("An", prefix = "Yo"))
println(map(x -> x + 1, [1, 2]), " ", filter(isodd, 1:6), " ", sum(square, 1:3))

v = [3, 1, 2]
sort!(v)
lo, hi = extrema(v)
println(v, " ", lo, " ", hi)
[1, 2, 3, 4] |> sum |> sqrt |> println`, `25 [1, 4, 9] Yo An
[2, 3] [1, 3, 5] 14
[1, 2, 3] 1 3
3.1622776601683795`]]],
      ["Multiple dispatch", "Multiple dispatch",
        "Ý tưởng trung tâm của Julia: một hàm có nhiều phương thức, được chọn theo kiểu của mọi tham số chứ không chỉ object đầu tiên. Nhờ vậy các thư viện viết riêng rẽ vẫn ghép với nhau được.",
        "Julia's central idea: one function has many methods, chosen by the types of all arguments rather than just the first object. This lets independently written libraries work together.",
        [[`abstract type Shape end
struct Circle <: Shape
    r::Float64
end
struct Rect <: Shape
    w::Float64
    h::Float64
end

area(c::Circle) = 3.14 * c.r^2
area(r::Rect) = r.w * r.h
info(s::Shape) = "$(nameof(typeof(s))) $(area(s))"

meet(a::Shape, b::Shape) = "generic"
meet(a::Circle, b::Rect) = "circle and rect"

println(info.([Circle(1), Rect(2, 3)]))
println(meet(Circle(1), Rect(1, 1)), ", ", meet(Rect(1, 1), Rect(1, 1)))

Base.:+(a::Rect, b::Rect) = Rect(a.w + b.w, a.h + b.h)
println(Rect(1, 2) + Rect(3, 4))`, `["Circle 3.14", "Rect 6.0"]
circle and rect, generic
Rect(4.0, 6.0)`]]],
      ["Lỗi", "Errors",
        "`try ... catch ... finally`, ném bằng `throw` hoặc `error`. Hàm có thể không tìm thấy thường trả về `nothing`.",
        "Use `try ... catch ... finally` and raise with `throw` or `error`. Functions that may find nothing usually return `nothing`.",
        [[`function port(text)
    n = tryparse(Int, text)
    n === nothing && error("not a number: $text")
    1 <= n <= 65535 || throw(DomainError(n, "out of range"))
    n
end

for t in ["80", "x", "99999"]
    try
        println(port(t))
    catch e
        println(e isa ErrorException ? e.msg : "bad value $(e.val)")
    end
end
println(findfirst(==(5), [1, 2]) === nothing)`, `80
not a number: x
bad value 99999
true`]]],
      ["Struct và kiểu có tham số","Structs and parametric types","`struct` mặc định không sửa được và chạy nhanh. Ghi kiểu cụ thể cho từng trường, hoặc dùng tham số `T`: để trường không kiểu hay kiểu trừu tượng là lý do chậm phổ biến nhất. Thêm phép toán bằng cách mở rộng hàm trong `Base`.","A `struct` can't be changed by default and is fast. Give each field a concrete type or a parameter `T`: untyped or abstract fields are the most common reason for slow code. Add operators by extending functions from `Base`.",[["struct Vec{T<:Real}\n    x::T\n    y::T\nend\n\nBase.:+(a::Vec, b::Vec) = Vec(a.x + b.x, a.y + b.y)\nBase.show(io::IO, v::Vec) = print(io, \"<\", v.x, \", \", v.y, \">\")\nlen(v::Vec) = hypot(v.x, v.y)\n\na = Vec(3, 4)\nprintln(a + Vec(1, 1), \" \", len(a), \" \", typeof(a))\nprintln(isconcretetype(fieldtype(Vec{Int}, :x)))","<4, 5> 5.0 Vec{Int64}\ntrue"]]],
      ["Comprehension, map và do","Comprehensions, map and do","Khối `do` viết hàm nhiều dòng cho tham số đầu tiên, hay gặp nhất với `open` và `map`. Dấu chấm áp dụng hàm lên từng phần tử. Toán tử `|>` chuyển kết quả sang hàm kế tiếp.","A `do` block writes a multi-line function for the first argument, most often with `open` and `map`. A dot applies a function to every item. The `|>` operator passes a result to the next function.",[["println([x^2 for x in 1:6 if isodd(x)])\nprintln([10i + j for i in 1:2, j in 1:3])\n\nlabels = map([\"Kyoto\", \"Nara\"]) do city\n    n = length(city)\n    n > 4 ? uppercase(city) : city\nend\nprintln(labels, \" \", round.([1.26, 2.71], digits=1))\nprintln([4, 2, 7] |> sort |> reverse)\nprintln(sum(abs2, [3, 4]), \" \", count(iseven, 1:9))","[1, 9, 25]\n[11 12 13; 21 22 23]\n[\"KYOTO\", \"Nara\"] [1.3, 2.7]\n[7, 4, 2]\n25 4"]]]
    ]],
    ["Mảng và khoa học", "Arrays and science", [
      ["Mảng và ma trận", "Arrays and matrices",
        "Mảng nhiều chiều có sẵn trong ngôn ngữ. Phép có dấu chấm (`.*`) làm trên từng phần tử, `*` là nhân ma trận. Cắt mảng tạo bản sao, dùng `@view` để tránh.",
        "Multidimensional arrays are part of the language. Dotted operators (`.*`) work element by element and `*` is matrix multiplication. Slicing copies; use `@view` to avoid it.",
        [[`using LinearAlgebra

A = [2 1; 1 3]
b = [3, 5]
println(A * A, " ", A .* A)
println(A \\ b, " ", det(A), " ", A')
println(size(A), " ", A[1, :], " ", A[A .> 1])

v = collect(1:5)
push!(v, 6)
println(v[end], " ", v[2:3], " ", [x^2 for x in v if iseven(x)])
println(sum(A, dims = 1), " ", zeros(2))`, `[5 5; 5 10] [4 1; 1 9]
[0.8, 1.4] 5.0 [2 1; 1 3]
(2, 2) [2, 1] [2, 3]
6 [2, 3] [4, 16, 36]
[3 4] [0.0, 0.0]`]]],
      ["Dict, Set, tuple", "Dicts, sets, tuples",
        "`Dict` tra theo khóa, không giữ thứ tự. Named tuple gọn như một struct nhỏ. Tuple không sửa được.",
        "A `Dict` looks up by key and keeps no order. A named tuple is like a tiny struct. Tuples can't be changed.",
        [[`count = Dict{String,Int}()
for w in split("to be or not to be")
    count[w] = get(count, w, 0) + 1
end
println(sort(collect(count)))
println(haskey(count, "xyz"), " ", length(Set([1, 1, 2])))

user = (name = "An", age = 20)
println(user.name, " ", merge(user, (age = 21,)))`, `["be" => 2, "not" => 1, "or" => 1, "to" => 2]
false 2
An (name = "An", age = 21)`]]],
      ["Thống kê và tốc độ", "Statistics and speed",
        "Đặt code trong hàm vì biến toàn cục làm chậm. Hàm nên trả về cùng một kiểu trong mọi nhánh. Đo bằng `@time` hoặc gói BenchmarkTools, kiểm tra kiểu bằng `@code_warntype`.",
        "Put code in functions, because globals slow it down. A function should return one type on every branch. Measure with `@time` or BenchmarkTools and check types with `@code_warntype`.",
        [[`using Statistics, Random

function estimate_pi(n)
    hits = 0
    for _ in 1:n
        hits += rand()^2 + rand()^2 <= 1
    end
    4hits / n
end

Random.seed!(1)
println(abs(estimate_pi(10^7) - pi) < 0.01)
data = [2, 4, 4, 5, 9]
println(mean(data), " ", median(data), " ", round(std(data), digits = 2))
println(round(cor([1, 2, 3], [2, 4, 7]), digits = 3))`, `true
4.8 4.0 2.59
0.993`]]],
      ["Song song", "Parallelism",
        "`Threads.@threads` chia vòng lặp ra nhiều thread, phải khởi động bằng `julia -t auto`. Nhiều thread cùng ghi thì dùng `Atomic` hoặc khóa. `@async` hợp với việc chờ I/O.",
        "`Threads.@threads` splits a loop across threads; start with `julia -t auto`. For shared writes use `Atomic` or a lock. `@async` suits waiting on I/O.",
        [[`total = Threads.Atomic{Int}(0)
Threads.@threads for i in 1:1000
    Threads.atomic_add!(total, i)
end
println(total[])

tasks = [@async (sleep(0.02); i^2) for i in 1:4]
println(fetch.(tasks))`, `500500
[1, 4, 9, 16]`]]],
      ["Gói và môi trường", "Packages and environments",
        "Trình quản lý gói có sẵn, mỗi dự án có `Project.toml` và `Manifest.toml` riêng. Hay dùng: DataFrames, Plots, DifferentialEquations, JuMP, Flux.",
        "The package manager is built in, and each project has its own `Project.toml` and `Manifest.toml`. Popular packages are DataFrames, Plots, DifferentialEquations, JuMP and Flux.",
        [[`using Pkg
Pkg.activate(".")
Pkg.add(["DataFrames", "Plots"])

using DataFrames, Plots
df = DataFrame(city = ["Hue", "Hanoi", "Hue"], sales = [10, 25, 14])
combine(groupby(df, :city), :sales => sum => :total)

x = range(0, 2pi, length = 100)
plot(x, sin.(x), label = "sin", xlabel = "x")
savefig("sin.png")`, ""]]]
    ]]
];
