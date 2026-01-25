/**
 * Scripts relacionados a Git e SSH
 */
export function gitScripts(p) {
  return {
    gitConfig: `# Configurar Git global
git config --global user.name "${p.name}"
git config --global user.email "${p.email}"

# Configurações úteis
git config --global init.defaultBranch main
git config --global pull.rebase true
git config --global fetch.prune true
git config --global core.autocrlf input
git config --global core.editor "code --wait"

# Aliases Git
git config --global alias.st status
git config --global alias.co checkout
git config --global alias.br branch
git config --global alias.ci commit
git config --global alias.lg "log --oneline --graph --decorate"

# Verificar configuração
git config --global --list`,

    sshKeyGen: `# Gerar chave SSH para GitHub
ssh-keygen -t ed25519 -C "${p.email}" -f ~/.ssh/github_${p.githubUsername}

# Iniciar ssh-agent
eval "$(ssh-agent -s)"

# Adicionar chave ao agent
ssh-add ~/.ssh/github_${p.githubUsername}

# Mostrar chave pública (copiar para GitHub)
cat ~/.ssh/github_${p.githubUsername}.pub`,

    sshConfig: `# Configurar ~/.ssh/config para múltiplas contas

Host github.com
  HostName github.com
  User git
  IdentityFile ~/.ssh/github_${p.githubUsername}
  IdentitiesOnly yes

Host github-work
  HostName github.com
  User git
  IdentityFile ~/.ssh/github_work
  IdentitiesOnly yes

# Testar conexão
ssh -T git@github.com`,

    gitCredentials: `# Configurar credential helper

# Para HTTPS (usa cache por 1 hora)
git config --global credential.helper 'cache --timeout=3600'

# Para usar 1Password CLI como credential helper
git config --global credential.helper '!op plugin run -- gh auth git-credential'

# Verificar
git config --global credential.helper`
  };
}
