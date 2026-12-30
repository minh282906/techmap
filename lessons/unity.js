LESSONS["unity"] = [
    ["Dùng Unity", "Using Unity", [
      ["MonoBehaviour", "MonoBehaviour",
        "Script gắn vào GameObject. `Update` chạy mỗi khung hình, `FixedUpdate` chạy theo nhịp vật lý. Nhân với `Time.deltaTime` để tốc độ không phụ thuộc FPS.",
        "Scripts attach to GameObjects. `Update` runs each frame and `FixedUpdate` on the physics step. Multiply by `Time.deltaTime` so speed doesn't depend on FPS.",
        [[`using UnityEngine;
using UnityEngine.InputSystem;

[RequireComponent(typeof(Rigidbody))]
public class Player : MonoBehaviour
{
    [SerializeField] float speed = 5f;
    [SerializeField] InputActionReference move;
    Rigidbody body;

    void Awake() => body = GetComponent<Rigidbody>();
    void OnEnable() => move.action.Enable();
    void FixedUpdate()
    {
        Vector2 input = move.action.ReadValue<Vector2>();
        body.MovePosition(body.position + new Vector3(input.x, 0, input.y) * speed * Time.fixedDeltaTime);
    }
}`, ""]]],
      ["Prefab và ScriptableObject", "Prefabs and ScriptableObjects",
        "Prefab là bản mẫu để tạo nhiều bản sao. ScriptableObject giữ dữ liệu cấu hình như chỉ số vũ khí, tách khỏi scene để designer sửa mà không đụng code.",
        "Prefabs are templates for making copies. ScriptableObjects hold configuration such as weapon stats outside the scene, so designers can edit without touching code.",
        [[`[CreateAssetMenu(menuName = "Game/Weapon")]
public class Weapon : ScriptableObject { public int damage; public GameObject bullet; }

public class Gun : MonoBehaviour
{
    [SerializeField] Weapon weapon;
    void Fire() => Instantiate(weapon.bullet, transform.position, transform.rotation);
}`, ""]]],
      ["Hiệu năng", "Performance",
        "Tạo và hủy object liên tục gây khựng vì garbage collector, nên dùng pool. Không gọi `Find` hay `GetComponent` trong `Update`. Luôn đo bằng Profiler trên máy đích.",
        "Constantly creating and destroying objects stutters because of garbage collection, so pool them. Avoid `Find` and `GetComponent` in `Update`. Always profile on the target device.",
        [[`ObjectPool<GameObject> pool;
void Awake() => pool = new ObjectPool<GameObject>(
    createFunc: () => Instantiate(bullet),
    actionOnGet: b => b.SetActive(true),
    actionOnRelease: b => b.SetActive(false));`, ""]]]
    ]]
];
