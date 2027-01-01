LESSONS["plotly"] = [
    ["Dùng Plotly", "Using Plotly", [
      ["Biểu đồ đầu tiên", "A first chart",
        "Plotly Express vẽ từ DataFrame, chỉ cần nói cột nào là trục nào.",
        "Plotly Express draws from a DataFrame; just say which column goes on which axis.",
        [[`import plotly.express as px

df = px.data.gapminder().query("year == 2007")
fig = px.scatter(
    df, x="gdpPercap", y="lifeExp",
    size="pop", color="continent",
    hover_name="country", log_x=True,
)
fig.show()`, "", "python"]]],
      ["Chỉnh và lưu", "Adjusting and saving",
        "File HTML mở được ở máy không cài Python. Lưu ảnh tĩnh cần thêm gói `kaleido`.",
        "The HTML file opens on machines without Python. Saving a static image needs the `kaleido` package.",
        [[`import plotly.express as px

fig = px.bar(x=["Mon", "Tue", "Wed"], y=[12, 18, 9])
fig.update_layout(title="Orders per day", xaxis_title=None, yaxis_title="Orders")
fig.write_html("orders.html", include_plotlyjs="cdn")
fig.write_image("orders.png", scale=2)`, "", "python"]]],
      ["Dashboard nhỏ bằng Dash", "A small Dash dashboard",
        "Đổi lựa chọn thì hàm chạy lại và biểu đồ tự cập nhật.",
        "Changing the selection reruns the function and updates the chart.",
        [[`import plotly.express as px
from dash import Dash, Input, Output, dcc, html

df = px.data.gapminder()
app = Dash()
app.layout = html.Div([
    dcc.Dropdown(sorted(df["country"].unique()), "Vietnam", id="country"),
    dcc.Graph(id="chart"),
])


@app.callback(Output("chart", "figure"), Input("country", "value"))
def draw(country):
    return px.line(df[df["country"] == country], x="year", y="lifeExp")


if __name__ == "__main__":
    app.run(debug=True)`, "", "python"]]]
    ]]
];
