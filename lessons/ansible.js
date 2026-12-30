LESSONS["ansible"] = [
    ["Dùng Ansible", "Using Ansible", [
      ["Inventory và playbook", "Inventory and playbooks",
        "Ansible nối vào server qua SSH, không cần cài agent. Task mô tả trạng thái, chạy lại nhiều lần vẫn ra cùng kết quả.",
        "Ansible connects over SSH with no agent. Tasks describe a state, so running them again gives the same result.",
        [[`# inventory.ini
[web]
203.0.113.10
203.0.113.11
[web:vars]
ansible_user=deploy`, ""],
        [`- hosts: web
  become: true
  tasks:
    - name: Install nginx
      ansible.builtin.apt: { name: nginx, state: present, update_cache: true }
    - name: Copy the site config
      ansible.builtin.template: { src: site.conf.j2, dest: /etc/nginx/conf.d/site.conf }
      notify: Reload nginx
  handlers:
    - name: Reload nginx
      ansible.builtin.service: { name: nginx, state: reloaded }`, ""]]],
      ["Chạy an toàn", "Running safely",
        "`--check --diff` cho xem trước thay đổi. `--limit` chạy thử một máy trước. Handler chỉ chạy khi task có thay đổi.",
        "`--check --diff` previews changes. `--limit` tries one machine first. Handlers run only when a task changed something.",
        [[`ansible -i inventory.ini web -m ping
ansible-playbook -i inventory.ini site.yml --check --diff
ansible-playbook -i inventory.ini site.yml --limit 203.0.113.10`, "", "sh"]]],
      ["Role và Vault", "Roles and Vault",
        "Role gom task, template, biến để dùng lại. Vault mã hóa file biến bí mật để commit được.",
        "A role bundles tasks, templates and variables for reuse. Vault encrypts secret variable files so they can be committed.",
        [[`ansible-galaxy role init roles/app
ansible-vault create group_vars/web/vault.yml
ansible-playbook site.yml --ask-vault-pass`, "", "sh"]]]
    ]]
];
