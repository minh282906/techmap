LESSONS["framer"] = [
    ["Dùng Framer", "Using Framer", [
      ["Stack, Grid và breakpoint", "Stacks, Grids and breakpoints",
        "Stack tương ứng với flexbox, Grid với CSS Grid. Dựng bản desktop trước, rồi chỉnh riêng ở tablet và phone: thay đổi ở bản desktop chảy xuống hai bản kia, trừ những chỗ đã chỉnh riêng.",
        "A Stack maps to flexbox and a Grid to CSS Grid. Build desktop first, then adjust tablet and phone. Desktop changes flow down to them, except where you've overridden something.",
        [[`Width: Fill    ->  flex: 1
Width: Fit     ->  width: fit-content
Gap 24         ->  gap: 24px
Max width 1200 ->  max-width: 1200px`, "", "text"]]],
      ["Component viết bằng React", "Components written in React",
        "Code component là component React thường. `addPropertyControls` biến prop thành ô chỉnh ở cột phải, nên người không biết lập trình vẫn đổi được giá trị.",
        "A code component is an ordinary React component. `addPropertyControls` turns props into fields in the right panel, so people who don't code can still change them.",
        [[`import { addPropertyControls, ControlType } from "framer"

export default function Price({ amount, sale }) {
    const final = Math.round(amount * (1 - sale / 100))
    return <p>{final.toLocaleString("vi-VN")} ₫</p>
}

addPropertyControls(Price, {
    amount: { type: ControlType.Number, defaultValue: 200000, step: 1000, max: 10000000 },
    sale: { type: ControlType.Number, defaultValue: 10, min: 0, max: 100, unit: "%" },
})`, "", "jsx"]]],
      ["Code override", "Code overrides",
        "Override bọc một layer có sẵn để thêm hành vi mà không phải viết lại layer đó. Viết hàm nhận component và trả về component mới, rồi gắn cho layer ở cột phải.",
        "An override wraps an existing layer to add behaviour without rebuilding it. Write a function that takes a component and returns a new one, then attach it to the layer in the right panel.",
        [[`export function withCopyLink(Component) {
    return (props) => (
        <Component
            {...props}
            onClick={() => navigator.clipboard.writeText(window.location.href)}
        />
    )
}`, "", "jsx"]]]
    ]]
];
