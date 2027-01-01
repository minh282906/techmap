LESSONS["streamlit"] = [
    ["Dùng Streamlit", "Using Streamlit", [
      ["App đầu tiên", "A first app",
        "Lưu thành `app.py`. Kéo thanh trượt là bảng tự lọc lại.",
        "Save as `app.py`. Move the slider and the table filters itself.",
        [[`import pandas as pd
import streamlit as st

st.title("Orders")
df = pd.DataFrame({"city": ["Hanoi", "Hue", "Da Nang"], "total": [50, 20, 35]})

limit = st.slider("Minimum total", 0, 60, 10)
st.dataframe(df[df["total"] >= limit])
st.bar_chart(df, x="city", y="total")`, "", "python"],
        [`pip install streamlit
streamlit run app.py`, "", "sh"]]],
      ["Không đọc lại dữ liệu mỗi lần bấm", "Not reloading on every click",
        "`ttl` là thời gian giữ kết quả, tính bằng giây.",
        "`ttl` is how many seconds the result is kept.",
        [[`import pandas as pd
import streamlit as st


@st.cache_data(ttl=600)
def load(path):
    return pd.read_csv(path)


df = load("orders.csv")
st.metric("Orders", len(df))`, "", "python"]]],
      ["Khung chat", "A chat box",
        "`session_state` giữ tin nhắn cũ, vì script chạy lại từ đầu sau mỗi lần gửi.",
        "`session_state` keeps earlier messages, since the script reruns after each one.",
        [[`import streamlit as st

if "messages" not in st.session_state:
    st.session_state.messages = []

if prompt := st.chat_input("Ask something"):
    st.session_state.messages.append(("user", prompt))
    st.session_state.messages.append(("assistant", f"You said: {prompt}"))

for role, text in st.session_state.messages:
    st.chat_message(role).write(text)`, "", "python"]]]
    ]]
];
