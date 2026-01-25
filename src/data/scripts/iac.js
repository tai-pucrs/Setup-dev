/**
 * Scripts relacionados a IaC & DevOps
 */
export function iacScripts(p) {
  return {
    terraformInstall: `# Instalar tfenv (gerenciador de versões Terraform)
git clone https://github.com/tfutils/tfenv.git ~/.tfenv
echo 'export PATH="$HOME/.tfenv/bin:$PATH"' >> ~/.zshrc
source ~/.zshrc

# Instalar Terraform
tfenv install latest
tfenv use latest

# Verificar
terraform version`,

    kubectlInstall: `# Instalar kubectl
curl -LO "https://dl.k8s.io/release/$(curl -L -s https://dl.k8s.io/release/stable.txt)/bin/linux/amd64/kubectl"
sudo install -o root -g root -m 0755 kubectl /usr/local/bin/kubectl

# Verificar
kubectl version --client

# Autocompletion
echo 'source <(kubectl completion zsh)' >> ~/.zshrc
echo 'alias k=kubectl' >> ~/.zshrc
echo 'complete -F __start_kubectl k' >> ~/.zshrc`,

    helmInstall: `# Instalar Helm
curl https://raw.githubusercontent.com/helm/helm/main/scripts/get-helm-3 | bash

# Verificar
helm version

# Adicionar repositórios populares
helm repo add bitnami https://charts.bitnami.com/bitnami
helm repo add jetstack https://charts.jetstack.io
helm repo update`,

    k9sInstall: `# Instalar k9s (TUI para Kubernetes)
curl -sS https://webinstall.dev/k9s | bash

# Ou via Go
go install github.com/derailed/k9s@latest

# Verificar
k9s version`
  };
}
