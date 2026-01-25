/**
 * Scripts relacionados a WSL2 e Terminal
 */
export function wslScripts(p) {
  return {
    wslInstall: `# Instalar WSL2 com Ubuntu
wsl --install -d Ubuntu

# Verificar versão
wsl --version

# Listar distribuições disponíveis
wsl --list --online`,

    wslConfig: `# Criar arquivo de configuração WSL
# Executar no PowerShell como Admin

$wslConfig = @"
[wsl2]
memory=8GB
processors=4
swap=2GB
localhostForwarding=true

[experimental]
autoMemoryReclaim=gradual
sparseVhd=true
"@

$wslConfig | Out-File -FilePath "$env:USERPROFILE\\.wslconfig" -Encoding UTF8
Write-Host "✅ .wslconfig criado em $env:USERPROFILE\\.wslconfig"`,

    terminalSettings: `# Windows Terminal - Configurações recomendadas
# Abrir Settings (Ctrl+,) e adicionar ao JSON:

{
  "defaultProfile": "{guid-do-ubuntu}",
  "profiles": {
    "defaults": {
      "font": {
        "face": "JetBrainsMono Nerd Font",
        "size": 12
      },
      "colorScheme": "One Half Dark",
      "cursorShape": "filledBox",
      "padding": "8"
    }
  }
}`,

    zshSetup: `# Instalar Zsh e Oh My Zsh
sudo apt update && sudo apt install -y zsh

# Instalar Oh My Zsh
sh -c "$(curl -fsSL https://raw.githubusercontent.com/ohmyzsh/ohmyzsh/master/tools/install.sh)"

# Plugins recomendados
git clone https://github.com/zsh-users/zsh-autosuggestions \${ZSH_CUSTOM:-~/.oh-my-zsh/custom}/plugins/zsh-autosuggestions

git clone https://github.com/zsh-users/zsh-syntax-highlighting.git \${ZSH_CUSTOM:-~/.oh-my-zsh/custom}/plugins/zsh-syntax-highlighting

# Editar ~/.zshrc
plugins=(git docker kubectl zsh-autosuggestions zsh-syntax-highlighting)`,

    shellAliases: `# Aliases úteis para ~/.zshrc ou ~/.bashrc

# Navegação
alias ..='cd ..'
alias ...='cd ../..'
alias ll='ls -la'
alias la='ls -A'

# Git
alias g='git'
alias gs='git status'
alias ga='git add'
alias gc='git commit'
alias gp='git push'
alias gl='git pull'
alias gco='git checkout'
alias gb='git branch'
alias glog='git log --oneline --graph --decorate'

# Docker
alias d='docker'
alias dc='docker compose'
alias dps='docker ps'
alias dex='docker exec -it'

# Kubernetes
alias k='kubectl'
alias kgp='kubectl get pods'
alias kgs='kubectl get services'
alias kgd='kubectl get deployments'

# Paths
alias projects='cd ${p.wslProjectsPath}'
alias dev='cd ${p.wslProjectsPath}'

# Utils
alias reload='source ~/.zshrc'
alias myip='curl -s ifconfig.me'
alias ports='netstat -tulanp'`
  };
}
