LESSONS["angular"] = [
    ["Dùng Angular", "Using Angular", [
      ["Component và signal", "Components and signals",
        "`signal` giữ state, `computed` suy ra giá trị. Template dùng `@if`, `@for` có sẵn. Component standalone là mặc định, không cần NgModule.",
        "`signal` holds state and `computed` derives values. Templates use built-in `@if` and `@for`. Components are standalone by default, with no NgModule.",
        [[`@Component({
  selector: "app-cart",
  template: \`
    @for (item of items(); track item.id) { <li>{{ item.name }}</li> }
    @empty { <p>Cart is empty</p> }
    <b>{{ total() }}</b>\`
})
export class Cart {
  items = signal<Item[]>([]);
  total = computed(() => this.items().reduce((s, i) => s + i.price, 0));
  add(item: Item) { this.items.update((old) => [...old, item]); }
}`, ""]]],
      ["Service và dependency injection", "Services and dependency injection",
        "Service chứa logic dùng chung. `providedIn: \"root\"` tạo một instance cho cả app. `inject()` lấy ra ở nơi cần, khi test thì thay bằng bản giả.",
        "Services hold shared logic. `providedIn: \"root\"` creates one instance per app. `inject()` retrieves it where needed, and tests can swap in a fake.",
        [[`@Injectable({ providedIn: "root" })
export class UserService {
  private http = inject(HttpClient);
  find(id: string) { return this.http.get<User>(\`/api/users/\${id}\`); }
}`, ""]]],
      ["RxJS và signal", "RxJS and signals",
        "HTTP trả về Observable, chỉ chạy khi có người subscribe. `toSignal` tự subscribe và tự hủy theo component. `switchMap` bỏ request cũ khi có giá trị mới.",
        "HTTP returns Observables, which run only when subscribed. `toSignal` subscribes and cleans up with the component. `switchMap` drops the old request when a new value arrives.",
        [[`query = new FormControl("", { nonNullable: true });
results = toSignal(this.query.valueChanges.pipe(
  debounceTime(300),
  distinctUntilChanged(),
  switchMap((q) => this.api.search(q))
), { initialValue: [] });`, ""]]]
    ]]
];
