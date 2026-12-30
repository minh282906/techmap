LESSONS["elixir"] = [
    ["Cú pháp và kiểu dữ liệu", "Syntax and types", [
      ["Chạy Elixir", "Running Elixir",
        "Elixir chạy trên BEAM, máy ảo của Erlang vốn làm cho tổng đài điện thoại: chịu được hàng triệu process nhẹ và tự phục hồi khi lỗi. `iex` mở chế độ gõ thử. File `.exs` chạy thẳng, `.ex` thì biên dịch.",
        "Elixir runs on BEAM, the Erlang virtual machine built for telephone switches: it handles millions of light processes and recovers from failures. `iex` opens an interactive prompt. `.exs` files run directly and `.ex` files are compiled.",
        [[`name = "Elixir"
IO.puts("Hello #{name}")
IO.inspect([7 / 2, div(7, 2), rem(7, 2), 1_000_000])`, `Hello Elixir
[3.5, 3, 1, 1000000]`]]],
      ["Kiểu dữ liệu", "Data types",
        "Mọi dữ liệu đều bất biến. Atom `:ok` là hằng số mang tên chính nó. Tuple `{}` có kích thước cố định, list `[]` là danh sách liên kết, map `%{}` tra theo khóa. Chỉ `nil` và `false` là sai.",
        "All data is immutable. An atom `:ok` is a constant named after itself. Tuples `{}` have a fixed size, lists `[]` are linked and maps `%{}` look up by key. Only `nil` and `false` are falsy.",
        [[`user = %{name: "An", age: 20}
older = %{user | age: 21}
IO.inspect({user.age, older.age, user[:phone], Map.put(user, :city, "Hue")})

list = [1, 2, 3]
IO.inspect([0 | list] ++ [4])
IO.inspect({hd(list), tl(list), length(list), elem({:ok, 5}, 1)})
IO.inspect(String.upcase("hà nội") <> "!")
IO.inspect(String.split("a,b", ","))`, `{20, 21, nil, %{name: "An", age: 20, city: "Hue"}}
[0, 1, 2, 3, 4]
{1, [2, 3], 3, 5}
"HÀ NỘI!"
["a", "b"]`]]],
      ["Pattern matching", "Pattern matching",
        "Dấu `=` là khớp mẫu chứ không phải gán: hai bên phải khớp, và biến bên trái nhận giá trị tương ứng. `^x` dùng giá trị cũ của `x` thay vì gán lại.",
        "`=` matches a pattern rather than assigning: both sides must fit and variables on the left take the matching values. `^x` uses the existing value of `x` instead of rebinding.",
        [[`{:ok, value} = {:ok, 42}
[first | rest] = [1, 2, 3]
%{name: name} = %{name: "An", age: 20}
IO.inspect({value, first, rest, name})

x = 1
result =
  case {1, 5} do
    {^x, y} when y > 3 -> "matched #{y}"
    _ -> "no"
  end
IO.puts(result)

try do
  {:ok, _} = {:error, :timeout}
rescue
  e in MatchError -> IO.puts(Exception.message(e))
end`, `{42, 1, [2, 3], "An"}
matched 5
no match of right hand side value:

    {:error, :timeout}`]]]
    ]],
    ["Hàm và dữ liệu", "Functions and data", [
      ["Module và hàm", "Modules and functions",
        "Hàm nằm trong module, có thể có nhiều mệnh đề chọn theo mẫu. `def` công khai, `defp` riêng tư. Tên hàm luôn đi kèm số tham số, như `area/1`.",
        "Functions live in modules and can have several clauses chosen by pattern. `def` is public and `defp` private. A function is always named with its arity, such as `area/1`.",
        [[`defmodule Geometry do
  @pi 3.14

  def area({:circle, r}), do: @pi * r * r
  def area({:rect, w, h}) when w > 0 and h > 0, do: w * h
  def area(_), do: {:error, :unknown_shape}

  def greet(name, prefix \\\\ "Hi"), do: join(prefix, name)
  defp join(a, b), do: "#{a} #{b}"
end

IO.inspect(Enum.map([{:circle, 1}, {:rect, 2, 3}, :line], &Geometry.area/1))
IO.puts(Geometry.greet("An"))`, `[3.14, 6, {:error, :unknown_shape}]
Hi An`]]],
      ["Pipe và Enum", "Pipes and Enum",
        "`|>` đưa kết quả bên trái vào tham số đầu của hàm bên phải, đọc từ trên xuống. `Enum` xử lý ngay, `Stream` tính lười cho dữ liệu lớn.",
        "`|>` passes the left result as the first argument of the function on the right, reading top to bottom. `Enum` works eagerly and `Stream` lazily for large data.",
        [[`"to be or not to be"
|> String.split()
|> Enum.frequencies()
|> Enum.sort_by(fn {word, n} -> {-n, word} end)
|> IO.inspect()

items = [%{name: "pen", price: 2}, %{name: "lamp", price: 30}, %{name: "desk", price: 90}]
items |> Enum.filter(&(&1.price > 10)) |> Enum.map(& &1.name) |> IO.inspect()
IO.inspect(Enum.reduce(items, 0, fn i, sum -> i.price + sum end))

IO.inspect(for x <- 1..3, y <- 1..3, x < y, do: {x, y})
1 |> Stream.iterate(&(&1 * 2)) |> Enum.take(6) |> IO.inspect()`, `[{"be", 2}, {"to", 2}, {"not", 1}, {"or", 1}]
["lamp", "desk"]
122
[{1, 2}, {1, 3}, {2, 3}]
[1, 2, 4, 8, 16, 32]`]]],
      ["Đệ quy", "Recursion",
        "Không có vòng lặp kiểu `while`; lặp bằng đệ quy hoặc `Enum`. Đệ quy đuôi với biến tích lũy không tốn stack.",
        "There is no `while` loop; repeat with recursion or `Enum`. Tail recursion with an accumulator uses no extra stack.",
        [[`defmodule Collatz do
  def steps(n, count \\\\ 0)
  def steps(1, count), do: count
  def steps(n, count) when rem(n, 2) == 0, do: steps(div(n, 2), count + 1)
  def steps(n, count), do: steps(3 * n + 1, count + 1)
end

IO.puts(Collatz.steps(27))`, `111`]]],
      ["if, cond, with", "if, cond, with",
        "`cond` thay chuỗi if-else. `with` nối nhiều bước có thể thất bại: bước nào không khớp thì trả về ngay giá trị đó.",
        "`cond` replaces an if-else chain. `with` joins several steps that may fail: the first that doesn't match is returned at once.",
        [[`defmodule Settings do
  def port(params) do
    with {:ok, text} <- Map.fetch(params, "port"),
         {n, ""} <- Integer.parse(text),
         true <- n in 1..65_535 do
      {:ok, n}
    else
      :error -> {:error, :invalid}
      false -> {:error, :out_of_range}
      {_, rest} -> {:error, {:extra, rest}}
    end
  end
end

for p <- [%{"port" => "80"}, %{}, %{"port" => "99999"}, %{"port" => "80x"}] do
  IO.inspect(Settings.port(p))
end

score = 72
IO.puts(cond do
  score >= 80 -> "A"
  score >= 65 -> "B"
  true -> "C"
end)`, `{:ok, 80}
{:error, :invalid}
{:error, :out_of_range}
{:error, {:extra, "x"}}
B`]]],
      ["Struct và protocol", "Structs and protocols",
        "Struct là map có khóa cố định, thuộc một module. Protocol cho phép cùng một hàm hoạt động khác nhau theo kiểu.",
        "A struct is a map with fixed keys belonging to a module. A protocol lets one function behave differently per type.",
        [[`defmodule User do
  @enforce_keys [:name]
  defstruct [:name, age: 18]
end

defprotocol Describe do
  def text(value)
end
defimpl Describe, for: User do
  def text(u), do: "#{u.name} (#{u.age})"
end
defimpl Describe, for: Integer do
  def text(n), do: "number #{n}"
end

defmodule Main do
  def run do
    user = %User{name: "An"}
    IO.inspect(%{user | age: 21})
    IO.puts(Describe.text(user) <> ", " <> Describe.text(7))
  end
end
Main.run()`, `%User{name: "An", age: 21}
An (18), number 7`]]],
      ["Enum, Stream, for","Enum, Stream, for","`Enum` làm xong từng bước rồi mới sang bước sau, `Stream` đưa từng phần tử đi hết các bước nên hợp với dữ liệu lớn hoặc vô hạn. `for` lọc, ghép nhiều danh sách và đổ thẳng vào map được. Từ Elixir 1.10, dòng đếm từ viết gọn thành `Enum.frequencies(words)`.","`Enum` finishes each step before the next, while `Stream` passes items through all steps one at a time, good for large or endless data. `for` can filter, combine lists and build a map directly. Since Elixir 1.10 the word count is simply `Enum.frequencies(words)`.",[["words = String.split(\"to be or not to be\")\nIO.inspect(Enum.reduce(words, %{}, fn w, acc -> Map.update(acc, w, 1, &(&1 + 1)) end))\nIO.inspect(Enum.group_by([\"Kyoto\", \"Nara\", \"Osaka\"], &String.length/1))\nIO.inspect(Enum.chunk_every(1..5, 2))\n\n1\n|> Stream.iterate(&(&1 * 2))\n|> Stream.filter(&(rem(&1, 3) == 1))\n|> Enum.take(4)\n|> IO.inspect()\n\nIO.inspect(for x <- 1..3, y <- [:a, :b], x != 2, do: {x, y})\nIO.inspect(for {k, v} <- %{a: 1, b: 2}, into: %{}, do: {k, v * 10})","%{\"be\" => 2, \"not\" => 1, \"or\" => 1, \"to\" => 2}\n%{4 => [\"Nara\"], 5 => [\"Kyoto\", \"Osaka\"]}\n[[1, 2], [3, 4], [5]]\n[1, 4, 16, 64]\n[{1, :a}, {1, :b}, {3, :a}, {3, :b}]\n%{a: 10, b: 20}"]]],
      ["Đọc dữ liệu nhị phân","Reading binary data","Pattern matching của Elixir đi được tới từng bit, nên đọc header ảnh hay gói tin mạng chỉ cần một dòng. Đây là di sản từ Erlang, vốn viết cho tổng đài điện thoại.","Elixir's pattern matching goes down to single bits, so an image header or a network packet can be read in one line. It comes from Erlang, which was made for telephone exchanges.",[["packet = <<4::4, 5::4, 1500::16, \"hello\">>\n<<version::4, header::4, length::16, body::binary>> = packet\nIO.inspect({version, header, length, body})\n\n\"GET \" <> path = \"GET /home\"\nIO.puts(path)\n\n<<r, g, b>> = Base.decode16!(\"FF8000\")\nIO.inspect([r, g, b])\nIO.inspect({String.length(\"Hà Nội\"), byte_size(\"Hà Nội\")})","{4, 5, 1500, \"hello\"}\n/home\n[255, 128, 0]\n{6, 9}"]]]
    ]],
    ["Process và dự án", "Processes and projects", [
      ["Process", "Processes",
        "Process của BEAM nhẹ hơn thread rất nhiều, không chia sẻ bộ nhớ, chỉ gửi tin nhắn cho nhau. `Task` chạy việc song song và lấy kết quả.",
        "BEAM processes are far lighter than threads, share no memory and only send messages. `Task` runs work in parallel and collects results.",
        [[`parent = self()
spawn(fn -> send(parent, {:result, Enum.sum(1..100)}) end)

receive do
  {:result, n} -> IO.puts("got #{n}")
after
  1000 -> IO.puts("timed out")
end

1..4
|> Task.async_stream(fn n -> Process.sleep(10); n * n end)
|> Enum.map(fn {:ok, n} -> n end)
|> IO.inspect()`, `got 5050
[1, 4, 9, 16]`]]],
      ["GenServer", "GenServer",
        "Khuôn mẫu cho process giữ trạng thái. `call` chờ trả lời, `cast` thì không. Tin nhắn được xử lý lần lượt nên không cần khóa.",
        "The template for a process that keeps state. `call` waits for a reply and `cast` doesn't. Messages are handled one at a time, so no locks are needed.",
        [[`defmodule Counter do
  use GenServer

  def start_link(n), do: GenServer.start_link(__MODULE__, n, name: __MODULE__)
  def add(n), do: GenServer.cast(__MODULE__, {:add, n})
  def value, do: GenServer.call(__MODULE__, :value)

  @impl true
  def init(n), do: {:ok, n}
  @impl true
  def handle_cast({:add, n}, state), do: {:noreply, state + n}
  @impl true
  def handle_call(:value, _from, state), do: {:reply, state, state}
end

{:ok, _pid} = Counter.start_link(10)
Counter.add(5)
Counter.add(1)
IO.puts(Counter.value())`, `16`]]],
      ["Supervisor", "Supervisors",
        "Triết lý là cứ để lỗi xảy ra: process hỏng thì supervisor khởi động lại từ trạng thái sạch, thay vì viết code phòng thủ khắp nơi.",
        "The philosophy is to let it crash: when a process fails, its supervisor restarts it from a clean state instead of defensive code everywhere.",
        [[`defmodule Worker do
  use Agent
  def start_link(_), do: Agent.start_link(fn -> 0 end, name: __MODULE__)
end

{:ok, _} = Supervisor.start_link([Worker], strategy: :one_for_one)
Agent.update(Worker, &(&1 + 5))
old = Process.whereis(Worker)
IO.puts(Agent.get(Worker, & &1))

Process.exit(old, :kill)
Process.sleep(50)
IO.puts("restarted: #{Process.whereis(Worker) != old}, state: #{Agent.get(Worker, & &1)}")`, `5
restarted: true, state: 0`]]],
      ["Mix và Phoenix", "Mix and Phoenix",
        "Mix tạo dự án, tải thư viện từ Hex, chạy test. Phoenix là web framework chính; LiveView làm giao diện thời gian thực mà gần như không viết JavaScript.",
        "Mix creates projects, fetches libraries from Hex and runs tests. Phoenix is the main web framework; LiveView builds real-time interfaces with almost no JavaScript.",
        [[`mix new app
mix deps.get
mix test
mix phx.new shop
mix phx.server`, "", "sh"],
        [`defmodule ShopWeb.CounterLive do
  use ShopWeb, :live_view

  def mount(_params, _session, socket), do: {:ok, assign(socket, count: 0)}

  def handle_event("add", _params, socket) do
    {:noreply, update(socket, :count, &(&1 + 1))}
  end

  def render(assigns) do
    ~H"""
    <p>Count: {@count}</p>
    <button phx-click="add">Add</button>
    """
  end
end`, ""]]],
      ["Chạy song song với Task","Running in parallel with Task","`Task.async_stream` chia việc cho nhiều process, giới hạn số lượng cùng chạy và vẫn trả kết quả đúng thứ tự. Chỉ cần một việc thì `Task.async` rồi `await`.","`Task.async_stream` spreads work over many processes, limits how many run at once and still returns results in order. For a single job, use `Task.async` and `await`.",[["slow = fn n ->\n  Process.sleep(50)\n  n * n\nend\n\n{time, result} =\n  :timer.tc(fn ->\n    1..8\n    |> Task.async_stream(slow, max_concurrency: 8)\n    |> Enum.map(fn {:ok, value} -> value end)\n  end)\n\nIO.inspect(result)\nIO.puts(if time < 300_000, do: \"ran together\", else: \"one by one\")","[1, 4, 9, 16, 25, 36, 49, 64]\nran together"]]],
      ["Agent giữ trạng thái","Keeping state in an Agent","Dữ liệu Elixir không sửa được, nên trạng thái chung nằm trong một process. `Agent` là cách ngắn nhất cho việc đó; cần thêm logic thì dùng GenServer. Mọi lần cập nhật đi qua lần lượt nên không bị tranh nhau.","Elixir data can't change, so shared state lives in a process. An `Agent` is the shortest way; use a GenServer when you need more logic. Updates go through one by one, so nothing collides.",[["{:ok, counter} = Agent.start_link(fn -> %{} end)\n\n1..100\n|> Enum.map(fn n ->\n  Task.async(fn ->\n    Agent.update(counter, fn m -> Map.update(m, rem(n, 2), 1, &(&1 + 1)) end)\n  end)\nend)\n|> Enum.each(&Task.await/1)\n\nIO.inspect(Agent.get(counter, & &1))","%{0 => 50, 1 => 50}"]]]
    ]]
];
