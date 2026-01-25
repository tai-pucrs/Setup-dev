# 🖥️ Windows Dev Setup v6

> Guia interativo para configurar ambiente de desenvolvimento Windows com WSL2, Docker, Cloud CLIs, AI/LLMs e mais.

[![React](https://img.shields.io/badge/React-18.2-61DAFB?logo=react)](https://react.dev)
[![Vite](https://img.shields.io/badge/Vite-5.1-646CFF?logo=vite)](https://vitejs.dev)
[![Tailwind](https://img.shields.io/badge/Tailwind-3.4-06B6D4?logo=tailwindcss)](https://tailwindcss.com)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

---

## ✨ Features

- ✅ **13 Fases** de configuração progressiva
- ✅ **Multi-perfil** (Work/Personal/Freelance) com persistência
- ✅ **Scripts dinâmicos** interpolados com dados do perfil
- ✅ **Tracking de progresso** por fase e total
- ✅ **Copiar comandos** com um clique
- ✅ **Design responsivo** e acessível

---

## 🚀 Quick Start

```bash
# Clonar repositório
git clone https://github.com/seu-usuario/windows-dev-setup-v6.git
cd windows-dev-setup-v6

# Instalar dependências
npm install

# Rodar em desenvolvimento
npm run dev

# Build para produção
npm run build
```

---

## 📁 Estrutura do Projeto

```
windows-dev-setup-v6/
├── src/
│   ├── components/
│   │   ├── ui/                    # Componentes UI reutilizáveis
│   │   │   ├── Alert.jsx
│   │   │   ├── CheckItem.jsx
│   │   │   ├── CodeBlock.jsx
│   │   │   ├── InputField.jsx
│   │   │   ├── PhaseHeader.jsx
│   │   │   ├── ProfileBadge.jsx
│   │   │   ├── TabButton.jsx
│   │   │   └── index.js
│   │   │
│   │   └── phases/                # Componentes de fase (a extrair)
│   │       └── index.js
│   │
│   ├── hooks/                     # React hooks customizados
│   │   ├── useLocalStorage.js
│   │   ├── useProfiles.js
│   │   ├── useProgress.js
│   │   └── index.js
│   │
│   ├── data/                      # Dados e configurações
│   │   ├── defaultProfile.js
│   │   ├── items.js
│   │   ├── phases.js
│   │   ├── scripts/               # Scripts por categoria
│   │   │   ├── ai.js
│   │   │   ├── cicd.js
│   │   │   ├── cloud.js
│   │   │   ├── databases.js
│   │   │   ├── docker.js
│   │   │   ├── git.js
│   │   │   ├── iac.js
│   │   │   ├── onepassword.js
│   │   │   ├── organization.js
│   │   │   ├── wsl.js
│   │   │   └── index.js
│   │   └── index.js
│   │
│   ├── contexts/                  # Context API (a implementar)
│   ├── utils/                     # Utilitários (a implementar)
│   │
│   ├── App.jsx                    # Componente principal
│   ├── index.js                   # Entry point
│   └── index.css                  # Estilos Tailwind
│
├── docs/                          # Documentação e recursos
│   ├── devopscheatsheet.pdf
│   └── linuxcheatsheet.pdf
│
├── tools/                         # Ferramentas auxiliares
│   └── notion/                    # Scripts de integração Notion
│
├── public/                        # Assets públicos
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── .gitignore
├── CLAUDE.md                      # Contexto para Claude Code
├── ROADMAP.md                     # Roadmap de desenvolvimento
└── README.md
```

---

## 🔧 Fases de Configuração

| # | Fase | Descrição | Itens |
|---|------|-----------|-------|
| 0 | ⚙️ Configuração | Perfis e credenciais | 1 |
| 1 | 🪟 Windows Base | Defender, Dev Mode, WinGet | 4 |
| 2 | 💻 Terminal & WSL2 | Windows Terminal, Ubuntu, Zsh | 4 |
| 3 | 🔤 Linguagens | Node, Python, Rust, Go | 4 |
| 4 | 🛠️ Dev Tools | Git, Docker, VS Code, 1Password | 5 |
| 5 | 🗄️ Databases | PostgreSQL, Neo4j, Redis, MongoDB | 5 |
| 6 | 🤖 AI & LLMs | Ollama, LM Studio, LangChain | 7 |
| 7 | 🔌 MCP & Agentes | Claude Desktop, MCP Servers | 5 |
| 8 | ☁️ Cloud CLIs | AWS, GCP, Azure | 4 |
| 9 | 🏗️ IaC & DevOps | Terraform, Kubernetes, Helm | 4 |
| 10 | 🔄 CI/CD | GitHub Actions, GitLab CI | 4 |
| 11 | 📁 Organização | Estrutura de pastas, Dotfiles | 3 |
| 12 | 🏁 Finalização | Backup e verificação | 3 |

**Total: 53 itens de configuração**

---

## 🔐 1Password Integration

Os scripts utilizam referências `op://` para secrets:

```bash
# Exemplo de uso com 1Password CLI
op run --env-file=.env.tpl -- docker-compose up -d

# Template .env.tpl
DATABASE_URL=op://Development/PostgreSQL/connection_string
OPENAI_API_KEY=op://Development/OpenAI/api_key
```

---

## 📦 Tech Stack

| Tecnologia | Versão | Uso |
|------------|--------|-----|
| React | 18.2 | UI Framework |
| Vite | 5.1 | Build tool |
| Tailwind CSS | 3.4 | Styling |
| localStorage | - | Persistência |

---

## 🛠️ Scripts Disponíveis

```bash
npm run dev       # Servidor de desenvolvimento (porta 3000)
npm run build     # Build de produção
npm run preview   # Preview do build
npm run lint      # Linter ESLint
```

---

## 🤝 Contribuindo

1. Fork o repositório
2. Crie sua branch (`git checkout -b feature/amazing-feature`)
3. Commit suas mudanças (`git commit -m 'feat: add amazing feature'`)
4. Push para a branch (`git push origin feature/amazing-feature`)
5. Abra um Pull Request

### Convenções

- **Commits:** Conventional Commits (`feat:`, `fix:`, `docs:`, `refactor:`)
- **Branches:** `feature/`, `fix/`, `docs/`
- **Código:** ESLint + Prettier

---

## 📋 Roadmap

Ver [ROADMAP.md](./ROADMAP.md) para detalhes completos.

### Próximos Passos

- [ ] Extrair 13 componentes de fase do App.jsx
- [ ] Implementar Context API
- [ ] Adicionar validação de campos
- [ ] Export/Import de perfis
- [ ] Dark mode
- [ ] Testes automatizados

---

## 📄 Licença

MIT © 2026

---

## 🙏 Créditos

- Ícones: Emojis nativos
- Fontes: JetBrains Mono, Inter
- Inspiração: [Omakub](https://omakub.org), [Dev Setup](https://github.com/donnemartin/dev-setup)
