# 📋 Guia de Setup - Windows Dev Setup Ecosystem

> Este documento contém instruções detalhadas para configurar todas as plataformas do projeto.

---

## 📑 Índice

1. [GitHub - Criar Repositório](#1-github---criar-repositório)
2. [ClickUp - Criar Space](#2-clickup---criar-space)
3. [Obsidian - Copiar Arquivos](#3-obsidian---copiar-arquivos)
4. [Jira - Importar CSV](#4-jira---importar-csv)
5. [Notion - Links](#5-notion---links)
6. [Sincronização](#6-sincronização)

---

## 1. GitHub - Criar Repositório

### 1.1 Criar o Repo

```bash
# Via GitHub CLI
gh repo create dev-setup-wizard --private --description "Guia interativo para configuração de ambiente de desenvolvimento Windows"

# Ou via interface web:
# 1. Acesse github.com/new
# 2. Nome: dev-setup-wizard
# 3. Visibilidade: Private
# 4. NÃO inicialize com README (vamos usar o nosso)
```

### 1.2 Fazer Push Inicial

```bash
# Clone o projeto atual
cd /path/to/windows-dev-setup-v6

# Inicialize git (se não existir)
git init

# Adicione o remote
git remote add origin https://github.com/SEU_USER/dev-setup-wizard.git

# Copie os arquivos do GitHub gerados
cp /path/to/outputs/github/README.md .
cp /path/to/outputs/github/LICENSE .
cp -r /path/to/outputs/github/.github .

# Commit inicial
git add .
git commit -m "Initial commit: Windows Dev Setup v6"

# Push
git branch -M main
git push -u origin main
```

### 1.3 Importar Labels

```bash
# Requer GitHub CLI instalado
cd /path/to/repo

# Importar labels (execute um por um ou crie um script)
gh label create "bug" --color "d73a4a" --description "Something isn't working"
gh label create "enhancement" --color "a2eeef" --description "New feature or request"
gh label create "priority: high" --color "b60205" --description "High priority"
gh label create "sprint 1" --color "006b75" --description "Sprint 1 - Refatoração"
# ... (veja labels.yml para lista completa)
```

### 1.4 Configurar Branch Protection

1. Acesse: Settings → Branches → Add rule
2. Branch name pattern: `main`
3. Marque:
   - ✅ Require a pull request before merging
   - ✅ Require status checks to pass
   - ✅ Require branches to be up to date

### 1.5 Habilitar GitHub Pages

1. Acesse: Settings → Pages
2. Source: GitHub Actions
3. O deploy será automático após push na main

---

## 2. ClickUp - Criar Space

### 2.1 Criar o Space Manualmente

1. Acesse seu Workspace no ClickUp
2. Clique em "+ New Space" (barra lateral)
3. Nome: `TAI Lab`
4. Ícone: 🧪 (laboratório)
5. Cor: Azul ou a de sua preferência

### 2.2 Me Informe o Space ID

Após criar o Space:
1. Clique no Space "TAI Lab"
2. Copie a URL (ex: `https://app.clickup.com/90132621076/v/s/901311XXXXXX`)
3. O ID é o número após `/s/`
4. Me envie o ID para eu criar as Lists e Tasks

### 2.3 Estrutura que será criada

```
🧪 TAI Lab (Space)
└── 📁 Windows Dev Setup (Folder)
    ├── 📋 Sprint 1 - Refatoração (List)
    ├── 📋 Sprint 2 - Features (List)
    ├── 📋 Sprint 3 - Testes (List)
    └── 📋 Backlog (List)
```

---

## 3. Obsidian - Copiar Arquivos

### 3.1 Copiar para o Vault

```bash
# Copie a pasta do projeto para seu vault
cp -r /path/to/outputs/obsidian/Windows-Dev-Setup ~/Documents/Obsidian/Vaults/Hello\ World\ Tai\ Dev/

# Estrutura final:
# ~/Documents/Obsidian/Vaults/Hello World Tai Dev/
# └── Windows-Dev-Setup/
#     ├── MOCs/
#     │   ├── 🗺️ Windows Dev Setup MOC.md
#     │   └── 🏗️ Arquitetura MOC.md
#     ├── Docs/
#     │   ├── Arquitetura do Projeto.md
#     │   └── ADR-001 Context API vs Redux.md
#     ├── Daily/
#     └── Templates/
#         └── Daily Note Template.md
```

### 3.2 Configurar Plugins Recomendados

No Obsidian, instale/ative:

1. **Dataview** - Para queries dinâmicas
2. **Tasks** - Para gerenciamento de tarefas
3. **Kanban** - Para boards visuais
4. **Calendar** - Para daily notes
5. **Templater** - Para templates avançados

### 3.3 Configurar Daily Notes

1. Settings → Core Plugins → Daily Notes (ativar)
2. Settings → Daily Notes:
   - New file location: `Windows-Dev-Setup/Daily`
   - Template file: `Windows-Dev-Setup/Templates/Daily Note Template.md`

---

## 4. Jira - Importar CSV

### 4.1 Acessar Importação

1. Acesse: `https://tai-ai-projects.atlassian.net`
2. Vá para: Project Settings → Import issues
3. Selecione: CSV

### 4.2 Configurar Importação

1. Faça upload do arquivo: `jira-import-sprint1.csv`
2. Mapeie os campos:
   - Summary → Summary
   - Issue Type → Issue Type
   - Priority → Priority
   - Labels → Labels
   - Sprint → Sprint
   - Story Points → Story point estimate
   - Description → Description

### 4.3 Criar Sprint

Antes de importar, crie o Sprint:
1. Backlog → Create Sprint
2. Nome: "Sprint 1 - Refatoração"
3. Datas: Defina conforme seu calendário

---

## 5. Notion - Links

### ✅ Já criado automaticamente!

**Acesse:**
- 📄 **Project Hub:** https://www.notion.so/2f224a5afe19811ab9c9ff360facad1f
- 🎯 **Database de Tasks:** (dentro do Project Hub)
- 📚 **Database Wiki:** (dentro do Project Hub)

### Páginas criadas:
- 20 tasks do Sprint 1
- 3 documentos Wiki (Arquitetura, Setup Guide, ADR-001)

---

## 6. Sincronização

### 6.1 ClickUp ↔ GitHub

O ClickUp tem integração nativa com GitHub:
1. No ClickUp: Settings → Integrations → GitHub
2. Autorize a conexão
3. Em cada task, você pode linkar a issues/PRs

### 6.2 Notion ↔ ClickUp

Use Zapier ou Make (Integromat):
- Trigger: Nova task no ClickUp
- Action: Criar página no Notion

### 6.3 Obsidian como Fonte de Verdade

O Obsidian é local, mas você pode:
- Usar Git para versionar o vault
- Sincronizar com Obsidian Sync (pago)
- Usar iCloud/Dropbox/Google Drive

---

## 🎯 Próximos Passos

1. [ ] Criar repositório GitHub
2. [ ] Criar Space "TAI Lab" no ClickUp
3. [ ] Me enviar o Space ID do ClickUp
4. [ ] Copiar arquivos Obsidian para o vault
5. [ ] Importar CSV no Jira
6. [ ] Configurar integrações

---

**Após configurar tudo, me avise para começarmos o desenvolvimento do Sprint 1!**

