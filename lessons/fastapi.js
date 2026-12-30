LESSONS["fastapi"] = [
    ["Dùng FastAPI", "Using FastAPI", [
      ["Kiểu là hợp đồng", "Types are the contract",
        "Type hint vừa kiểm tra dữ liệu vào, vừa sinh tài liệu ở `/docs`. `response_model` lọc đầu ra nên không lộ trường nhạy cảm.",
        "Type hints validate input and generate the docs at `/docs`. `response_model` filters output so sensitive fields don't leak.",
        [[`from fastapi import FastAPI, HTTPException
from pydantic import BaseModel, EmailStr, Field

app = FastAPI()

class UserIn(BaseModel):
    email: EmailStr
    password: str = Field(min_length=12)

class UserOut(BaseModel):
    id: int
    email: EmailStr

@app.post("/users", response_model=UserOut, status_code=201)
async def create(user: UserIn):
    if await repo.exists(user.email):
        raise HTTPException(409, "Email already used")
    return await repo.create(user)`, ""]]],
      ["Dependency", "Dependencies",
        "`Depends` cấp session database, người dùng hiện tại. Phần sau `yield` chạy khi request xong, và test thay được bằng `dependency_overrides`.",
        "`Depends` supplies a database session or the current user. Code after `yield` runs when the request ends, and tests can swap it through `dependency_overrides`.",
        [[`async def get_session():
    async with SessionLocal() as session:
        yield session

Session = Annotated[AsyncSession, Depends(get_session)]

@app.get("/users/{user_id}", response_model=UserOut)
async def read(user_id: int, session: Session):
    user = await session.get(User, user_id)
    if user is None:
        raise HTTPException(404)
    return user`, ""]]],
      ["async hay def", "async or def",
        "Trong `async def` chỉ gọi thư viện async, gọi `requests` hay `time.sleep` sẽ chặn mọi request. Hàm chỉ có code đồng bộ thì khai `def`, FastAPI tự chạy trong thread pool.",
        "Inside `async def` call only async libraries: `requests` or `time.sleep` would block every request. Declare purely synchronous handlers with `def` and FastAPI runs them in a thread pool.",
        [[`fastapi dev main.py
fastapi run main.py --workers 4`, "", "sh"]]]
    ]],
    ["Đọc code AI viết", "Reading AI-written code", [
      ["Thư viện đồng bộ trong async def", "Blocking calls in async def",
        "Một request dùng `requests.get` trong `async def` làm mọi người dùng khác phải chờ. Kiểm tra từng dòng trong hàm async: gọi mạng, database, file mà không có `await` là dấu hiệu sai.",
        "One request calling `requests.get` inside `async def` makes every other user wait. Go through async functions line by line: network, database or file work with no `await` is the warning sign.",
        [[`@app.get("/rate")
async def rate():
    return requests.get(URL).json()          # blocks the whole server

@app.get("/rate")
async def rate():
    async with httpx.AsyncClient(timeout=5) as client:
        return (await client.get(URL)).json()`, ""]]],
      ["CORS và lỗi trả về", "CORS and error details",
        "AI hay mở CORS cho tất cả để hết lỗi. Chỉ ghi đúng địa chỉ web của bạn. Cũng đừng trả `str(e)` cho người dùng, vì nó lộ câu SQL và đường dẫn trên server.",
        "AI tends to open CORS to everyone to make an error go away. List only your own site. Don't return `str(e)` to users either: it leaks SQL and server paths.",
        [[`app.add_middleware(
    CORSMiddleware,
    allow_origins=["https://shop.example.com"],   # not ["*"]
    allow_methods=["GET", "POST"],
)

except Exception as e:
    logger.exception("order failed")
    raise HTTPException(500, "Could not create the order")   # not str(e)`, ""]]]
    ]]
];
