LESSONS["ibm-cloud"] = [
    ["Dùng IBM Cloud", "Using IBM Cloud", [
      ["Chạy container bằng Code Engine","Running containers with Code Engine","Code Engine build thẳng từ thư mục code rồi cho một địa chỉ HTTPS. `--min-scale 0` nghĩa là không có khách thì không tốn tiền chạy máy.","Code Engine builds straight from your source folder and gives you an HTTPS address. `--min-scale 0` means no compute cost when nobody visits.",[["ibmcloud login --sso\nibmcloud target -r jp-tok -g Default\nibmcloud plugin install code-engine\n\nibmcloud ce project create --name shop\nibmcloud ce application create --name shop-api --build-source . --port 3000 --min-scale 0","","sh"]]],
      ["Nối vào cluster OpenShift","Connecting to an OpenShift cluster","Lệnh `config` tải thông tin kết nối về máy, sau đó dùng `oc` như với OpenShift ở bất kỳ đâu. `oc` hiểu cả các lệnh của `kubectl`.","The `config` command downloads connection details, after which you use `oc` as with OpenShift anywhere. `oc` also understands `kubectl` commands.",[["ibmcloud plugin install container-service\nibmcloud ks cluster ls\nibmcloud ks cluster config --cluster shop --admin\noc get pods","","sh"]]]
    ]]
];
