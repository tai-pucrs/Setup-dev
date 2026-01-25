# 🗺️ ROADMAP — Windows Dev Setup v6

> Plano de desenvolvimento e evolução do projeto

---

## 📊 Status Atual

| Componente | Status | Progresso |
|------------|--------|-----------|
| Componentes UI | ✅ Completo | 7/7 |
| Hooks | ✅ Completo | 3/3 |
| Data/Scripts | ✅ Completo | 10/10 |
| Fases (Phase*.jsx) | 🔲 Pendente | 0/13 |
| Context API | 🔲 Pendente | 0/1 |
| Validação | 🔲 Pendente | 0/1 |
| Testes | 🔲 Pendente | 0% |

---

## 🎯 Sprint 1: Refatoração (Semana 1)

### Objetivo
Extrair todas as 13 fases do App.jsx monolítico para componentes separados.

### Tarefas

| Dia | Tarefa | Estimativa |
|-----|--------|------------|
| 1 | Extrair Phase0Config | 2h |
| 1 | Extrair Phase1WindowsBase | 1h |
| 2 | Extrair Phase2TerminalWSL | 1h |
| 2 | Extrair Phase3Languages | 1h |
| 2 | Extrair Phase4DevTools | 1h |
| 3 | Extrair Phase5Databases | 1h |
| 3 | Extrair Phase6AILLMs | 1h |
| 3 | Extrair Phase7MCP | 1h |
| 4 | Extrair Phase8Cloud | 1h |
| 4 | Extrair Phase9IaC | 1h |
| 4 | Extrair Phase10CICD | 1h |
| 5 | Extrair Phase11Organization | 1h |
| 5 | Extrair Phase12Finalization | 1h |
| 5 | Criar SetupContext | 2h |

### Critérios de Aceite

- [ ] App.jsx reduzido para ~200 linhas
- [ ] 13 componentes em `src/components/phases/`
- [ ] Barrel export atualizado
- [ ] Build sem erros
- [ ] Todas as funcionalidades preservadas

---

## 🎯 Sprint 2: Features (Semana 2)

### Objetivo
Adicionar funcionalidades de validação e backup/restore.

### Tarefas

| Dia | Tarefa | Estimativa |
|-----|--------|------------|
| 1 | Criar validators.js | 2h |
| 1 | Integrar validação no InputField | 1h |
| 2 | Criar exportImport.js | 2h |
| 2 | Adicionar botões Export/Import | 1h |
| 3 | Criar modal de confirmação import | 2h |
| 4 | Configurar Vitest | 1h |
| 4-5 | Testes componentes UI | 4h |

### Critérios de Aceite

- [ ] Validação mostra erros inline
- [ ] Export gera JSON válido
- [ ] Import restaura perfis corretamente
- [ ] Cobertura de testes > 50%

---

## 🎯 Sprint 3: Melhorias UX (Semana 3)

### Objetivo
Melhorar experiência do usuário com dark mode e busca.

### Tarefas

| Tarefa | Estimativa |
|--------|------------|
| Implementar Dark Mode | 3h |
| Criar hook useDarkMode | 1h |
| Atualizar componentes com classes dark: | 2h |
| Implementar busca global (Ctrl+K) | 4h |
| Lazy loading de fases | 2h |

### Critérios de Aceite

- [ ] Toggle de dark mode funcional
- [ ] Busca encontra itens por nome/descrição
- [ ] Fases carregam sob demanda

---

## 🎯 Sprint 4: Performance & Qualidade (Semana 4)

### Objetivo
Otimizar performance e aumentar cobertura de testes.

### Tarefas

| Tarefa | Estimativa |
|--------|------------|
| React.memo em componentes pesados | 2h |
| useMemo em cálculos | 1h |
| Testes de hooks | 4h |
| Testes de integração | 4h |
| Documentação Storybook | 4h |

### Critérios de Aceite

- [ ] Lighthouse score > 90
- [ ] Cobertura de testes > 70%
- [ ] Storybook com todos os componentes UI

---

## 📅 Roadmap de Longo Prazo

### Q1 2026

- [ ] PWA com suporte offline
- [ ] Sincronização com cloud (opcional)
- [ ] Templates de configuração pré-definidos

### Q2 2026

- [ ] Integração com GitHub Gist para backup
- [ ] Geração de scripts para outras distros Linux
- [ ] Suporte a macOS

---

## 🏆 Métricas de Sucesso

| Métrica | Atual | Meta |
|---------|-------|------|
| Linhas App.jsx | 1186 | < 200 |
| Componentes de fase | 0 | 13 |
| Cobertura de testes | 0% | > 70% |
| Lighthouse Performance | - | > 90 |
| Lighthouse Accessibility | - | > 95 |

---

## 📝 Notas

### Convenções de Commit

```
feat: nova funcionalidade
fix: correção de bug
refactor: refatoração sem mudança de comportamento
docs: atualização de documentação
test: adição/modificação de testes
style: formatação, ponto e vírgula, etc
chore: tarefas de manutenção
```

### Branches

```
main           # Produção
develop        # Desenvolvimento
feature/*      # Novas funcionalidades
fix/*          # Correções
refactor/*     # Refatorações
```

---

*Última atualização: Janeiro/2026*
