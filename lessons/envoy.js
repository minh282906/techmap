LESSONS["envoy"] = [
    ["Dùng Envoy", "Using Envoy", [
      ["Listener, route, cluster", "Listeners, routes, clusters",
        "Listener nhận kết nối, filter xử lý, route chọn cluster, cluster là nhóm server phía sau. Cấu hình dài nên thường được control plane sinh ra.",
        "Listeners accept connections, filters process them, routes pick a cluster and a cluster is a group of backends. Configuration is verbose, so a control plane usually generates it.",
        [[`static_resources:
  listeners:
    - address: { socket_address: { address: 0.0.0.0, port_value: 8080 } }
      filter_chains:
        - filters:
            - name: envoy.filters.network.http_connection_manager
              typed_config:
                "@type": type.googleapis.com/envoy.extensions.filters.network.http_connection_manager.v3.HttpConnectionManager
                stat_prefix: web
                route_config:
                  virtual_hosts:
                    - name: all
                      domains: ["*"]
                      routes:
                        - match: { prefix: "/" }
                          route: { cluster: api, timeout: 5s }
                http_filters:
                  - name: envoy.filters.http.router
                    typed_config: { "@type": type.googleapis.com/envoy.extensions.filters.http.router.v3.Router }
  clusters:
    - name: api
      type: STRICT_DNS
      load_assignment:
        cluster_name: api
        endpoints:
          - lb_endpoints:
              - endpoint: { address: { socket_address: { address: api, port_value: 3000 } } }`, ""]]],
      ["Thử lại và ngắt mạch", "Retries and circuit breaking",
        "Chỉ thử lại request idempotent và giới hạn số lần, nếu không lỗi nhỏ thành quá tải. Outlier detection tạm loại server trả lỗi liên tục.",
        "Retry only idempotent requests and cap the attempts, or a small failure turns into an overload. Outlier detection temporarily removes servers that keep failing.",
        [[`route:
  cluster: api
  retry_policy: { retry_on: "5xx,reset", num_retries: 2, per_try_timeout: 1s }

# on the cluster
circuit_breakers: { thresholds: [{ max_connections: 1000, max_pending_requests: 200 }] }
outlier_detection: { consecutive_5xx: 5, base_ejection_time: 30s }`, ""]]],
      ["Admin và dùng trong mesh", "Admin and service meshes",
        "Cổng admin cho xem cluster và số liệu, chỉ mở ở localhost. Nếu dùng Istio hay Envoy Gateway thì bạn viết tài nguyên Kubernetes, không viết file này.",
        "The admin port shows clusters and stats: bind it to localhost only. With Istio or Envoy Gateway you write Kubernetes resources, not this file.",
        [[`envoy --mode validate -c envoy.yaml
curl -s localhost:9901/clusters | grep health_flags
curl -s "localhost:9901/stats?filter=upstream_rq_5xx"`, "", "sh"]]]
    ]]
];
