LESSONS["redux"] = [
    ["Redux Toolkit", "Redux Toolkit", [
      ["Slice và store", "Slices and the store",
        "`createSlice` gộp state, reducer và action. Trong reducer được viết như sửa trực tiếp vì Immer tạo bản sao phía dưới. Chỉ đưa vào Redux state dùng chung nhiều nơi.",
        "`createSlice` bundles state, reducers and actions. Reducers can be written as mutations because Immer makes copies underneath. Keep only widely shared state in Redux.",
        [[`const cart = createSlice({
  name: "cart",
  initialState: { items: [] },
  reducers: {
    added: (state, action) => { state.items.push(action.payload); },
    removed: (state, action) => { state.items = state.items.filter((i) => i.id !== action.payload); }
  }
});
export const { added, removed } = cart.actions;
export const store = configureStore({ reducer: { cart: cart.reducer } });`, ""]]],
      ["Đọc và gửi action", "Reading and dispatching",
        "`useSelector` chỉ render lại khi giá trị trả về đổi theo `===`. Selector tạo mảng hoặc object mới mỗi lần thì bọc bằng `createSelector`.",
        "`useSelector` re-renders only when its result changes by `===`. Wrap selectors that build new arrays or objects in `createSelector`.",
        [[`const selectTotal = createSelector(
  (s) => s.cart.items,
  (items) => items.reduce((sum, i) => sum + i.price, 0)
);

function Cart() {
  const total = useSelector(selectTotal);
  const dispatch = useDispatch();
  return <button onClick={() => dispatch(added({ id: 1, price: 50 }))}>{total}</button>;
}`, ""]]],
      ["RTK Query", "RTK Query",
        "Dữ liệu từ server nên để RTK Query lo cache, trạng thái tải và gọi lại. Tag nối truy vấn với thao tác ghi: ghi xong thì truy vấn liên quan tự chạy lại.",
        "Let RTK Query handle caching, loading states and refetching for server data. Tags link queries to writes: after a mutation, related queries run again.",
        [[`const api = createApi({
  baseQuery: fetchBaseQuery({ baseUrl: "/api" }),
  tagTypes: ["Post"],
  endpoints: (build) => ({
    posts: build.query({ query: () => "posts", providesTags: ["Post"] }),
    addPost: build.mutation({ query: (body) => ({ url: "posts", method: "POST", body }), invalidatesTags: ["Post"] })
  })
});
export const { usePostsQuery, useAddPostMutation } = api;`, ""]]]
    ]]
];
