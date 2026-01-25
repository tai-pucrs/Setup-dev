# 📖 INSTRUÇÕES DETALHADAS — Copilot & Claude Code

> Guia completo para desenvolvimento do Windows Dev Setup v6 com assistentes de IA

---

## 📋 Sumário

1. [Contexto do Projeto](#1-contexto-do-projeto)
2. [Tarefas Pendentes (Sprint Backlog)](#2-tarefas-pendentes)
3. [Prompts Prontos para Uso](#3-prompts-prontos)
4. [Fluxos de Trabalho](#4-fluxos-de-trabalho)
5. [Padrões de Código](#5-padrões-de-código)
6. [Troubleshooting](#6-troubleshooting)
7. [Referências](#7-referências)

---

## 1. Contexto do Projeto

### 1.1 Visão Geral

| Aspecto | Descrição |
|---------|-----------|
| **Nome** | Windows Dev Setup v6 |
| **Tipo** | React SPA (Single Page Application) |
| **Propósito** | Guia interativo para configurar ambiente de desenvolvimento Windows |
| **Stack** | React 18 + Vite 5 + Tailwind CSS 3 |
| **Estado** | localStorage para persistência |

### 1.2 Arquitetura

```
src/
├── App.jsx                    # ⚠️ Monolítico (1186 linhas) - REFATORAR
├── components/
│   ├── ui/                    # ✅ PRONTO - 7 componentes
│   └── phases/                # 🔲 CRIAR - 13 componentes
├── hooks/                     # ✅ PRONTO - 3 hooks
├── contexts/                  # 🔲 CRIAR - SetupContext
├── data/                      # ✅ PRONTO - configs e scripts
└── utils/                     # 🔲 CRIAR - validators, export/import
```

### 1.3 Fluxo de Dados

```
App.jsx
  ├── useProfiles() ──────────► profiles, activeProfile, updateProfile
  ├── useProgress() ──────────► checkedItems, toggleItem, currentPhase
  └── generateScripts() ──────► scripts interpolados com dados do perfil
          │
          ▼
    Phase Components
      ├── Phase0Config ────────► Gerencia perfis
      └── Phase1-12 ───────────► Itens de configuração
```

---

## 2. Tarefas Pendentes

### 2.1 Sprint 1: Refatoração (Prioridade ALTA)

| # | Tarefa | Arquivo Destino | Status |
|---|--------|-----------------|--------|
| 1 | Extrair Phase0Config | `components/phases/Phase0Config.jsx` | 🔲 |
| 2 | Extrair Phase1WindowsBase | `components/phases/Phase1WindowsBase.jsx` | 🔲 |
| 3 | Extrair Phase2TerminalWSL | `components/phases/Phase2TerminalWSL.jsx` | 🔲 |
| 4 | Extrair Phase3Languages | `components/phases/Phase3Languages.jsx` | 🔲 |
| 5 | Extrair Phase4DevTools | `components/phases/Phase4DevTools.jsx` | 🔲 |
| 6 | Extrair Phase5Databases | `components/phases/Phase5Databases.jsx` | 🔲 |
| 7 | Extrair Phase6AILLMs | `components/phases/Phase6AILLMs.jsx` | 🔲 |
| 8 | Extrair Phase7MCP | `components/phases/Phase7MCP.jsx` | 🔲 |
| 9 | Extrair Phase8Cloud | `components/phases/Phase8Cloud.jsx` | 🔲 |
| 10 | Extrair Phase9IaC | `components/phases/Phase9IaC.jsx` | 🔲 |
| 11 | Extrair Phase10CICD | `components/phases/Phase10CICD.jsx` | 🔲 |
| 12 | Extrair Phase11Organization | `components/phases/Phase11Organization.jsx` | 🔲 |
| 13 | Extrair Phase12Finalization | `components/phases/Phase12Finalization.jsx` | 🔲 |
| 14 | Criar SetupContext | `contexts/SetupContext.jsx` | 🔲 |
| 15 | Atualizar barrel exports | `components/phases/index.js` | 🔲 |

### 2.2 Sprint 2: Features (Prioridade MÉDIA)

| # | Tarefa | Arquivo Destino | Status |
|---|--------|-----------------|--------|
| 16 | Validação de campos | `utils/validators.js` | 🔲 |
| 17 | Export de perfis | `utils/exportImport.js` | 🔲 |
| 18 | Import de perfis | `utils/exportImport.js` | 🔲 |
| 19 | Testes componentes UI | `components/ui/__tests__/` | 🔲 |
| 20 | Testes hooks | `hooks/__tests__/` | 🔲 |

### 2.3 Sprint 3: Melhorias (Prioridade BAIXA)

| # | Tarefa | Status |
|---|--------|--------|
| 21 | Dark mode | 🔲 |
| 22 | Busca global (Ctrl+K) | 🔲 |
| 23 | Lazy loading de fases | 🔲 |
| 24 | PWA offline | 🔲 |

---

## 3. Prompts Prontos

### 3.1 Extrair Phase0Config (COMEÇAR POR ESTE)

```
## Tarefa: Extrair Phase0Config do App.jsx

### Contexto
O arquivo App.jsx contém a função Phase0Config que gerencia perfis e configurações.
Esta é a fase mais complexa pois tem múltiplas props e useState interno.

### Ação
1. Criar arquivo: src/components/phases/Phase0Config.jsx
2. Extrair a função Phase0Config do App.jsx
3. Manter as props: { profile, updateProfile, profiles, setActiveProfileId, addProfile, deleteProfile }
4. Manter o useState interno: const [configTab, setConfigTab] = useState('identity')
5. Importar componentes de '../ui': InputField, TabButton, ProfileBadge, PhaseHeader
6. Usar named export: export function Phase0Config(...)

### Atualizar
1. Adicionar export em components/phases/index.js:
   export { Phase0Config } from './Phase0Config';

2. Atualizar import no App.jsx:
   import { Phase0Config } from './components/phases';

3. Remover a função Phase0Config do App.jsx

### Validação
- npm run dev (deve funcionar sem erros)
- Testar troca de perfis
- Testar edição de campos
- Testar todas as abas de configuração
```

### 3.2 Extrair Fases Simples (Phase1-12)

```
## Tarefa: Extrair Phase[N][Nome] do App.jsx

### Contexto
Extrair a função Phase[N] seguindo o mesmo padrão da Phase0Config.

### Props padrão para fases 1-12
{ checkedItems, toggleItem, scripts }

### Ação
1. Criar: src/components/phases/Phase[N][Nome].jsx
2. Importar de '../ui': CheckItem, CodeBlock, Alert, PhaseHeader
3. Named export: export function Phase[N][Nome](...)
4. Adicionar ao barrel: export { Phase[N][Nome] } from './Phase[N][Nome]';

### Template
```jsx
import React from 'react';
import { CheckItem, CodeBlock, Alert, PhaseHeader } from '../ui';

export function Phase[N][Nome]({ checkedItems, toggleItem, scripts }) {
  const items = ['item1', 'item2']; // IDs dos itens desta fase
  const completedCount = items.filter(id => checkedItems[id]).length;

  return (
    <div className="space-y-6">
      <PhaseHeader
        number={[N]}
        title="[Nome]"
        description="[Descrição]"
        icon="[emoji]"
        completedCount={completedCount}
        totalCount={items.length}
      />
      
      {/* Itens */}
    </div>
  );
}
```
```

### 3.3 Criar SetupContext

```
## Tarefa: Criar SetupContext para estado global

### Arquivo: src/contexts/SetupContext.jsx

### Implementação

```jsx
import React, { createContext, useContext, useMemo } from 'react';
import { useProfiles } from '../hooks/useProfiles';
import { useProgress } from '../hooks/useProgress';
import { generateScripts } from '../data/scripts';

const SetupContext = createContext(null);

export function SetupProvider({ children }) {
  // Hooks de estado
  const {
    profiles,
    activeProfile,
    activeProfileId,
    setActiveProfileId,
    addProfile,
    deleteProfile,
    updateProfile,
    isConfigComplete
  } = useProfiles();

  const {
    checkedItems,
    toggleItem,
    currentPhase,
    setCurrentPhase,
    phaseProgress,
    completedPhases,
    totalProgress,
    resetProgress
  } = useProgress(isConfigComplete);

  // Scripts memoizados
  const scripts = useMemo(
    () => generateScripts(activeProfile),
    [activeProfile]
  );

  // Valor do context
  const value = useMemo(() => ({
    // Profiles
    profiles,
    activeProfile,
    activeProfileId,
    setActiveProfileId,
    addProfile,
    deleteProfile,
    updateProfile,
    isConfigComplete,
    
    // Progress
    checkedItems,
    toggleItem,
    currentPhase,
    setCurrentPhase,
    phaseProgress,
    completedPhases,
    totalProgress,
    resetProgress,
    
    // Scripts
    scripts
  }), [
    profiles, activeProfile, activeProfileId, isConfigComplete,
    checkedItems, currentPhase, phaseProgress, completedPhases, totalProgress,
    scripts
  ]);

  return (
    <SetupContext.Provider value={value}>
      {children}
    </SetupContext.Provider>
  );
}

export function useSetup() {
  const context = useContext(SetupContext);
  if (!context) {
    throw new Error('useSetup deve ser usado dentro de SetupProvider');
  }
  return context;
}
```

### Atualizar index.js (entry point)
```jsx
import { SetupProvider } from './contexts/SetupContext';

root.render(
  <SetupProvider>
    <App />
  </SetupProvider>
);
```

### Migrar componentes de fase
De:
```jsx
<Phase5Databases 
  checkedItems={checkedItems} 
  toggleItem={toggleItem} 
  scripts={scripts} 
/>
```

Para:
```jsx
// Dentro do componente Phase5Databases
const { checkedItems, toggleItem, scripts } = useSetup();
```
```

### 3.4 Criar Validadores

```
## Tarefa: Criar sistema de validação de campos

### Arquivo: src/utils/validators.js

```javascript
/**
 * Validadores individuais
 */
export const validators = {
  // Básicos
  required: (v) => v !== null && v !== undefined && String(v).trim().length > 0,
  
  // Email
  email: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v),
  
  // GitHub
  githubUsername: (v) => /^[a-z\d](?:[a-z\d]|-(?=[a-z\d])){0,38}$/i.test(v),
  
  // Network
  port: (v) => {
    const num = parseInt(v, 10);
    return !isNaN(num) && num >= 1024 && num <= 65535;
  },
  
  // Cloud
  awsRegion: (v) => /^[a-z]{2}-[a-z]+-\d$/.test(v),
  awsProfile: (v) => /^[a-zA-Z0-9_-]+$/.test(v),
  gcpProjectId: (v) => /^[a-z][a-z0-9-]{4,28}[a-z0-9]$/.test(v),
  
  // Paths
  windowsPath: (v) => /^[A-Z]:\\/.test(v),
  unixPath: (v) => /^[~/]/.test(v),
};

/**
 * Valida perfil completo
 */
export function validateProfile(profile) {
  const errors = {};
  
  // Campos obrigatórios
  if (!validators.required(profile.name)) {
    errors.name = 'Nome é obrigatório';
  }
  
  if (!validators.required(profile.email)) {
    errors.email = 'Email é obrigatório';
  } else if (!validators.email(profile.email)) {
    errors.email = 'Email inválido';
  }
  
  if (!validators.required(profile.githubUsername)) {
    errors.githubUsername = 'Username é obrigatório';
  } else if (!validators.githubUsername(profile.githubUsername)) {
    errors.githubUsername = 'Username inválido';
  }
  
  // Campos opcionais (só valida se preenchido)
  if (profile.postgresPort && !validators.port(profile.postgresPort)) {
    errors.postgresPort = 'Porta inválida (1024-65535)';
  }
  
  if (profile.awsRegion && !validators.awsRegion(profile.awsRegion)) {
    errors.awsRegion = 'Região inválida (ex: us-east-1)';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors
  };
}

/**
 * Valida campo individual
 */
export function validateField(field, value) {
  const validatorMap = {
    name: 'required',
    email: 'email',
    githubUsername: 'githubUsername',
    postgresPort: 'port',
    neo4jPort: 'port',
    redisPort: 'port',
    awsRegion: 'awsRegion',
    projectsPath: 'windowsPath',
    wslProjectsPath: 'unixPath',
  };

  const validatorName = validatorMap[field];
  if (!validatorName) return { isValid: true };

  const validator = validators[validatorName];
  return {
    isValid: !value || validator(value),
    error: !value || validator(value) ? null : `${field} inválido`
  };
}
```
```

### 3.5 Criar Export/Import de Perfis

```
## Tarefa: Sistema de backup/restore de perfis

### Arquivo: src/utils/exportImport.js

```javascript
/**
 * Exporta perfis para arquivo JSON
 */
export function exportProfiles(profiles) {
  const data = {
    version: '6.0',
    exportedAt: new Date().toISOString(),
    app: 'windows-dev-setup',
    profiles: profiles.map(p => ({
      ...p,
      // Sanitizar dados sensíveis se necessário
    }))
  };

  const json = JSON.stringify(data, null, 2);
  const blob = new Blob([json], { type: 'application/json' });
  const url = URL.createObjectURL(blob);

  const link = document.createElement('a');
  link.href = url;
  link.download = `wds-profiles-${Date.now()}.json`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  
  URL.revokeObjectURL(url);
  
  return { success: true, filename: link.download };
}

/**
 * Importa perfis de arquivo JSON
 */
export async function importProfiles(file) {
  return new Promise((resolve, reject) => {
    if (!file || file.type !== 'application/json') {
      reject({ success: false, error: 'Arquivo deve ser JSON' });
      return;
    }

    const reader = new FileReader();

    reader.onload = (e) => {
      try {
        const data = JSON.parse(e.target.result);

        // Validar estrutura
        if (!data.version || !data.profiles || !Array.isArray(data.profiles)) {
          throw new Error('Formato de arquivo inválido');
        }

        // Validar cada perfil
        const validProfiles = data.profiles.filter(p => 
          p && typeof p === 'object' && p.id && p.name && p.type
        );

        if (validProfiles.length === 0) {
          throw new Error('Nenhum perfil válido encontrado');
        }

        resolve({
          success: true,
          profiles: validProfiles,
          version: data.version,
          exportedAt: data.exportedAt
        });
      } catch (err) {
        reject({ success: false, error: err.message });
      }
    };

    reader.onerror = () => {
      reject({ success: false, error: 'Erro ao ler arquivo' });
    };

    reader.readAsText(file);
  });
}

/**
 * Merge de perfis (mantém existentes, adiciona novos)
 */
export function mergeProfiles(existing, imported) {
  const existingIds = new Set(existing.map(p => p.id));
  const newProfiles = imported.filter(p => !existingIds.has(p.id));
  
  return {
    merged: [...existing, ...newProfiles],
    added: newProfiles.length,
    skipped: imported.length - newProfiles.length
  };
}
```
```

---

## 4. Fluxos de Trabalho

### 4.1 Extrair Componente

```
1. Identificar função no App.jsx
   └── Localizar início e fim da função Phase[N]

2. Criar arquivo destino
   └── src/components/phases/Phase[N][Nome].jsx

3. Copiar código
   └── Copiar função completa

4. Ajustar imports
   └── import { ... } from '../ui';

5. Ajustar export
   └── export function Phase[N][Nome](...) { }

6. Atualizar barrel
   └── Adicionar export em phases/index.js

7. Atualizar App.jsx
   └── import { Phase[N][Nome] } from './components/phases';
   └── Remover função inline

8. Testar
   └── npm run dev
   └── Verificar funcionamento
```

### 4.2 Ordem de Execução Recomendada

```
Dia 1: Phase0Config (mais complexa)
  └── Testar exaustivamente

Dia 2: Phase1-4 (base)
  └── WindowsBase, TerminalWSL, Languages, DevTools

Dia 3: Phase5-8 (serviços)
  └── Databases, AILLMs, MCP, Cloud

Dia 4: Phase9-12 (finalização)
  └── IaC, CICD, Organization, Finalization

Dia 5: SetupContext + migração
  └── Criar context
  └── Migrar componentes para usar useSetup()
```

---

## 5. Padrões de Código

### 5.1 Componentes

```jsx
// ✅ CORRETO
import React from 'react';
import { CheckItem, CodeBlock } from '../ui';

export function PhaseX({ checkedItems, toggleItem, scripts }) {
  return (/* JSX */);
}

// ❌ ERRADO
export default function PhaseX(props) {
  const { checkedItems } = props; // Não desestruturar aqui
}
```

### 5.2 Hooks

```javascript
// ✅ CORRETO
export function useCustomHook() {
  const [state, setState] = useState(initial);
  
  const memoizedCallback = useCallback(() => {
    // lógica
  }, [dependencies]);

  return { state, memoizedCallback };
}

// ❌ ERRADO
export default useCustomHook; // Não usar default export
```

### 5.3 Imports

```javascript
// ✅ CORRETO - Barrel imports
import { Alert, CheckItem, CodeBlock } from '../ui';
import { useProfiles, useProgress } from '../../hooks';

// ❌ ERRADO - Imports individuais
import Alert from '../ui/Alert';
import CheckItem from '../ui/CheckItem';
```

---

## 6. Troubleshooting

### 6.1 Erros Comuns

| Erro | Causa | Solução |
|------|-------|---------|
| `Module not found` | Import path errado | Verificar caminho relativo |
| `X is not a function` | Export errado | Usar named export |
| `Cannot read undefined` | Props faltando | Verificar props do pai |
| `Invalid hook call` | Hook fora de componente | Mover para dentro do componente |
| `Maximum update depth` | Loop infinito | Verificar useEffect dependencies |

### 6.2 Validação

```bash
# Verificar build
npm run build

# Verificar lint
npm run lint

# Verificar se app funciona
npm run dev
```

---

## 7. Referências

### 7.1 Documentação

- React: https://react.dev
- Vite: https://vitejs.dev
- Tailwind: https://tailwindcss.com
- Testing Library: https://testing-library.com

### 7.2 Arquivos Importantes

- `CLAUDE.md` - Contexto rápido para IA
- `README.md` - Documentação do projeto
- `ROADMAP.md` - Roadmap de desenvolvimento
- `src/App.jsx` - Componente principal (fonte para extração)

---

*Documento atualizado em Janeiro/2026*
