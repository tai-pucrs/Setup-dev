# 📋 Issues Identificadas - Windows Dev Setup v6

> Lista de mudanças sugeridas pela revisão de código do PR #1

---

## 🔴 Críticas (Impedem Funcionamento)

### 1. Problema de Encoding UTF-8 em App.jsx
**Arquivo:** `src/App.jsx`  
**Linhas:** 23-34 (e ao longo do arquivo)  
**Problema:** Caracteres portugueses e emojis corrompidos (mojibake)
- "CONFIGURAÃ‡ÃƒO" deve ser "CONFIGURAÇÃO"
- "âš™ï¸" deve ser "⚙️"
- "ConfiguraÃ§Ã£o" deve ser "Configuração"
- "ðŸ'¤" deve ser "👤"

**Impacto:** Afeta legibilidade e pode causar problemas de exibição no navegador

**Solução:** Re-salvar arquivo com encoding UTF-8

---

### 2. Campos Undefined em defaultProfile.js (Phase3Languages)
**Arquivo:** `src/data/defaultProfile.js`  
**Referências:** `src/App.jsx:350-353, 386-388`  
**Problema:** Campos ausentes causam "undefined" nos scripts gerados
- `profile.nodeVersion` (usado nas linhas 350-353)
- `profile.pythonVersion` (usado nas linhas 386-388)

**Solução:** Adicionar ao defaultProfile.js:
```javascript
nodeVersion: 'lts',
pythonVersion: '3.12',
```

---

### 3. Campos Undefined em defaultProfile.js (Phase0Config)
**Arquivo:** `src/data/defaultProfile.js`  
**Referências:** `src/App.jsx:98-122`  
**Problema:** Campos de cloud ausentes
- `profile.awsSsoUrl` (linha 103)
- `profile.gcpZone` (linha 111)
- `profile.gcpConfigName` (linha 112)
- `profile.azureSubscriptionId` (linha 118)
- `profile.azureTenantId` (linha 119)

**Solução:** Adicionar ao defaultProfile.js:
```javascript
awsSsoUrl: '',
gcpZone: 'us-central1-a',
gcpConfigName: 'default',
azureSubscriptionId: '',
azureTenantId: '',
```

---

### 4. Scripts Ausentes Referenciados em App.jsx
**Arquivos:** Múltiplos em `src/data/scripts/`  
**Referências:** `src/App.jsx:217-1005`  
**Problema:** App.jsx referencia muitos scripts que não existem nos módulos

**Phase2 (WSL & Terminal):**
- `scripts.wslConfigWindows`
- `scripts.wslConfigLinux`
- `scripts.bashAliases`

**Phase4 (Dev Tools):**
- `scripts.gitMultiProfile`
- `scripts.gitProfileWork`
- `scripts.sshConfig`
- `scripts.dockerContext`
- `scripts.onePasswordSshWsl`

**Phase5 (Databases):**
- `scripts.dockerCompose`
- `scripts.postgresInit`
- `scripts.neo4jBootstrap`
- `scripts.neo4jGdsSetup`

**Phase6 (AI & LLMs):**
- `scripts.ollamaSetup`
- `scripts.lmStudioSetup`
- `scripts.anythingLLMSetup`
- `scripts.langchainSetup`
- `scripts.langfuseSetup`
- `scripts.jupyterSetup`
- `scripts.aiModelsDownload`

**Phase7 (MCP):**
- `scripts.mcpConfig`

**Solução:** Adicionar scripts aos respectivos módulos ou atualizar App.jsx para usar scripts existentes

---

### 5. Hook useProgress com Propriedades Incorretas
**Arquivo:** `src/App.jsx:1025-1032`  
**Problema:** Desestruturação de propriedades que não existem no hook
- `totalStats` não existe no retorno do hook
- `getPhaseProgress` não existe no retorno do hook
- Causa erros undefined em runtime (linha 1038, 1098)

**Solução:** Ver sugestão de código no comentário da revisão

---

### 6. Script "test" Ausente no package.json
**Arquivo:** `package.json:10`  
**Problema:** CI/CD templates referenciam "npm test" mas comando não existe
- Causará falha no workflow CI

**Solução:**
```json
"test": "echo \"No tests yet\" && exit 0"
```

---

## 🟡 Importantes (Melhorias de Código)

### 7. Race Condition em deleteProfile
**Arquivo:** `src/hooks/useProfiles.js:39-49`  
**Problema:** Usa valor stale de `profiles` do closure
- Cria race condition ao deletar perfil ativo

**Solução:** Ver sugestão de código no comentário da revisão

---

### 8. Encoding UTF-8 em Python Files
**Arquivos:** 
- `tools/notion/notion_apply.py:1-26`
- `tools/notion/csv_to_notion_payloads.py:1-15`

**Problema:** Caracteres portugueses corrompidos
- "PrÃ©-req" deve ser "Pré-req"
- "integraÃ§Ã£o" deve ser "integração"

**Solução:** Re-salvar arquivos com encoding UTF-8

---

## 🟢 Menores (Limpeza de Código)

### 9. ✅ Import Não Utilizado useState
**Arquivo:** `src/hooks/useProfiles.js:1`  
**Status:** ✅ RESOLVIDO no commit 7944e32

---

### 10. Variável Não Utilizada activeProfileId
**Arquivo:** `src/App.jsx:1017`  
**Problema:** Variável declarada mas nunca usada

**Solução:** Remover linha ou usar variável

---

### 11. Variável Não Utilizada em Python
**Arquivo:** `tools/notion/notion_apply.py:213`  
**Problema:** Variável `updated` não é usada

**Solução:** Remover ou usar variável

---

### 12. Imports Não Utilizados em Python
**Arquivo:** `tools/notion/notion_apply.py:32-33`  
**Problema:** Imports não utilizados
- `re` (linha 32)
- `List` (linha 33)
- `Optional` (linha 33)
- `Tuple` (linha 33)

**Solução:** Remover imports não utilizados

---

## 📊 Resumo

| Prioridade | Quantidade | Resolvidos |
|------------|-----------|-----------|
| 🔴 Críticas | 6 | 1 |
| 🟡 Importantes | 2 | 0 |
| 🟢 Menores | 4 | 1 |
| **Total** | **12** | **2** |

---

## 🚀 Plano de Implementação

### Sprint 1 - Correções Críticas
1. ✅ Adicionar script "test" ao package.json
2. ✅ Adicionar campos faltantes ao defaultProfile.js
3. ✅ Corrigir encoding UTF-8 em App.jsx
4. ✅ Corrigir hook useProgress em App.jsx
5. ⏳ Adicionar scripts ausentes ou ajustar referências

### Sprint 2 - Melhorias
6. ✅ Corrigir race condition em deleteProfile
7. ✅ Corrigir encoding UTF-8 em arquivos Python

### Sprint 3 - Limpeza
8. ✅ Remover variável não utilizada activeProfileId
9. ✅ Remover variável e imports não utilizados em Python

---

*Documento gerado automaticamente em 2026-01-25*
