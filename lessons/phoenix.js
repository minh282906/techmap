LESSONS["phoenix"] = [
    ["Dùng Phoenix", "Using Phoenix", [
      ["Tạo dự án", "Creating a project",
        "Cần có Elixir và PostgreSQL. Mở `http://localhost:4000`.",
        "Needs Elixir and PostgreSQL. Open `http://localhost:4000`.",
        [[`mix archive.install hex phx_new
mix phx.new shop
cd shop
mix ecto.create
mix phx.server`, "", "sh"]]],
      ["Một trang LiveView", "A LiveView page",
        "Bấm nút thì server xử lý rồi gửi lại con số mới. Không có dòng JavaScript nào.",
        "Press the button, the server handles it and sends back the new number. No JavaScript at all.",
        [[`defmodule ShopWeb.CounterLive do
  use ShopWeb, :live_view

  def mount(_params, _session, socket) do
    {:ok, assign(socket, count: 0)}
  end

  def handle_event("add", _params, socket) do
    {:noreply, update(socket, :count, &(&1 + 1))}
  end

  def render(assigns) do
    ~H"""
    <p>Count: {@count}</p>
    <button phx-click="add">Add</button>
    """
  end
end`, "", "text"],
        [`# lib/shop_web/router.ex, inside scope "/"
live "/counter", CounterLive`, "", "text"]]],
      ["Báo cho mọi người đang mở", "Updating everyone at once",
        "PubSub gửi tin tới mọi process đã đăng ký, kể cả ở server khác trong cụm.",
        "PubSub sends a message to every subscribed process, even on other servers in the cluster.",
        [[`def mount(_params, _session, socket) do
  if connected?(socket), do: Phoenix.PubSub.subscribe(Shop.PubSub, "orders")
  {:ok, assign(socket, latest: nil)}
end

def handle_info({:new_order, order}, socket) do
  {:noreply, assign(socket, latest: order)}
end

# anywhere in the app
Phoenix.PubSub.broadcast(Shop.PubSub, "orders", {:new_order, order})`, "", "text"]]]
    ]]
];
