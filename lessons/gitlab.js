LESSONS["gitlab"] = [
    ["Dùng GitLab", "Using GitLab", [
      ["Pipeline", "Pipelines",
        "Mọi thứ khai trong `.gitlab-ci.yml`. Job cùng stage chạy song song, `needs` cho job chạy sớm mà không chờ cả stage.",
        "Everything goes in `.gitlab-ci.yml`. Jobs in a stage run in parallel, and `needs` lets a job start without waiting for the whole stage.",
        [[`stages: [test, build, deploy]

test:
  stage: test
  image: node:22
  cache:
    key: { files: [package-lock.json] }
    paths: [.npm/]
  script:
    - npm ci --cache .npm
    - npm test

deploy:
  stage: deploy
  script: ./deploy.sh
  environment: { name: production, url: https://shop.example.com }
  rules:
    - if: $CI_COMMIT_BRANCH == $CI_DEFAULT_BRANCH
      when: manual`, ""]]],
      ["Merge request", "Merge requests",
        "Tạo merge request ngay khi push. Thêm `workflow` để không bị chạy hai pipeline cho cùng một commit.",
        "Create a merge request right from the push. Add `workflow` so one commit doesn't run two pipelines.",
        [[`git push -o merge_request.create -o merge_request.target=main
glab mr checkout 42
glab ci lint`, "", "sh"],
        [`workflow:
  rules:
    - if: $CI_PIPELINE_SOURCE == "merge_request_event"
    - if: $CI_COMMIT_BRANCH && $CI_OPEN_MERGE_REQUESTS
      when: never
    - if: $CI_COMMIT_BRANCH`, ""]]],
      ["Registry và tự host", "Registry and self-hosting",
        "Mỗi dự án có sẵn container registry. Bản tự host cần nhiều RAM và phải sao lưu cả file cấu hình bí mật, thiếu file đó thì không giải mã được biến CI.",
        "Each project includes a container registry. Self-hosting needs plenty of RAM and a backup of the secrets file too: without it CI variables can't be decrypted.",
        [[`build:
  image: docker:28
  services: [docker:28-dind]
  script:
    - echo "$CI_REGISTRY_PASSWORD" | docker login -u "$CI_REGISTRY_USER" --password-stdin "$CI_REGISTRY"
    - docker build -t "$CI_REGISTRY_IMAGE:$CI_COMMIT_SHORT_SHA" .
    - docker push "$CI_REGISTRY_IMAGE:$CI_COMMIT_SHORT_SHA"`, ""]]]
    ]]
];
