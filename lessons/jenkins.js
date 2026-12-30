LESSONS["jenkins"] = [
    ["Dùng Jenkins", "Using Jenkins", [
      ["Jenkinsfile", "Jenkinsfile",
        "Pipeline nằm trong repo cùng với code. Mỗi stage chạy được trên agent riêng, ví dụ một container.",
        "The pipeline lives in the repo with the code. Each stage can run on its own agent, such as a container.",
        [[`pipeline {
  agent { docker { image 'node:22' } }
  options { timeout(time: 20, unit: 'MINUTES'); disableConcurrentBuilds() }
  stages {
    stage('Test') {
      steps { sh 'npm ci && npm test' }
    }
    stage('Deploy') {
      when { branch 'main' }
      steps { sh './deploy.sh' }
    }
  }
  post {
    always { junit 'reports/*.xml' }
    failure { echo 'Build failed' }
  }
}`, ""]]],
      ["Credential", "Credentials",
        "Lưu khóa trong Credentials và lấy ra bằng `withCredentials`, log sẽ tự che. Dùng nháy đơn để shell thay biến, nháy kép sẽ làm Groovy chèn khóa vào lệnh.",
        "Store keys in Credentials and read them with `withCredentials`, which masks logs. Use single quotes so the shell expands the variable; double quotes make Groovy put the secret in the command.",
        [[`withCredentials([string(credentialsId: 'deploy-token', variable: 'TOKEN')]) {
  sh 'curl --fail -H "Authorization: Bearer $TOKEN" https://deploy.example.com'
}`, ""]]],
      ["Vận hành", "Operations",
        "Controller chỉ điều phối, build chạy trên agent. Cập nhật Jenkins và plugin đều đặn vì lỗ hổng xuất hiện thường xuyên. Sao lưu `JENKINS_HOME`.",
        "Let the controller coordinate and run builds on agents. Update Jenkins and its plugins regularly, since vulnerabilities appear often. Back up `JENKINS_HOME`.",
        [[`docker run -d -p 127.0.0.1:8080:8080 -v jenkins_home:/var/jenkins_home jenkins/jenkins:lts`, "", "sh"]]]
    ]]
];
