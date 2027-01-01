LESSONS["maui"] = [
    ["Dùng .NET MAUI", "Using .NET MAUI", [
      ["Tạo và chạy", "Creating and running",
        "Trên Windows có thể chạy ngay bản Windows, không cần máy ảo.",
        "On Windows you can run the Windows version at once, with no emulator.",
        [[`dotnet workload install maui
dotnet new maui -n MyApp
cd MyApp
dotnet build -t:Run -f net11.0-android`, "", "sh"]]],
      ["Một màn hình", "One screen",
        "XAML tả giao diện, file C# đi kèm xử lý khi bấm.",
        "XAML describes the screen and the C# file beside it handles the tap.",
        [[`<ContentPage xmlns="http://schemas.microsoft.com/dotnet/2021/maui"
             xmlns:x="http://schemas.microsoft.com/winfx/2009/xaml"
             x:Class="MyApp.MainPage">
  <VerticalStackLayout Padding="24" Spacing="12">
    <Label x:Name="CountLabel" Text="0" FontSize="32" />
    <Button Text="Add" Clicked="OnAdd" />
  </VerticalStackLayout>
</ContentPage>`, "", "xml"],
        [`namespace MyApp;

public partial class MainPage : ContentPage
{
    int count;

    public MainPage() => InitializeComponent();

    void OnAdd(object sender, EventArgs e) => CountLabel.Text = (++count).ToString();
}`, "", "csharp"]]],
      ["Gắn dữ liệu (binding)", "Data binding",
        "Đổi `Name` là màn hình tự đổi. Bộ công cụ sinh sẵn phần thông báo thay đổi.",
        "Change `Name` and the screen follows. The toolkit generates the change notices.",
        [[`using CommunityToolkit.Mvvm.ComponentModel;
using CommunityToolkit.Mvvm.Input;

public partial class ProfileViewModel : ObservableObject
{
    [ObservableProperty]
    private string name = "";

    [RelayCommand]
    private void Clear() => Name = "";
}`, "", "csharp"],
        [`<Entry Text="{Binding Name}" />
<Button Text="Clear" Command="{Binding ClearCommand}" />`, "", "xml"]]]
    ]]
];
