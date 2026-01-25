/**
 * Scripts relacionados a Organização e Estrutura
 */
export function organizationScripts(p) {
  return {
    folderStructure: `# Criar estrutura de pastas para projetos

mkdir -p ${p.wslProjectsPath}/{work,personal,learning,sandbox}
mkdir -p ${p.wslProjectsPath}/work/{client1,client2,internal}
mkdir -p ${p.wslProjectsPath}/personal/{apps,libs,experiments}
mkdir -p ${p.wslProjectsPath}/learning/{courses,tutorials,books}

# Estrutura recomendada:
# ~/projects/
# ├── work/           # Projetos de trabalho
# │   ├── client1/
# │   ├── client2/
# │   └── internal/
# ├── personal/       # Projetos pessoais
# │   ├── apps/
# │   ├── libs/
# │   └── experiments/
# ├── learning/       # Estudos
# │   ├── courses/
# │   ├── tutorials/
# │   └── books/
# └── sandbox/        # Testes rápidos

tree ${p.wslProjectsPath} -L 2`,

    dotfilesSetup: `# Criar repositório de dotfiles

mkdir -p ~/dotfiles
cd ~/dotfiles

# Copiar arquivos de configuração
cp ~/.zshrc ./zshrc
cp ~/.gitconfig ./gitconfig
cp ~/.ssh/config ./ssh_config

# Inicializar Git
git init
git add .
git commit -m "Initial dotfiles"

# Criar links simbólicos
ln -sf ~/dotfiles/zshrc ~/.zshrc
ln -sf ~/dotfiles/gitconfig ~/.gitconfig`,

    mcpConfig: `# Configuração MCP para Claude Desktop
# ~/.config/claude/claude_desktop_config.json

{
  "mcpServers": {
    "filesystem": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-filesystem", "${p.wslProjectsPath}"]
    },
    "github": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-github"],
      "env": {
        "GITHUB_PERSONAL_ACCESS_TOKEN": "op://Development/GitHub/token"
      }
    },
    "postgres": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-postgres"],
      "env": {
        "POSTGRES_CONNECTION_STRING": "postgresql://${p.postgresUser}:postgres@localhost:${p.postgresPort}/devdb"
      }
    }
  }
}`,

    verifySetup: `#!/bin/bash
# Script de verificação do ambiente

echo "🔍 Verificando ambiente de desenvolvimento..."
echo ""

# Função de verificação
check() {
  if command -v $1 &> /dev/null; then
    echo "✅ $1: $($1 --version 2>/dev/null | head -1)"
  else
    echo "❌ $1: não encontrado"
  fi
}

echo "📦 Ferramentas Base:"
check git
check node
check npm
check python3
check pip3

echo ""
echo "🐳 Docker:"
check docker
check docker-compose

echo ""
echo "☁️ Cloud CLIs:"
check aws
check gcloud
check az

echo ""
echo "🏗️ IaC:"
check terraform
check kubectl
check helm

echo ""
echo "🤖 AI Tools:"
check ollama

echo ""
echo "✨ Verificação completa!"`,

    backupConfig: `# Backup de todas as configurações

BACKUP_DIR=~/backup-$(date +%Y%m%d)
mkdir -p $BACKUP_DIR

# Dotfiles
cp ~/.zshrc $BACKUP_DIR/
cp ~/.gitconfig $BACKUP_DIR/
cp -r ~/.ssh $BACKUP_DIR/

# VS Code
cp -r ~/.config/Code/User/settings.json $BACKUP_DIR/vscode-settings.json
code --list-extensions > $BACKUP_DIR/vscode-extensions.txt

# Docker
docker images --format "{{.Repository}}:{{.Tag}}" > $BACKUP_DIR/docker-images.txt

# Criar arquivo compactado
tar -czvf ~/backup-$(date +%Y%m%d).tar.gz $BACKUP_DIR

echo "✅ Backup criado em ~/backup-$(date +%Y%m%d).tar.gz"`
  };
}
