LESSONS["mui"] = [
    ["Dùng Material UI", "Using Material UI", [
      ["Component và prop sx", "Components and the sx prop",
        "`sx` nhận CSS kèm token của theme: `p: 2` là 16px, `color: \"primary.main\"` lấy màu từ theme. Hợp cho chỉnh lẻ, style dùng lại thì viết bằng `styled`.",
        "`sx` takes CSS plus theme tokens: `p: 2` is 16px and `color: \"primary.main\"` reads the theme. It suits one-off tweaks; use `styled` for reusable styles.",
        [[`import { Button, Stack, TextField } from "@mui/material";

export function Login() {
  return (
    <Stack spacing={2} sx={{ maxWidth: 360, p: 2 }}>
      <TextField label="Email" type="email" />
      <Button variant="contained">Sign in</Button>
    </Stack>
  );
}`, ""]]],
      ["Theme tập trung", "A central theme",
        "Khai báo màu, chữ, mặc định của component một nơi rồi bọc app bằng `ThemeProvider`. Sửa ở `components` để khỏi lặp lại `sx` khắp nơi.",
        "Declare colours, type and component defaults in one place and wrap the app in `ThemeProvider`. Edit `components` instead of repeating `sx` everywhere.",
        [[`const theme = createTheme({
  palette: { mode: "dark", primary: { main: "#8bc34a" } },
  shape: { borderRadius: 0 },
  components: { MuiButton: { defaultProps: { disableElevation: true } } }
});`, ""]]]
    ]]
];
