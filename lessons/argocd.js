LESSONS["argocd"] = [
    ["Dùng Argo CD", "Using Argo CD", [
      ["Cài vào cụm", "Installing in a cluster",
        "Mở `https://localhost:8080`, tài khoản `admin`.",
        "Open `https://localhost:8080` and sign in as `admin`.",
        [[`kubectl create namespace argocd
kubectl apply -n argocd --server-side -f https://raw.githubusercontent.com/argoproj/argo-cd/stable/manifests/install.yaml
argocd admin initial-password -n argocd
kubectl port-forward svc/argocd-server -n argocd 8080:443`, "", "sh"]]],
      ["Khai báo một app", "Declaring an app",
        "Nói cho Argo CD biết lấy cấu hình ở đâu, đặt vào đâu.",
        "Tell Argo CD where the settings are and where they go.",
        [[`apiVersion: argoproj.io/v1alpha1
kind: Application
metadata:
  name: shop
  namespace: argocd
spec:
  project: default
  source:
    repoURL: https://github.com/example/shop-config.git
    targetRevision: main
    path: overlays/production
  destination:
    server: https://kubernetes.default.svc
    namespace: shop
  syncPolicy:
    automated:
      selfHeal: true
      prune: true
    syncOptions:
      - CreateNamespace=true`, "", "yaml"]]],
      ["Lùi lại khi hỏng", "Going back after a failure",
        "Revert trong Git là cách đúng. Lùi bằng lệnh riêng thì Git và cụm lệch nhau.",
        "Reverting in Git is the right way. Rolling back elsewhere leaves Git and the cluster out of step.",
        [[`argocd app diff shop
argocd app history shop

git revert HEAD
git push`, "", "sh"]]]
    ]]
];
