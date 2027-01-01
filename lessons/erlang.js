LESSONS["erlang"] = [
    ["Cơ bản", "Basics", [
      ["Module và hàm", "Modules and functions",
        "Tên biến viết hoa chữ đầu. Mỗi vế của hàm kết thúc bằng `;`, vế cuối bằng `.`.",
        "Variable names start with a capital. Each clause ends with `;` and the last one with `.`.",
        [[`-module(shop).
-export([total/1]).

total([]) -> 0;
total([{_Item, Price} | Rest]) -> Price + total(Rest).`, "", "text"],
        [`1> c(shop).
2> shop:total([{pen, 5}, {book, 20}]).
25`, "", "text"]]],
      ["Process gửi tin cho nhau", "Processes sending messages",
        "`spawn` tạo process, `!` gửi tin, `receive` chờ tin.",
        "`spawn` starts a process, `!` sends a message and `receive` waits for one.",
        [[`-module(echo).
-export([start/0, loop/0]).

start() -> spawn(fun loop/0).

loop() ->
    receive
        {From, Text} ->
            From ! {reply, Text},
            loop();
        stop -> ok
    end.`, "", "text"]]],
      ["Tự dựng lại khi hỏng", "Restarting after a crash",
        "Supervisor khai báo các process con. `one_for_one`: con nào hỏng thì chỉ dựng lại con đó, quá 5 lần trong 10 giây thì báo lên trên.",
        "A supervisor lists its child processes. `one_for_one` restarts only the one that failed; more than 5 times in 10 seconds is passed upwards.",
        [[`-module(shop_sup).
-behaviour(supervisor).
-export([start_link/0, init/1]).

start_link() -> supervisor:start_link({local, ?MODULE}, ?MODULE, []).

init([]) ->
    Flags = #{strategy => one_for_one, intensity => 5, period => 10},
    Worker = #{id => cart, start => {cart, start_link, []}},
    {ok, {Flags, [Worker]}}.`, "", "text"]]]
    ]]
];
