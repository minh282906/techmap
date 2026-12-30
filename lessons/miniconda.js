LESSONS["miniconda"] = [
    ["Dùng Miniconda", "Using Miniconda", [
      ["Cài và giữ base sạch","Installing and keeping base clean","Trên Windows tải file cài từ trang chủ, còn Linux chạy script. Tắt tự bật `base` để terminal mở ra như bình thường.","On Windows, download the installer from the website; on Linux, run the script. Turn off automatic `base` activation so your terminal opens as usual.",[["curl -O https://repo.anaconda.com/miniconda/Miniconda3-latest-Linux-x86_64.sh\nbash Miniconda3-latest-Linux-x86_64.sh\nconda config --set auto_activate_base false","","sh"]]],
      ["Môi trường cho từng dự án","One environment per project","Chọn luôn phiên bản Python lúc tạo. Đây là điều venv không làm được.","Choose the Python version as you create it, which venv can't do.",[["conda create -n shop python=3.12\nconda activate shop\nconda install pandas\nconda deactivate","","sh"]]],
      ["Dọn đĩa","Freeing disk space","conda giữ lại mọi gói đã tải. Lâu lâu dọn cache và xóa môi trường không dùng nữa.","conda keeps every package it downloads. Now and then, clear the cache and remove environments you no longer use.",[["conda env list\nconda env remove -n shop\nconda clean --all","","sh"]]]
    ]]
];
