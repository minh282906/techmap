LESSONS["unreal"] = [
    ["Dùng Unreal Engine", "Using Unreal Engine", [
      ["Actor và macro", "Actors and macros",
        "Lớp C++ kế thừa `AActor`. `UPROPERTY` cho engine biết biến để hiện trong editor và để garbage collector theo dõi. Con trỏ tới UObject thiếu `UPROPERTY` có thể trỏ vào vùng đã bị thu hồi.",
        "C++ classes derive from `AActor`. `UPROPERTY` exposes a variable to the editor and the garbage collector. A UObject pointer without it may dangle after collection.",
        [[`UCLASS()
class APickup : public AActor
{
    GENERATED_BODY()
public:
    APickup();
    UPROPERTY(EditAnywhere, BlueprintReadOnly) int32 Value = 10;
    UPROPERTY(VisibleAnywhere) TObjectPtr<UStaticMeshComponent> Mesh;
    UFUNCTION(BlueprintCallable) void Collect(AActor* By);
    virtual void Tick(float DeltaTime) override;
};`, ""]]],
      ["Blueprint và C++", "Blueprint and C++",
        "Viết hệ thống lõi bằng C++ rồi mở ra cho Blueprint nối luồng, chỉnh số. `BlueprintImplementableEvent` khai báo ở C++ nhưng phần thân làm trong Blueprint.",
        "Write core systems in C++ and expose them for Blueprint to wire and tune. `BlueprintImplementableEvent` is declared in C++ with its body made in Blueprint.",
        [[`UFUNCTION(BlueprintImplementableEvent) void OnCollected();

void APickup::Collect(AActor* By)
{
    OnCollected();      // effects and sound live in Blueprint
    Destroy();
}`, ""]]],
      ["Đo hiệu năng", "Profiling",
        "Gõ lệnh trong console để biết nghẽn ở game thread, render thread hay GPU trước khi sửa. Tắt `Tick` ở actor không cần cập nhật mỗi khung hình.",
        "Use console commands to see whether the game thread, render thread or GPU is the bottleneck. Turn off `Tick` on actors that needn't update every frame.",
        [[`stat unit
stat game
stat gpu
// in the constructor
PrimaryActorTick.bCanEverTick = false;`, ""]]]
    ]]
];
