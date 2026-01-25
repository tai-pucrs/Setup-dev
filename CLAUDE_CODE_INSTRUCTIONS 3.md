# 🤖 Instruções e Prompts para Claude Code — Windows Dev Setup v6

> **Documento de Referência para Desenvolvimento Ágil com IA**  
> Versão: 1.0 | Janeiro/2026

---

## 📋 Índice

1. [Contexto do Projeto](#1-contexto-do-projeto)
2. [Configuração do Claude Code](#2-configuração-do-claude-code)
3. [Regras e Convenções](#3-regras-e-convenções)
4. [Prompts por Categoria](#4-prompts-por-categoria)
5. [Fluxos de Trabalho](#5-fluxos-de-trabalho)
6. [Troubleshooting](#6-troubleshooting)
7. [Templates Reutilizáveis](#7-templates-reutilizáveis)

---

## 1. Contexto do Projeto

### 1.1 Visão Geral

**Nome:** Windows Dev Setup v6  
**Tipo:** Aplicação React SPA  
**Propósito:** Guia interativo para configurar ambiente de desenvolvimento Windows

**Stack Técnica:**
- **Frontend:** React 18 + Vite 5 + Tailwind CSS 3
- **Estado:** localStorage + Custom Hooks
- **Arquitetura:** Modular com separação de concerns

### 1.2 Estrutura Atual

```
windows-dev-setup-v6/
├── src/
│   ├── App.jsx              # 1186 linhas (monolítico - precisa refatorar)
│   ├── components/
│   │   └── ui/              # ✅ 7 componentes extraídos
│   │       ├── Alert.jsx
│   │       ├── CheckItem.jsx
│   │       ├── CodeBlock.jsx
│   │       ├── InputField.jsx
│   │       ├── PhaseHeader.jsx
│   │       ├── ProfileBadge.jsx
│   │       ├── TabButton.jsx
│   │       └── index.js
│   ├── hooks/               # ✅ 3 hooks customizados
│   │   ├── useLocalStorage.js
│   │   ├── useProfiles.js
│   │   ├── useProgress.js
│   │   └── index.js
│   └── data/                # ✅ Dados e scripts
│       ├── defaultProfile.js
│       ├── items.js
│       ├── phases.js
│       └── scripts/         # 10 módulos de scripts
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
└── postcss.config.js
```

### 1.3 Estado do Projeto

| Componente | Status | Observação |
|------------|--------|------------|
| Componentes UI | ✅ 100% | 7 arquivos extraídos |
| Hooks | ✅ 100% | 3 hooks funcionais |
| Data/Scripts | ✅ 100% | 10 módulos de scripts |
| Fases (Phase*.jsx) | ⏳ 0% | 13 fases ainda inline no App.jsx |
| Context API | ⏳ 0% | Não implementado |
| Testes | ⏳ 0% | Não implementado |

---

## 2. Configuração do Claude Code

### 2.1 CLAUDE.md (Arquivo de Contexto)

Crie um arquivo `CLAUDE.md` na raiz do projeto:

```markdown
# Contexto para Claude Code

## Projeto
Windows Dev Setup v6 - Guia interativo de configuração de ambiente

## Tech Stack
- React 18 + Vite 5
- Tailwind CSS 3
- localStorage para persistência

## Convenções de Código
- Componentes: PascalCase (Phase0Config.jsx)
- Hooks: camelCase com prefixo "use" (useProfiles.js)
- Arquivos de dados: camelCase (phases.js)
- CSS: Tailwind utility classes
- Exports: Named exports com barrel (index.js)

## Estrutura de Componentes de Fase
- Props padrão: { checkedItems, toggleItem, scripts }
- Importar de '../ui' para componentes UI
- Usar generateScripts() para scripts dinâmicos

## Comandos Úteis
- npm run dev → Inicia servidor de desenvolvimento
- npm run build → Build de produção
- npm run preview → Preview do build

## Tarefas Pendentes
1. Extrair 13 componentes Phase* para /components/phases/
2. Implementar Context API (SetupContext)
3. Adicionar validação de campos
4. Implementar export/import de perfis
```

### 2.2 Configuração de Ambiente

```bash
# Clonar e instalar
git clone <repo-url>
cd windows-dev-setup-v6
npm install

# Verificar se funciona
npm run dev
```

---

## 3. Regras e Convenções

### 3.1 Padrões de Código

```javascript
// ✅ BOM: Named exports
export function PhaseHeader({ number, title, description, icon }) { ... }

// ❌ RUIM: Default exports para componentes
export default PhaseHeader;

// ✅ BOM: Barrel export
// components/ui/index.js
export { Alert } from './Alert';
export { CheckItem } from './CheckItem';

// ✅ BOM: Props destructuring com defaults
function CodeBlock({ code, language = 'bash', title = '' }) { ... }

// ✅ BOM: Hooks customizados encapsulam lógica
function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    const stored = localStorage.getItem(key);
    return stored ? JSON.parse(stored) : initialValue;
  });
  // ...
}
```

### 3.2 Estrutura de Componentes de Fase

```jsx
// src/components/phases/Phase5Databases.jsx
import React from 'react';
import { CheckItem, CodeBlock, Alert, PhaseHeader } from '../ui';

export function Phase5Databases({ checkedItems, toggleItem, scripts }) {
  return (
    <div className="space-y-6">
      <PhaseHeader
        number={5}
        title="Databases"
        description="Configure PostgreSQL, Neo4j, Redis"
        icon="🗄️"
        completedCount={...}
        totalCount={...}
      />
      
      {/* Conteúdo da fase */}
      <CheckItem
        id="postgres"
        checked={checkedItems['postgres']}
        onToggle={toggleItem}
        title="PostgreSQL"
        description="Banco relacional"
      >
        <CodeBlock code={scripts.postgresInit} language="bash" title="Inicializar PostgreSQL" />
      </CheckItem>
      
      {/* Mais itens... */}
    </div>
  );
}
```

### 3.3 Nomenclatura

| Tipo | Padrão | Exemplo |
|------|--------|---------|
| Componente | PascalCase | `Phase0Config.jsx` |
| Hook | camelCase + use | `useProfiles.js` |
| Arquivo de dados | camelCase | `defaultProfile.js` |
| Constante | SCREAMING_SNAKE | `DEFAULT_POSTGRES_PORT` |
| Função helper | camelCase | `generateScripts()` |
| CSS class | Tailwind utilities | `bg-blue-500 p-4 rounded-lg` |

---

## 4. Prompts por Categoria

### 4.1 🏗️ Refatoração de Componentes

#### PROMPT: Extrair Componente de Fase

```markdown
## Tarefa: Extrair Phase[N][Nome] do App.jsx

### Contexto
- Arquivo fonte: src/App.jsx
- Linhas: [início]-[fim]
- Arquivo destino: src/components/phases/Phase[N][Nome].jsx

### Requisitos
1. Manter TODAS as props originais
2. Importar componentes UI de '../ui'
3. Manter qualquer useState interno
4. Exportar como named export: `export function Phase[N][Nome](...)`
5. Adicionar JSDoc com descrição

### Código da função a extrair:
\`\`\`jsx
[COLAR CÓDIGO DA FUNÇÃO]
\`\`\`

### Checklist de validação:
- [ ] Imports corretos
- [ ] Props tipadas com JSDoc
- [ ] Export nomeado
- [ ] Funcionamento idêntico ao original
```

#### PROMPT: Criar Barrel Export para Fases

```markdown
## Tarefa: Criar index.js para componentes de fase

### Arquivo: src/components/phases/index.js

### Requisitos
- Exportar todas as 13 fases
- Ordem numérica (0-12)
- Comentários por grupo funcional

### Template esperado:
\`\`\`javascript
// Configuração
export { Phase0Config } from './Phase0Config';

// Setup Base
export { Phase1WindowsBase } from './Phase1WindowsBase';
export { Phase2TerminalWSL } from './Phase2TerminalWSL';
// ... etc
\`\`\`
```

---

### 4.2 🎣 Hooks e Context

#### PROMPT: Criar SetupContext

```markdown
## Tarefa: Implementar Context API para estado global

### Arquivo: src/contexts/SetupContext.jsx

### Requisitos Funcionais
1. Combinar hooks useProfiles e useProgress
2. Centralizar geração de scripts
3. Expor API unificada para componentes

### Interface do Context
\`\`\`typescript
interface SetupContextValue {
  // Profiles
  profiles: Profile[];
  activeProfile: Profile;
  setActiveProfileId: (id: string) => void;
  updateProfile: (field: string, value: any) => void;
  addProfile: (type: 'work' | 'personal') => void;
  deleteProfile: (id: string) => void;
  isConfigComplete: boolean;
  
  // Progress
  checkedItems: Record<string, boolean>;
  toggleItem: (id: string) => void;
  currentPhase: number;
  setCurrentPhase: (phase: number) => void;
  completedPhases: number[];
  
  // Scripts (memoized)
  scripts: GeneratedScripts;
}
\`\`\`

### Implementação base:
\`\`\`jsx
import React, { createContext, useContext, useMemo } from 'react';
import { useProfiles } from '../hooks/useProfiles';
import { useProgress } from '../hooks/useProgress';
import { generateScripts } from '../data/scripts';

const SetupContext = createContext(null);

export function SetupProvider({ children }) {
  const profiles = useProfiles();
  const progress = useProgress(profiles.isConfigComplete);
  
  const scripts = useMemo(
    () => generateScripts(profiles.activeProfile),
    [profiles.activeProfile]
  );
  
  const value = useMemo(() => ({
    ...profiles,
    ...progress,
    scripts
  }), [profiles, progress, scripts]);
  
  return (
    <SetupContext.Provider value={value}>
      {children}
    </SetupContext.Provider>
  );
}

export function useSetup() {
  const context = useContext(SetupContext);
  if (!context) {
    throw new Error('useSetup must be used within SetupProvider');
  }
  return context;
}
\`\`\`

### Migração dos componentes:
Antes: `<Phase5 checkedItems={...} toggleItem={...} scripts={...} />`
Depois: Componente usa `const { checkedItems, toggleItem, scripts } = useSetup();`
```

---

### 4.3 ✨ Novas Features

#### PROMPT: Implementar Export/Import de Perfis

```markdown
## Tarefa: Sistema de backup/restore de perfis

### Arquivos a criar:
1. src/utils/exportImport.js
2. Atualização em Phase0Config.jsx

### Requisitos
1. Export gera JSON com metadados (versão, data)
2. Import valida schema antes de aplicar
3. Modal de confirmação para import (merge ou replace)
4. Tratamento de erros com feedback visual

### Funções de utilidade:
\`\`\`javascript
// src/utils/exportImport.js

export function exportProfiles(profiles) {
  const data = {
    version: '6.0',
    exportedAt: new Date().toISOString(),
    profiles: profiles.map(p => ({
      ...p,
      // Remover dados sensíveis se necessário
    }))
  };
  
  const blob = new Blob([JSON.stringify(data, null, 2)], { 
    type: 'application/json' 
  });
  const url = URL.createObjectURL(blob);
  
  const link = document.createElement('a');
  link.href = url;
  link.download = `windows-setup-profiles-${Date.now()}.json`;
  link.click();
  
  URL.revokeObjectURL(url);
}

export async function importProfiles(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    
    reader.onload = (e) => {
      try {
        const data = JSON.parse(e.target.result);
        
        // Validação de schema
        if (!data.version || !Array.isArray(data.profiles)) {
          throw new Error('Formato de arquivo inválido');
        }
        
        // Validação de cada perfil
        const validProfiles = data.profiles.filter(p => 
          p.id && p.name && p.type
        );
        
        if (validProfiles.length === 0) {
          throw new Error('Nenhum perfil válido encontrado');
        }
        
        resolve({ 
          success: true, 
          profiles: validProfiles,
          version: data.version 
        });
      } catch (err) {
        reject({ success: false, error: err.message });
      }
    };
    
    reader.onerror = () => reject({ 
      success: false, 
      error: 'Erro ao ler arquivo' 
    });
    
    reader.readAsText(file);
  });
}
\`\`\`

### UI Components necessários:
- Botão "📤 Exportar" que chama exportProfiles
- Botão "📥 Importar" com input file hidden
- Modal de confirmação com opções Merge/Replace/Cancelar
```

#### PROMPT: Implementar Validação de Campos

```markdown
## Tarefa: Validação de configuração com feedback visual

### Arquivo: src/utils/validators.js

### Validadores necessários:
\`\`\`javascript
export const validators = {
  // Básicos
  required: (v) => !!v && v.trim().length > 0,
  email: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v),
  
  // Git/GitHub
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

export function validateProfile(profile) {
  const errors = {};
  
  // Campos obrigatórios
  if (!validators.required(profile.name)) {
    errors.name = 'Nome é obrigatório';
  }
  
  if (!validators.email(profile.email)) {
    errors.email = 'Email inválido';
  }
  
  if (!validators.githubUsername(profile.githubUsername)) {
    errors.githubUsername = 'Username do GitHub inválido';
  }
  
  // Validações opcionais (só valida se preenchido)
  if (profile.postgresPort && !validators.port(profile.postgresPort)) {
    errors.postgresPort = 'Porta inválida (1024-65535)';
  }
  
  if (profile.awsRegion && !validators.awsRegion(profile.awsRegion)) {
    errors.awsRegion = 'Região AWS inválida (ex: us-east-1)';
  }
  
  return {
    isValid: Object.keys(errors).length === 0,
    errors
  };
}
\`\`\`

### Atualização do InputField:
\`\`\`jsx
// Adicionar props: error, helperText
export function InputField({ 
  label, value, onChange, placeholder, type = 'text',
  error = false, helperText = '' 
}) {
  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">
        {label}
      </label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 
          ${error ? 'border-red-500 focus:ring-red-500' : 'border-gray-300'}`}
      />
      {helperText && (
        <p className={`text-xs mt-1 ${error ? 'text-red-500' : 'text-gray-500'}`}>
          {helperText}
        </p>
      )}
    </div>
  );
}
\`\`\`
```

#### PROMPT: Implementar Dark Mode

```markdown
## Tarefa: Adicionar suporte a dark mode

### Arquivos a modificar:
1. tailwind.config.js
2. src/index.css
3. src/hooks/useDarkMode.js (novo)
4. Componentes UI (adicionar classes dark:)

### 1. Configuração Tailwind:
\`\`\`javascript
// tailwind.config.js
export default {
  darkMode: 'class', // Baseado em classe no <html>
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {},
  },
  plugins: [],
}
\`\`\`

### 2. CSS Variables:
\`\`\`css
/* src/index.css */
@tailwind base;
@tailwind components;
@tailwind utilities;

:root {
  --color-bg-primary: #f1f5f9;
  --color-bg-secondary: #ffffff;
  --color-bg-tertiary: #e2e8f0;
  --color-text-primary: #1e293b;
  --color-text-secondary: #64748b;
  --color-border: #e2e8f0;
}

.dark {
  --color-bg-primary: #0f172a;
  --color-bg-secondary: #1e293b;
  --color-bg-tertiary: #334155;
  --color-text-primary: #f1f5f9;
  --color-text-secondary: #94a3b8;
  --color-border: #334155;
}
\`\`\`

### 3. Hook useDarkMode:
\`\`\`javascript
// src/hooks/useDarkMode.js
import { useEffect } from 'react';
import { useLocalStorage } from './useLocalStorage';

export function useDarkMode() {
  const [isDark, setIsDark] = useLocalStorage('dark-mode', false);
  
  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [isDark]);
  
  const toggle = () => setIsDark(prev => !prev);
  
  return { isDark, toggle, setIsDark };
}
\`\`\`

### 4. Botão Toggle no Header:
\`\`\`jsx
function DarkModeToggle() {
  const { isDark, toggle } = useDarkMode();
  
  return (
    <button
      onClick={toggle}
      className="p-2 rounded-lg bg-gray-200 dark:bg-gray-700 
                 text-gray-800 dark:text-gray-200 
                 hover:bg-gray-300 dark:hover:bg-gray-600 
                 transition-colors"
      aria-label={isDark ? 'Ativar modo claro' : 'Ativar modo escuro'}
    >
      {isDark ? '☀️' : '🌙'}
    </button>
  );
}
\`\`\`

### 5. Migração de componentes:
Adicionar variantes dark: em todos os componentes UI:
- `bg-white` → `bg-white dark:bg-slate-800`
- `text-gray-900` → `text-gray-900 dark:text-gray-100`
- `border-gray-200` → `border-gray-200 dark:border-gray-700`
```

---

### 4.4 🧪 Testes

#### PROMPT: Configurar Vitest + Testing Library

```markdown
## Tarefa: Configurar ambiente de testes

### Instalar dependências:
\`\`\`bash
npm install -D vitest @testing-library/react @testing-library/jest-dom jsdom
\`\`\`

### Configuração Vitest:
\`\`\`javascript
// vite.config.js
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: './src/test/setup.js',
    css: true,
  },
});
\`\`\`

### Setup file:
\`\`\`javascript
// src/test/setup.js
import '@testing-library/jest-dom';
\`\`\`

### Scripts package.json:
\`\`\`json
{
  "scripts": {
    "test": "vitest",
    "test:ui": "vitest --ui",
    "test:coverage": "vitest --coverage"
  }
}
\`\`\`
```

#### PROMPT: Testes de Componentes UI

```markdown
## Tarefa: Criar testes para componentes UI

### Arquivo: src/components/ui/__tests__/CheckItem.test.jsx

### Requisitos:
1. Testar renderização correta
2. Testar interação (toggle)
3. Testar estados (checked/unchecked)
4. Testar acessibilidade

### Exemplo de teste:
\`\`\`jsx
import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { CheckItem } from '../CheckItem';

describe('CheckItem', () => {
  const defaultProps = {
    id: 'test-item',
    checked: false,
    onToggle: vi.fn(),
    title: 'Test Item',
    description: 'Test description',
  };

  it('renderiza título e descrição', () => {
    render(<CheckItem {...defaultProps} />);
    
    expect(screen.getByText('Test Item')).toBeInTheDocument();
    expect(screen.getByText('Test description')).toBeInTheDocument();
  });

  it('chama onToggle ao clicar no checkbox', () => {
    render(<CheckItem {...defaultProps} />);
    
    const checkbox = screen.getByRole('checkbox');
    fireEvent.click(checkbox);
    
    expect(defaultProps.onToggle).toHaveBeenCalledWith('test-item');
  });

  it('mostra estado checked corretamente', () => {
    render(<CheckItem {...defaultProps} checked={true} />);
    
    const checkbox = screen.getByRole('checkbox');
    expect(checkbox).toBeChecked();
  });

  it('renderiza children quando fornecidos', () => {
    render(
      <CheckItem {...defaultProps}>
        <div data-testid="child-content">Child content</div>
      </CheckItem>
    );
    
    expect(screen.getByTestId('child-content')).toBeInTheDocument();
  });
});
\`\`\`
```

#### PROMPT: Testes de Hooks

```markdown
## Tarefa: Criar testes para hooks customizados

### Arquivo: src/hooks/__tests__/useProfiles.test.js

### Requisitos:
1. Testar estado inicial
2. Testar CRUD de perfis
3. Testar persistência (mock localStorage)

### Exemplo de teste:
\`\`\`javascript
import { renderHook, act } from '@testing-library/react';
import { describe, it, expect, beforeEach, vi } from 'vitest';
import { useProfiles } from '../useProfiles';

// Mock localStorage
const localStorageMock = (() => {
  let store = {};
  return {
    getItem: vi.fn(key => store[key] || null),
    setItem: vi.fn((key, value) => { store[key] = value; }),
    removeItem: vi.fn(key => { delete store[key]; }),
    clear: vi.fn(() => { store = {}; }),
  };
})();

Object.defineProperty(window, 'localStorage', { value: localStorageMock });

describe('useProfiles', () => {
  beforeEach(() => {
    localStorageMock.clear();
    vi.clearAllMocks();
  });

  it('inicia com perfil padrão', () => {
    const { result } = renderHook(() => useProfiles());
    
    expect(result.current.profiles).toHaveLength(1);
    expect(result.current.activeProfile).toBeDefined();
    expect(result.current.activeProfile.type).toBe('personal');
  });

  it('adiciona novo perfil work', () => {
    const { result } = renderHook(() => useProfiles());
    
    act(() => {
      result.current.addProfile('work');
    });
    
    expect(result.current.profiles).toHaveLength(2);
    expect(result.current.profiles[1].type).toBe('work');
  });

  it('atualiza campo do perfil ativo', () => {
    const { result } = renderHook(() => useProfiles());
    
    act(() => {
      result.current.updateProfile('name', 'Test Name');
    });
    
    expect(result.current.activeProfile.name).toBe('Test Name');
  });

  it('deleta perfil (exceto se for o único)', () => {
    const { result } = renderHook(() => useProfiles());
    
    act(() => {
      result.current.addProfile('work');
    });
    
    const workProfileId = result.current.profiles[1].id;
    
    act(() => {
      result.current.deleteProfile(workProfileId);
    });
    
    expect(result.current.profiles).toHaveLength(1);
  });
});
\`\`\`
```

---

## 5. Fluxos de Trabalho

### 5.1 Fluxo: Refatoração de Componente

```mermaid
graph TD
    A[Identificar função no App.jsx] --> B[Analisar props e dependências]
    B --> C[Criar arquivo na pasta correta]
    C --> D[Copiar código e ajustar imports]
    D --> E[Exportar como named export]
    E --> F[Atualizar barrel export]
    F --> G[Atualizar import no App.jsx]
    G --> H[Testar funcionamento]
    H --> I{Funciona?}
    I -->|Sim| J[Commit]
    I -->|Não| K[Debug e corrigir]
    K --> H
```

### 5.2 Fluxo: Implementar Nova Feature

```
1. PLANEJAR
   └─ Definir escopo e arquivos afetados
   └─ Identificar dependências
   └─ Criar branch: git checkout -b feature/nome-feature

2. IMPLEMENTAR
   └─ Criar arquivos de utilidade primeiro
   └─ Criar/atualizar componentes
   └─ Integrar no App ou Context

3. TESTAR
   └─ Testar manualmente todas as variações
   └─ Escrever testes automatizados
   └─ Verificar em diferentes estados

4. DOCUMENTAR
   └─ Atualizar README se necessário
   └─ Adicionar comentários JSDoc
   └─ Atualizar ROADMAP

5. MERGEAR
   └─ git add -A
   └─ git commit -m "feat: descrição clara"
   └─ git push origin feature/nome-feature
   └─ Criar PR
```

### 5.3 Comandos Rápidos para Claude Code

```bash
# Verificar estrutura atual
tree src -I node_modules

# Contar linhas do App.jsx
wc -l src/App.jsx

# Buscar todos os Phase* no código
grep -n "function Phase" src/App.jsx

# Verificar imports não utilizados
npx eslint src --rule 'no-unused-vars: error'

# Executar testes
npm test

# Build de produção para verificar erros
npm run build
```

---

## 6. Troubleshooting

### 6.1 Erros Comuns

| Erro | Causa | Solução |
|------|-------|---------|
| `Module not found` | Import incorreto após refatoração | Verificar caminho relativo (`../ui` vs `./ui`) |
| `X is not a function` | Named vs default export | Usar `export function X` e `import { X }` |
| `Cannot read properties of undefined` | Props não passadas | Verificar se componente pai passa todas as props |
| `Invalid hook call` | Hook fora de componente | Garantir que hooks estão dentro de componentes funcionais |
| `Maximum update depth exceeded` | useEffect com dependência circular | Revisar array de dependências do useEffect |

### 6.2 Debugging com Claude Code

```markdown
## Prompt para Debug

### Problema
[Descrever o erro exato, incluir stack trace se houver]

### Contexto
- Arquivo: [nome do arquivo]
- Linha aproximada: [número]
- Ação que causou o erro: [descrição]

### Código relevante
\`\`\`jsx
[Colar código problemático]
\`\`\`

### O que já tentei
1. [Tentativa 1]
2. [Tentativa 2]

### Resultado esperado vs Atual
- Esperado: [comportamento correto]
- Atual: [comportamento observado]
```

---

## 7. Templates Reutilizáveis

### 7.1 Template: Novo Componente de Fase

```jsx
// src/components/phases/Phase[N][Nome].jsx
import React from 'react';
import { CheckItem, CodeBlock, Alert, PhaseHeader } from '../ui';

/**
 * Fase [N]: [Nome]
 * [Descrição breve do que a fase configura]
 * 
 * @param {Object} props
 * @param {Object} props.checkedItems - Estado dos itens marcados
 * @param {Function} props.toggleItem - Função para alternar item
 * @param {Object} props.scripts - Scripts gerados pelo generateScripts
 */
export function Phase[N][Nome]({ checkedItems, toggleItem, scripts }) {
  // Calcular progresso
  const items = ['item1', 'item2', 'item3'];
  const completedCount = items.filter(id => checkedItems[id]).length;

  return (
    <div className="space-y-6">
      <PhaseHeader
        number={[N]}
        title="[Nome da Fase]"
        description="[Descrição]"
        icon="[emoji]"
        completedCount={completedCount}
        totalCount={items.length}
      />

      {/* Item 1 */}
      <CheckItem
        id="item1"
        checked={checkedItems['item1']}
        onToggle={toggleItem}
        title="[Título do Item 1]"
        description="[Descrição do item]"
      >
        <Alert type="info">
          [Informação útil sobre este item]
        </Alert>
        <CodeBlock 
          code={scripts.scriptName} 
          language="bash" 
          title="[Título do script]" 
        />
      </CheckItem>

      {/* Mais itens... */}
    </div>
  );
}
```

### 7.2 Template: Novo Hook

```javascript
// src/hooks/use[Nome].js
import { useState, useEffect, useCallback, useMemo } from 'react';

/**
 * Hook para [descrição do propósito]
 * 
 * @param {any} initialValue - [Descrição do parâmetro]
 * @returns {Object} - [Descrição do retorno]
 * 
 * @example
 * const { value, setValue, reset } = use[Nome](initialValue);
 */
export function use[Nome](initialValue) {
  const [value, setValue] = useState(initialValue);

  // Efeitos
  useEffect(() => {
    // Setup
    return () => {
      // Cleanup
    };
  }, [/* dependências */]);

  // Callbacks memoizados
  const reset = useCallback(() => {
    setValue(initialValue);
  }, [initialValue]);

  // Valores computados memoizados
  const computed = useMemo(() => {
    // Cálculos
    return value;
  }, [value]);

  return {
    value,
    setValue,
    reset,
    computed,
  };
}
```

### 7.3 Template: Arquivo de Testes

```javascript
// src/[path]/__tests__/[Nome].test.js
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { renderHook, act } from '@testing-library/react';
import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';

// Import do componente/hook a testar
import { [Nome] } from '../[Nome]';

describe('[Nome]', () => {
  // Setup/Teardown
  beforeEach(() => {
    vi.clearAllMocks();
  });

  afterEach(() => {
    // Cleanup se necessário
  });

  // Testes de renderização
  describe('Renderização', () => {
    it('renderiza corretamente com props padrão', () => {
      render(<[Nome] />);
      expect(screen.getByText('[texto esperado]')).toBeInTheDocument();
    });

    it('renderiza estado inicial correto', () => {
      // ...
    });
  });

  // Testes de interação
  describe('Interação', () => {
    it('responde ao clique corretamente', () => {
      const handleClick = vi.fn();
      render(<[Nome] onClick={handleClick} />);
      
      fireEvent.click(screen.getByRole('button'));
      
      expect(handleClick).toHaveBeenCalledTimes(1);
    });
  });

  // Testes de edge cases
  describe('Edge Cases', () => {
    it('lida com props undefined', () => {
      expect(() => render(<[Nome] />)).not.toThrow();
    });
  });
});
```

---

## 📚 Referências Rápidas

### Links Úteis

- **React Docs:** https://react.dev
- **Vite Docs:** https://vitejs.dev
- **Tailwind Docs:** https://tailwindcss.com
- **Testing Library:** https://testing-library.com
- **Vitest:** https://vitest.dev

### Atalhos de Teclado VS Code

| Atalho | Ação |
|--------|------|
| `Ctrl+P` | Buscar arquivo |
| `Ctrl+Shift+F` | Buscar em todos os arquivos |
| `F12` | Ir para definição |
| `Alt+F12` | Peek definição |
| `Ctrl+.` | Quick fix |
| `Ctrl+Space` | Autocomplete |

---

*Documento criado para maximizar produtividade com Claude Code no projeto Windows Dev Setup v6*
