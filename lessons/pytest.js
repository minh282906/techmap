LESSONS["pytest"] = [
    ["Dùng pytest", "Using pytest", [
      ["Test đầu tiên", "A first test",
        "File tên `test_*.py`, hàm tên `test_*`. `parametrize` biến một hàm thành nhiều test, mỗi bộ dữ liệu báo kết quả riêng.",
        "Files are named `test_*.py` and functions `test_*`. `parametrize` turns one function into several tests, each reported separately.",
        [[`import pytest

def total(prices, discount=0):
    if not 0 <= discount <= 1:
        raise ValueError("discount must be between 0 and 1")
    return sum(prices) * (1 - discount)

@pytest.mark.parametrize("prices, discount, expected", [
    ([], 0, 0),
    ([10, 20], 0, 30),
    ([100], 0.25, 75),
])
def test_total(prices, discount, expected):
    assert total(prices, discount) == pytest.approx(expected)

def test_rejects_bad_discount():
    with pytest.raises(ValueError, match="between 0 and 1"):
        total([10], 2)`, ""]]],
      ["Fixture", "Fixtures",
        "Test nhận fixture qua tên tham số. `tmp_path` có sẵn, cho một thư mục tạm riêng cho mỗi test.",
        "A test receives fixtures by parameter name. `tmp_path` is built in and gives each test its own temporary folder.",
        [[`import json
import pytest

@pytest.fixture
def cart_file(tmp_path):
    path = tmp_path / "cart.json"
    path.write_text(json.dumps({"items": ["mouse"]}))
    yield path
    # code here runs after the test, even if it failed

def test_reads_cart(cart_file):
    assert json.loads(cart_file.read_text())["items"] == ["mouse"]`, ""]]],
      ["Chạy chọn lọc", "Running a selection",
        "Khi sửa lỗi, `--lf` chỉ chạy lại những test vừa hỏng nên đỡ phải chờ.",
        "While fixing things, `--lf` reruns only the tests that just failed, which saves waiting.",
        [[`pytest                   # everything
pytest -k discount       # names containing "discount"
pytest --lf              # only the last failures
pytest -x                # stop at the first failure`, "", "sh"]]]
    ]]
];
