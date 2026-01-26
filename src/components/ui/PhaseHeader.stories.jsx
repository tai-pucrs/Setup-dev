import { PhaseHeader } from './PhaseHeader';

export default {
  title: 'UI/PhaseHeader',
  component: PhaseHeader,
  parameters: {
    layout: 'padded',
  },
  tags: ['autodocs'],
};

export const NotStarted = {
  args: {
    number: 1,
    title: 'Base Windows',
    description: 'Configurações essenciais do Windows para desenvolvimento',
    icon: '🪟',
    completedCount: 0,
    totalCount: 5,
  },
};

export const InProgress = {
  args: {
    number: 2,
    title: 'Terminal & WSL',
    description: 'Configurar WSL2 e terminal moderno',
    icon: '🐧',
    completedCount: 3,
    totalCount: 8,
  },
};

export const Complete = {
  args: {
    number: 3,
    title: 'Linguagens',
    description: 'Instalar runtimes e linguagens de programação',
    icon: '💻',
    completedCount: 6,
    totalCount: 6,
  },
};

export const NoProgress = {
  args: {
    number: 0,
    title: 'Configuração',
    description: 'Configure suas preferências antes de começar',
    icon: '⚙️',
    completedCount: 0,
    totalCount: 0,
  },
};

export const Phase5Databases = {
  args: {
    number: 5,
    title: 'Databases',
    description: 'PostgreSQL, Redis, MongoDB e outras bases de dados',
    icon: '🗄️',
    completedCount: 2,
    totalCount: 5,
  },
};

export const Phase6AI = {
  args: {
    number: 6,
    title: 'AI & LLMs',
    description: 'Configurar ferramentas de IA e LLMs locais',
    icon: '🤖',
    completedCount: 4,
    totalCount: 4,
  },
};
