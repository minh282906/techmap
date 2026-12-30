LESSONS["nixos"] = [
    ["Dùng NixOS", "Using NixOS", [
      ["Cấu hình cả máy trong một file", "The whole machine in one file",
        "Gói, dịch vụ, user khai trong `configuration.nix`. Mỗi lần áp dụng tạo một generation, lỗi thì chọn bản cũ ở menu khởi động.",
        "Packages, services and users are declared in `configuration.nix`. Each apply creates a generation, and you can pick an older one from the boot menu.",
        [[`{ pkgs, ... }: {
  environment.systemPackages = with pkgs; [ git neovim ];
  services.openssh.enable = true;
  services.postgresql.enable = true;
  networking.firewall.allowedTCPPorts = [ 80 443 ];
  users.users.an = { isNormalUser = true; extraGroups = [ "wheel" ]; };
}`, ""],
        [`sudo nixos-rebuild test
sudo nixos-rebuild switch
sudo nixos-rebuild switch --rollback`, "", "sh"]]],
      ["Môi trường theo dự án", "Per-project environments",
        "Flake khóa phiên bản mọi công cụ trong `flake.lock`. Dùng được cả trên macOS và distro khác khi chỉ cài Nix.",
        "A flake pins every tool in `flake.lock`. It also works on macOS and other distros with just Nix installed.",
        [[`{
  inputs.nixpkgs.url = "github:NixOS/nixpkgs/nixos-unstable";
  outputs = { nixpkgs, ... }:
    let pkgs = nixpkgs.legacyPackages.x86_64-linux; in {
      devShells.x86_64-linux.default = pkgs.mkShell { packages = [ pkgs.nodejs pkgs.postgresql ]; };
    };
}`, ""],
        [`nix develop
nix flake update
nix shell nixpkgs#jq
sudo nix-collect-garbage --delete-older-than 14d`, "", "sh"]]]
    ]]
];
