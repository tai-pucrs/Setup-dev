# CLAUDE.md — Contexto para Claude Code & GitHub Copilot

> Windows Dev Setup v6 | React + Vite + Tailwind

---

## 🎯 Visão do Projeto

**Objetivo:** Guia interativo para configurar ambiente dev Windows (WSL2, Docker, Cloud, AI/LLMs)

**Stack:** React 18 | Vite 5 | Tailwind CSS 3 | localStorage

**Estado:** Refatoração em andamento - App.jsx monolítico precisa ser modularizado

---

## 📁 Estrutura Atual

```
src/
├── App.jsx              # ⚠️ 1186 linhas - PRECISA REFATORAR
├── components/
│   ├── ui/              # ✅ 7 componentes prontos
│   │   ├── Alert.jsx
│   │   ├── CheckItem.jsx
│   │   ├── CodeBlock.jsx
│   │   ├── InputField.jsx
│   │   ├── PhaseHeader.jsx
│   │   ├── ProfileBadge.jsx
│   │   ├── TabButton.jsx
│   │   └── index.js
│   └── phases/          # 🔲 CRIAR - 13 componentes Phase*
├── hooks/               # ✅ 3 hooks prontos
│   ├── useLocalStorage.js
│   ├── useProfiles.js
│   ├── useProgress.js
│   └── index.js
├── contexts/            # 🔲 CRIAR - SetupContext
├── data/                # ✅ scripts e configurações
│   ├── defaultProfile.js
│   ├── items.js
│   ├── phases.js
│   └── scripts/         # 10 módulos
└── utils/               # 🔲 CRIAR - validators, exportImport
```

---

## 📐 Convenções de Código

### Componentes

```javascript
// ✅ CORRETO: Named export + PascalCase
export function PhaseHeader({ number, title, description, icon }) {
  return (/* JSX */);
}

// ❌ ERRADO: Default export
export default PhaseHeader;
```

### Hooks

```javascript
// ✅ CORRETO: Prefixo "use" + camelCase
export function useProfiles() {
  // lógica
  return { profiles, addProfile, deleteProfile };
}
```

### Imports

```javascript
// ✅ CORRETO: Barrel imports
import { Alert, CheckItem, CodeBlock } from '../ui';
import { useProfiles, useProgress } from '../../hooks';

// ❌ ERRADO: Imports individuais
import Alert from '../ui/Alert';
```

### Props de Componentes de Fase

```javascript
// Padrão para TODAS as fases (exceto Phase0Config)
{ checkedItems, toggleItem, scripts }

// Phase0Config tem props adicionais
{ profile, updateProfile, profiles, setActiveProfileId, addProfile, deleteProfile }
```

---

## 🏗️ Tarefas Pendentes

### 🔴 Alta Prioridade

1. **Extrair Phase0Config** → `src/components/phases/Phase0Config.jsx`
   - Props: `{ profile, updateProfile, profiles, setActiveProfileId, addProfile, deleteProfile }`
   - Tem useState interno: `configTab`

2. **Extrair Phase1-12** → `src/components/phases/Phase[N][Nome].jsx`
   - Props padrão: `{ checkedItems, toggleItem, scripts }`
   - Importar de `'../ui'`

3. **Criar SetupContext** → `src/contexts/SetupContext.jsx`
   - Combina useProfiles + useProgress
   - Memoiza scripts com generateScripts(activeProfile)

### 🟡 Média Prioridade

4. **Validação de campos** → `src/utils/validators.js`
5. **Export/Import perfis** → `src/utils/exportImport.js`
6. **Testes unitários** → Vitest + Testing Library

### 🔵 Baixa Prioridade

7. Dark mode
8. Busca global (Ctrl+K)
9. Lazy loading de fases

---

## ⚡ Comandos

```bash
npm run dev        # Desenvolvimento (http://localhost:3000)
npm run build      # Build produção
npm run preview    # Preview build
npm run lint       # Linter
```

---

## 📝 Prompts para IA

### Extrair Componente de Fase

```
Extrair a função Phase[N][Nome] do App.jsx para:
src/components/phases/Phase[N][Nome].jsx

Requisitos:
- Manter props: { checkedItems, toggleItem, scripts }
- Importar componentes de '../ui'
- Named export: export function Phase[N][Nome](...)
- Atualizar barrel em phases/index.js
- Atualizar import no App.jsx
```

### Criar Context

```
Criar SetupContext em src/contexts/SetupContext.jsx:

1. Importar hooks useProfiles e useProgress
2. Importar generateScripts de data/scripts
3. Criar SetupContext com createContext
4. Criar SetupProvider que:
   - Usa useProfiles()
   - Usa useProgress(profiles.isConfigComplete)
   - Memoiza scripts = generateScripts(activeProfile)
   - Retorna Provider com value combinado
5. Criar hook useSetup() que usa useContext(SetupContext)
6. Exportar { SetupProvider, useSetup }
```

### Adicionar Validação

```
Criar src/utils/validators.js com:

1. Validadores individuais:
   - required(v) → boolean
   - email(v) → boolean
   - githubUsername(v) → boolean
   - port(v) → boolean (1024-65535)
   - awsRegion(v) → boolean (formato: us-east-1)

2. Função validateProfile(profile):
   - Valida campos obrigatórios
   - Retorna { isValid: boolean, errors: { [field]: string } }
```

---

## 🚫 Não Fazer

- ❌ Default exports para componentes
- ❌ CSS inline (usar Tailwind)
- ❌ Lógica de negócio em componentes UI
- ❌ Mutar estado diretamente
- ❌ Esquecer de atualizar barrel exports
- ❌ Imports relativos longos (usar barrels)

---

## ✅ Checklist de PR

- [ ] Código segue convenções
- [ ] Build sem erros (`npm run build`)
- [ ] Lint passa (`npm run lint`)
- [ ] Imports atualizados (barrels)
- [ ] Testes passam (quando houver)
- [ ] README atualizado se necessário

---

## 🔗 Referências

- **React Docs:** https://react.dev
- **Vite Docs:** https://vitejs.dev
- **Tailwind Docs:** https://tailwindcss.com
- **Testing Library:** https://testing-library.com
