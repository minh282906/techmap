LESSONS["helm"] = [
    ["Dùng Helm", "Using Helm", [
      ["Cài một chart", "Installing a chart",
        "`upgrade --install` chạy được cả lần đầu lẫn các lần sau, nên hợp với script và CI.",
        "`upgrade --install` works the first time and every time after, so it suits scripts and CI.",
        [[`helm repo add prometheus-community https://prometheus-community.github.io/helm-charts
helm repo update
helm upgrade --install monitoring prometheus-community/kube-prometheus-stack \\
  --namespace monitoring --create-namespace -f values.yaml

helm history monitoring -n monitoring
helm rollback monitoring 1 -n monitoring`, "", "sh"]]],
      ["Viết chart", "Writing a chart",
        "`helm create shop` tạo sẵn khung. Chỗ trong ngoặc nhọn lấy giá trị từ `values.yaml`, `quote` giúp chuỗi không bị YAML hiểu nhầm.",
        "`helm create shop` makes a starting layout. Values in braces come from `values.yaml`, and `quote` stops YAML misreading strings.",
        [[`# templates/deployment.yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: {{ .Release.Name }}-web
spec:
  replicas: {{ .Values.replicas }}
  selector:
    matchLabels: { app: {{ .Release.Name }} }
  template:
    metadata:
      labels: { app: {{ .Release.Name }} }
    spec:
      containers:
        - name: web
          image: "{{ .Values.image }}:{{ .Values.tag }}"
          env:
            - name: LOG_LEVEL
              value: {{ .Values.logLevel | quote }}`, ""]]]
    ]]
];
