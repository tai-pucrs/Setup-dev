/**
 * Definição das 13 fases de configuração
 * Cada fase agrupa itens relacionados
 */
export const phases = [
  {
    id: 0,
    name: 'Configuração',
    description: 'Configure seus perfis e credenciais',
    icon: '⚙️',
    color: 'gray'
  },
  {
    id: 1,
    name: 'Windows Base',
    description: 'Configurações básicas do Windows',
    icon: '🪟',
    color: 'blue'
  },
  {
    id: 2,
    name: 'Terminal & WSL2',
    description: 'Windows Terminal e Ubuntu no WSL2',
    icon: '💻',
    color: 'purple'
  },
  {
    id: 3,
    name: 'Linguagens',
    description: 'Node.js, Python, Rust, Go',
    icon: '🔤',
    color: 'green'
  },
  {
    id: 4,
    name: 'Dev Tools',
    description: 'Git, Docker, VS Code, 1Password',
    icon: '🛠️',
    color: 'orange'
  },
  {
    id: 5,
    name: 'Databases',
    description: 'PostgreSQL, Neo4j, Redis',
    icon: '🗄️',
    color: 'cyan'
  },
  {
    id: 6,
    name: 'AI & LLMs',
    description: 'Ollama, LM Studio, LangChain',
    icon: '🤖',
    color: 'pink'
  },
  {
    id: 7,
    name: 'MCP & Agentes',
    description: 'Claude Desktop e MCP Servers',
    icon: '🔌',
    color: 'indigo'
  },
  {
    id: 8,
    name: 'Cloud CLIs',
    description: 'AWS, GCP, Azure',
    icon: '☁️',
    color: 'sky'
  },
  {
    id: 9,
    name: 'IaC & DevOps',
    description: 'Terraform, Kubernetes, Helm',
    icon: '🏗️',
    color: 'amber'
  },
  {
    id: 10,
    name: 'CI/CD',
    description: 'GitHub Actions, GitLab CI',
    icon: '🔄',
    color: 'lime'
  },
  {
    id: 11,
    name: 'Organização',
    description: 'Estrutura de pastas e dotfiles',
    icon: '📁',
    color: 'teal'
  },
  {
    id: 12,
    name: 'Finalização',
    description: 'Backup e verificação final',
    icon: '🏁',
    color: 'emerald'
  }
];

/**
 * Retorna fase por ID
 */
export function getPhaseById(id) {
  return phases.find(p => p.id === id);
}

/**
 * Retorna nome da fase por ID
 */
export function getPhaseName(id) {
  return phases[id]?.name || `Fase ${id}`;
}
