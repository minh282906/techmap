LESSONS["sphinx"] = [
    ["Dùng Sphinx", "Using Sphinx", [
      ["Dựng trang", "Setting up",
        "Chọn tách riêng thư mục source và build khi được hỏi.",
        "Choose separate source and build folders when asked.",
        [[`pip install -U sphinx
sphinx-quickstart docs
sphinx-build -M html docs/source docs/build`, "", "sh"]]],
      ["Lấy tài liệu từ code", "Docs from code",
        "Bật autodoc trong `conf.py`, rồi gọi module trong file `.rst`.",
        "Turn on autodoc in `conf.py`, then name the module in an `.rst` file.",
        [[`# docs/source/conf.py
project = 'My Lib'
extensions = ['sphinx.ext.autodoc', 'sphinx.ext.napoleon']`, "", "python"],
        [`API
===

.. automodule:: mylib.cart
   :members:`, "", "rst"]]]
    ]]
];
