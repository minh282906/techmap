LESSONS["kubernetes"] = [
    ["Dùng Kubernetes", "Using Kubernetes", [
      ["Deployment", "Deployments",
        "Bạn khai trạng thái mong muốn, Kubernetes đưa cluster về đúng trạng thái đó. `requests` dùng để xếp chỗ, vượt `limits` bộ nhớ thì container bị tắt. Readiness quyết định khi nào pod nhận traffic.",
        "You declare the desired state and Kubernetes moves the cluster there. `requests` drive scheduling, and exceeding a memory `limit` kills the container. Readiness decides when a pod gets traffic.",
        [[`apiVersion: apps/v1
kind: Deployment
metadata: { name: api }
spec:
  replicas: 3
  selector: { matchLabels: { app: api } }
  template:
    metadata: { labels: { app: api } }
    spec:
      containers:
        - name: api
          image: ghcr.io/an/shop:1.2.0
          ports: [{ containerPort: 3000 }]
          envFrom: [{ secretRef: { name: api-env } }]
          resources:
            requests: { cpu: 100m, memory: 128Mi }
            limits: { memory: 256Mi }
          readinessProbe: { httpGet: { path: /health, port: 3000 } }`, ""]]],
      ["Service và truy cập từ ngoài", "Services and outside access",
        "Pod đổi IP liên tục, Service cho địa chỉ cố định theo label. Ingress hoặc Gateway API đưa HTTP từ ngoài vào, và cần cài controller mới chạy.",
        "Pod IPs keep changing, so a Service gives a stable address by label. Ingress or the Gateway API brings HTTP in from outside, and needs a controller installed.",
        [[`apiVersion: v1
kind: Service
metadata: { name: api }
spec:
  selector: { app: api }
  ports: [{ port: 80, targetPort: 3000 }]
---
apiVersion: gateway.networking.k8s.io/v1
kind: HTTPRoute
metadata: { name: api }
spec:
  parentRefs: [{ name: public }]
  hostnames: [shop.example.com]
  rules: [{ backendRefs: [{ name: api, port: 80 }] }]`, ""]]],
      ["Triển khai và quay lại", "Rolling out and back",
        "Luôn xem trước bằng `diff`. Rollout thay pod dần dần, lỗi thì quay về bản trước.",
        "Preview with `diff` first. A rollout replaces pods gradually, and you can undo it if something breaks.",
        [[`kubectl diff -f k8s/
kubectl apply -f k8s/
kubectl rollout status deployment/api
kubectl rollout undo deployment/api
kubectl scale deployment/api --replicas=5`, "", "sh"]]],
      ["Tìm lỗi", "Debugging",
        "Bắt đầu với `describe`, phần Events thường nói rõ lý do. `CrashLoopBackOff` thì xem log của lần chạy trước. Secret chỉ mã hóa base64, không phải mã hóa bảo mật.",
        "Start with `describe`: its Events usually give the reason. For `CrashLoopBackOff` read the previous run's logs. Secrets are only base64-encoded, which isn't encryption.",
        [[`kubectl get pods -l app=api
kubectl describe pod api-7d9f-x2x
kubectl logs api-7d9f-x2x --previous
kubectl exec -it deploy/api -- sh
kubectl port-forward svc/api 8080:80
kubectl get events --sort-by=.lastTimestamp`, "", "sh"]]]
    ]]
];
