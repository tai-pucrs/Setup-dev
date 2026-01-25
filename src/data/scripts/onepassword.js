/**
 * Scripts relacionados a 1Password CLI
 */
export function onepasswordScripts(p) {
  return {
    opInstall: `# Instalar 1Password CLI

# Adicionar repositório
curl -sS https://downloads.1password.com/linux/keys/1password.asc | \\
  sudo gpg --dearmor --output /usr/share/keyrings/1password-archive-keyring.gpg

echo "deb [arch=$(dpkg --print-architecture) signed-by=/usr/share/keyrings/1password-archive-keyring.gpg] https://downloads.1password.com/linux/debian/$(dpkg --print-architecture) stable main" | \\
  sudo tee /etc/apt/sources.list.d/1password.list

# Instalar
sudo apt update && sudo apt install 1password-cli

# Verificar
op --version`,

    opSignin: `# Fazer login no 1Password CLI

# Login interativo
op signin

# Verificar conta
op account list

# Verificar vault
op vault list`,

    opSshAgent: `# Configurar 1Password SSH Agent

# 1. Ativar SSH Agent no 1Password Desktop:
#    Settings > Developer > SSH Agent > Enable

# 2. Configurar ~/.ssh/config:
Host *
  IdentityAgent "~/Library/Group Containers/2BUA8C4S2C.com.1password/t/agent.sock"

# 3. Para WSL, adicionar ao ~/.bashrc ou ~/.zshrc:
export SSH_AUTH_SOCK=~/.1password/agent.sock

# 4. Testar
ssh-add -l`,

    opEnvFile: `# Usar 1Password para secrets em .env

# Criar template .env.tpl
cat > .env.tpl << 'EOF'
DATABASE_URL=op://${p.opVault}/PostgreSQL/connection_string
OPENAI_API_KEY=op://${p.opVault}/OpenAI/api_key
AWS_ACCESS_KEY_ID=op://${p.opVault}/AWS/access_key_id
AWS_SECRET_ACCESS_KEY=op://${p.opVault}/AWS/secret_access_key
EOF

# Executar comando com secrets injetados
op run --env-file=.env.tpl -- npm run dev

# Ou exportar para .env real (apenas para debug local!)
op inject -i .env.tpl -o .env`,

    opGitCredential: `# Configurar 1Password como Git credential helper

# Instalar plugin GitHub
op plugin init gh

# Configurar Git
git config --global credential.helper '!op plugin run -- gh auth git-credential'

# Testar
git clone https://github.com/${p.githubUsername}/private-repo.git`
  };
}
