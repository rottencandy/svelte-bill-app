{
  description = "nwjs development environment";

  inputs.nixpkgs.url = "github:NixOS/nixpkgs/nixos-unstable";

  outputs = { nixpkgs, ... }:
    let
      systems = [ "x86_64-linux" "aarch64-linux" ];
      # edl is marked unfree in nixpkgs, so allow just that package
      pkgsFor = system: import nixpkgs {
        inherit system;
        config.allowUnfreePredicate = pkg: nixpkgs.lib.getName pkg == "edl";
      };
      forAllSystems = f: nixpkgs.lib.genAttrs systems (s: f (pkgsFor s));
    in {
      devShells = forAllSystems (pkgs: {
        default = pkgs.mkShell {
          packages = with pkgs; [
            nodejs
            python3
            nwjs-sdk
          ];
        };
      });
    };
}
