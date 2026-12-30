LESSONS["spyder"] = [
    ["Dùng Spyder", "Using Spyder", [
      ["Chạy từng đoạn code","Running code in cells","Dòng `# %%` chia file thành từng đoạn. Ctrl+Enter chạy đoạn đang đứng, F5 chạy cả file. File vẫn là .py bình thường, chạy được ở mọi nơi.","A `# %%` line splits the file into cells. Ctrl+Enter runs the current cell and F5 the whole file. It stays an ordinary .py file that runs anywhere.",[["# %% Load data\nprices = [120, 80, 200]\n\n# %% Calculate\naverage = sum(prices) / len(prices)\nprint(round(average, 2))","133.33"]]],
      ["Cài và dùng với môi trường của dự án","Installing and using a project environment","Tải bản cài từ trang chủ, hoặc cài bằng conda vào một môi trường riêng. Muốn chạy bằng môi trường khác thì cài `spyder-kernels` vào đó, rồi chọn Python của nó trong Preferences, mục Python interpreter.","Use the installer from the website, or install with conda into its own environment. To run code in another environment, install `spyder-kernels` there and choose its Python in Preferences, under Python interpreter.",[["conda create -c conda-forge -n spyder-env spyder numpy pandas matplotlib\nconda activate spyder-env\nspyder","","sh"]]]
    ]]
];
