/**
 * Mapeamento de todos os itens do setup
 * Cada item pertence a uma fase específica
 * 
 * Estrutura: { [itemId]: { phase: number, title: string, description: string } }
 */
export const allItems = {
  // ========================================
  // FASE 1: Windows Base
  // ========================================
  'win-defender': {
    phase: 1,
    title: 'Windows Defender - Exclusões',
    description: 'Configurar exclusões para pastas de desenvolvimento'
  },
  'win-dev-mode': {
    phase: 1,
    title: 'Modo Desenvolvedor',
    description: 'Ativar Developer Mode no Windows'
  },
  'win-features': {
    phase: 1,
    title: 'Recursos do Windows',
    description: 'Ativar WSL, Hyper-V, Virtual Machine Platform'
  },
  'winget-setup': {
    phase: 1,
    title: 'WinGet Setup',
    description: 'Verificar e configurar Windows Package Manager'
  },

  // ========================================
  // FASE 2: Terminal & WSL2
  // ========================================
  'windows-terminal': {
    phase: 2,
    title: 'Windows Terminal',
    description: 'Instalar e configurar Windows Terminal'
  },
  'wsl2-install': {
    phase: 2,
    title: 'WSL2 Ubuntu',
    description: 'Instalar Ubuntu no WSL2'
  },
  'wsl2-config': {
    phase: 2,
    title: 'WSL2 Configuração',
    description: 'Configurar .wslconfig e limites de recursos'
  },
  'zsh-ohmyzsh': {
    phase: 2,
    title: 'Zsh + Oh My Zsh',
    description: 'Instalar Zsh com Oh My Zsh e plugins'
  },

  // ========================================
  // FASE 3: Linguagens
  // ========================================
  'nodejs-nvm': {
    phase: 3,
    title: 'Node.js via NVM',
    description: 'Instalar NVM e Node.js LTS'
  },
  'python-pyenv': {
    phase: 3,
    title: 'Python via Pyenv',
    description: 'Instalar Pyenv e Python 3.11+'
  },
  'rust-rustup': {
    phase: 3,
    title: 'Rust via Rustup',
    description: 'Instalar Rust toolchain'
  },
  'go-install': {
    phase: 3,
    title: 'Go Lang',
    description: 'Instalar Go 1.21+'
  },

  // ========================================
  // FASE 4: Dev Tools
  // ========================================
  'git-config': {
    phase: 4,
    title: 'Git Configuração',
    description: 'Configurar Git com user, email e aliases'
  },
  'ssh-keys': {
    phase: 4,
    title: 'SSH Keys',
    description: 'Gerar e configurar chaves SSH'
  },
  'docker-install': {
    phase: 4,
    title: 'Docker Desktop',
    description: 'Instalar Docker Desktop com WSL2 backend'
  },
  'vscode-setup': {
    phase: 4,
    title: 'VS Code + Extensões',
    description: 'Configurar VS Code com extensões essenciais'
  },
  '1password-cli': {
    phase: 4,
    title: '1Password CLI',
    description: 'Configurar 1Password CLI e SSH Agent'
  },

  // ========================================
  // FASE 5: Databases
  // ========================================
  'postgres-docker': {
    phase: 5,
    title: 'PostgreSQL',
    description: 'PostgreSQL via Docker com pgAdmin'
  },
  'neo4j-docker': {
    phase: 5,
    title: 'Neo4j',
    description: 'Neo4j via Docker com plugins GDS e APOC'
  },
  'redis-docker': {
    phase: 5,
    title: 'Redis',
    description: 'Redis via Docker com RedisInsight'
  },
  'mongodb-docker': {
    phase: 5,
    title: 'MongoDB',
    description: 'MongoDB via Docker com Mongo Express'
  },
  'dbeaver-install': {
    phase: 5,
    title: 'DBeaver',
    description: 'Cliente universal de databases'
  },

  // ========================================
  // FASE 6: AI & LLMs
  // ========================================
  'ollama-install': {
    phase: 6,
    title: 'Ollama',
    description: 'Instalar Ollama para LLMs locais'
  },
  'ollama-models': {
    phase: 6,
    title: 'Modelos Ollama',
    description: 'Baixar modelos (llama3, codellama, mistral)'
  },
  'lmstudio-install': {
    phase: 6,
    title: 'LM Studio',
    description: 'Instalar LM Studio para modelos GGUF'
  },
  'langchain-setup': {
    phase: 6,
    title: 'LangChain',
    description: 'Configurar ambiente LangChain'
  },
  'jupyter-setup': {
    phase: 6,
    title: 'Jupyter Lab',
    description: 'Configurar Jupyter com kernels'
  },
  'langfuse-setup': {
    phase: 6,
    title: 'Langfuse',
    description: 'Observabilidade para LLMs'
  },
  'anythingllm-setup': {
    phase: 6,
    title: 'AnythingLLM',
    description: 'Interface para RAG local'
  },

  // ========================================
  // FASE 7: MCP & Agentes
  // ========================================
  'claude-desktop': {
    phase: 7,
    title: 'Claude Desktop',
    description: 'Instalar Claude Desktop'
  },
  'mcp-filesystem': {
    phase: 7,
    title: 'MCP Filesystem',
    description: 'Configurar MCP server para arquivos'
  },
  'mcp-github': {
    phase: 7,
    title: 'MCP GitHub',
    description: 'Configurar MCP server para GitHub'
  },
  'mcp-postgres': {
    phase: 7,
    title: 'MCP PostgreSQL',
    description: 'Configurar MCP server para PostgreSQL'
  },
  'mcp-browser': {
    phase: 7,
    title: 'MCP Browser',
    description: 'Configurar MCP server para navegação'
  },

  // ========================================
  // FASE 8: Cloud CLIs
  // ========================================
  'aws-cli': {
    phase: 8,
    title: 'AWS CLI v2',
    description: 'Instalar e configurar AWS CLI'
  },
  'aws-profiles': {
    phase: 8,
    title: 'AWS Profiles',
    description: 'Configurar múltiplos profiles AWS'
  },
  'gcloud-cli': {
    phase: 8,
    title: 'Google Cloud CLI',
    description: 'Instalar e configurar gcloud'
  },
  'azure-cli': {
    phase: 8,
    title: 'Azure CLI',
    description: 'Instalar e configurar Azure CLI'
  },

  // ========================================
  // FASE 9: IaC & DevOps
  // ========================================
  'terraform-install': {
    phase: 9,
    title: 'Terraform',
    description: 'Instalar Terraform via tfenv'
  },
  'kubectl-install': {
    phase: 9,
    title: 'kubectl',
    description: 'Instalar kubectl para Kubernetes'
  },
  'helm-install': {
    phase: 9,
    title: 'Helm',
    description: 'Instalar Helm package manager'
  },
  'k9s-install': {
    phase: 9,
    title: 'k9s',
    description: 'Terminal UI para Kubernetes'
  },

  // ========================================
  // FASE 10: CI/CD
  // ========================================
  'gh-cli': {
    phase: 10,
    title: 'GitHub CLI',
    description: 'Instalar e configurar gh CLI'
  },
  'github-actions': {
    phase: 10,
    title: 'GitHub Actions',
    description: 'Templates de workflows'
  },
  'gitlab-runner': {
    phase: 10,
    title: 'GitLab Runner',
    description: 'Configurar GitLab Runner local'
  },
  'act-install': {
    phase: 10,
    title: 'Act',
    description: 'Rodar GitHub Actions localmente'
  },

  // ========================================
  // FASE 11: Organização
  // ========================================
  'folder-structure': {
    phase: 11,
    title: 'Estrutura de Pastas',
    description: 'Criar estrutura organizada de projetos'
  },
  'dotfiles-setup': {
    phase: 11,
    title: 'Dotfiles',
    description: 'Configurar e versionar dotfiles'
  },
  'aliases-setup': {
    phase: 11,
    title: 'Aliases & Functions',
    description: 'Configurar aliases úteis no shell'
  },

  // ========================================
  // FASE 12: Finalização
  // ========================================
  'verify-setup': {
    phase: 12,
    title: 'Verificar Setup',
    description: 'Executar verificação completa'
  },
  'backup-config': {
    phase: 12,
    title: 'Backup Configurações',
    description: 'Criar backup de todas as configs'
  },
  'documentation': {
    phase: 12,
    title: 'Documentação',
    description: 'Gerar documentação do ambiente'
  }
};

/**
 * Retorna itens de uma fase específica
 */
export function getItemsByPhase(phaseId) {
  return Object.entries(allItems)
    .filter(([_, item]) => item.phase === phaseId)
    .map(([id, item]) => ({ id, ...item }));
}

/**
 * Retorna IDs de itens de uma fase
 */
export function getItemIdsByPhase(phaseId) {
  return Object.entries(allItems)
    .filter(([_, item]) => item.phase === phaseId)
    .map(([id]) => id);
}

/**
 * Conta itens por fase
 */
export function countItemsByPhase(phaseId) {
  return getItemIdsByPhase(phaseId).length;
}
