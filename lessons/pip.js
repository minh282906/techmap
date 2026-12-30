LESSONS["pip"] = [
    ["Dùng pip", "Using pip", [
      ["Môi trường ảo", "Virtual environments",
        "Mỗi dự án một môi trường riêng. Gọi `python -m pip` để chắc chắn cài vào đúng Python đang dùng.",
        "Give each project its own environment. Call `python -m pip` to be sure you install into the right Python.",
        [[`python -m venv .venv
source .venv/bin/activate        # Windows: .venv\\Scripts\\Activate.ps1
python -m pip install requests
python -m pip list --outdated`, "", "sh"]]],
      ["Khóa phiên bản", "Pinning versions",
        "`pip freeze` ghi lại tất cả gói đang cài. pip-tools tách gói bạn chọn trong `.in` khỏi file khóa đầy đủ.",
        "`pip freeze` records everything installed. pip-tools separates the packages you chose in an `.in` file from the full lock file.",
        [[`python -m pip freeze > requirements.txt
python -m pip install -r requirements.txt
pip-compile requirements.in --generate-hashes`, "", "sh"]]],
      ["Cài dự án của mình", "Installing your own project",
        "Cài dạng `-e` để sửa code là có hiệu lực ngay. Nhóm phụ thuộc phụ khai trong `pyproject.toml`.",
        "Install with `-e` so code changes take effect at once. Declare optional groups in `pyproject.toml`.",
        [[`[project]
name = "shop"
version = "0.1.0"
dependencies = ["httpx>=0.27"]

[project.optional-dependencies]
dev = ["pytest", "ruff"]`, ""],
        [`python -m pip install -e ".[dev]"`, "", "sh"]]]
    ]]
];
