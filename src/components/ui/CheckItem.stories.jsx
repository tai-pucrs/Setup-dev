import { fn } from '@storybook/test';
import { CheckItem } from './CheckItem';
import { CodeBlock } from './CodeBlock';

export default {
  title: 'UI/CheckItem',
  component: CheckItem,
  parameters: {
    layout: 'padded',
  },
  tags: ['autodocs'],
  argTypes: {
    checked: {
      control: 'boolean',
    },
  },
  args: {
    onToggle: fn(),
  },
};

export const Unchecked = {
  args: {
    id: 'item-1',
    checked: false,
    title: 'Instalar Git',
    description: 'Necessário para controle de versão',
  },
};

export const Checked = {
  args: {
    id: 'item-2',
    checked: true,
    title: 'Instalar Node.js',
    description: 'Runtime JavaScript para desenvolvimento',
  },
};

export const WithChildren = {
  args: {
    id: 'item-3',
    checked: false,
    title: 'Configurar SSH',
    description: 'Gerar e adicionar chave SSH ao GitHub',
    children: (
      <CodeBlock
        code={`ssh-keygen -t ed25519 -C "seu@email.com"
cat ~/.ssh/id_ed25519.pub`}
        language="bash"
        title="Gerar chave SSH"
      />
    ),
  },
};

export const LongDescription = {
  args: {
    id: 'item-4',
    checked: false,
    title: 'Configurar WSL2',
    description: 'O Windows Subsystem for Linux permite executar um ambiente GNU/Linux diretamente no Windows, sem a necessidade de uma máquina virtual tradicional ou configuração dual-boot.',
  },
};
