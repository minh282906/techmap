LESSONS["anaconda"] = [
    ["Môi trường", "Environments", [
      ["conda, Miniconda, Miniforge", "conda, Miniconda, Miniforge",
        "Anaconda cài sẵn hàng trăm gói, Miniconda chỉ có conda, Miniforge giống Miniconda nhưng lấy gói từ conda-forge. Kho mặc định của Anaconda thu phí với tổ chức trên 200 người, còn conda-forge thì miễn phí.",
        "Anaconda ships hundreds of packages, Miniconda only conda, and Miniforge is like Miniconda but uses conda-forge. Anaconda's default repository charges organisations of more than 200 people; conda-forge is free.",
        [[`conda --version
conda config --add channels conda-forge
conda config --set channel_priority strict`, "", "sh"]]],
      ["Tạo và dùng môi trường", "Creating and using environments",
        "Mỗi dự án một môi trường riêng để phiên bản không đụng nhau. Đừng cài gì vào `base`. Khác với venv, conda cài được cả phiên bản Python và thư viện C như CUDA, GDAL.",
        "Give each project its own environment so versions don't clash. Don't install into `base`. Unlike venv, conda also installs Python versions and C libraries such as CUDA and GDAL.",
        [[`conda create -n vision python=3.12 numpy pandas
conda activate vision
conda install scikit-learn
conda env list
conda env remove -n vision`, "", "sh"]]],
      ["environment.yml", "environment.yml",
        "Ghi lại môi trường để người khác dựng lại. `--from-history` chỉ ghi gói bạn chủ động cài, nên dùng được trên hệ điều hành khác.",
        "Records an environment so others can recreate it. `--from-history` lists only packages you asked for, so it works on other operating systems.",
        [[`conda env export --from-history > environment.yml
conda env create -f environment.yml
conda env update -f environment.yml --prune`, "", "sh"]]],
      ["Dùng chung với pip", "Using pip alongside",
        "Cài bằng conda trước, pip sau cùng, vì conda không biết pip đã thay đổi gì. PyTorch từ bản 2.6 không còn phát hành qua kênh conda chính thức, nên cài bằng pip trong môi trường conda.",
        "Install with conda first and pip last, because conda doesn't know what pip changed. Since version 2.6 PyTorch no longer publishes to its official conda channel, so install it with pip inside the conda environment.",
        [[`conda activate vision
python -m pip install torch torchvision
conda list | grep pypi`, "", "sh"]]],
      ["Dùng Navigator thay cho gõ lệnh","Using Navigator instead of commands","Mở Anaconda Navigator từ menu Start. Trang Home có các app, bấm Launch để mở hoặc Install để cài. Trang Environments để tạo môi trường và cài gói. Nhớ chọn đúng môi trường ở trang Home trước khi mở app. Với Miniconda thì cài thêm bằng lệnh dưới.","Open Anaconda Navigator from the Start menu. The Home page lists apps: press Launch to open or Install to add one. Use the Environments page to create environments and install packages. Pick the right environment on Home before opening an app. With Miniconda, add it with the command below.",[["conda install -n base anaconda-navigator\nanaconda-navigator","","sh"]]],
      ["Có cần conda không", "Do you need conda",
        "Chỉ dùng gói Python thì `uv` hoặc venv nhẹ và nhanh hơn. Chọn conda khi cần thư viện ngoài Python, nhất là trong khoa học và địa lý. Pixi là lựa chọn mới dùng cùng kho conda-forge và có lock file.",
        "For Python packages only, `uv` or venv is lighter and faster. Choose conda when you need non-Python libraries, especially in science and geography. Pixi is a newer option using conda-forge with a lock file.",
        [[`uv venv && uv pip install numpy pandas
pixi init && pixi add python numpy gdal`, "", "sh"]]]
    ]]
];
