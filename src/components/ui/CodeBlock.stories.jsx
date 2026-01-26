import { CodeBlock } from './CodeBlock';

export default {
  title: 'UI/CodeBlock',
  component: CodeBlock,
  parameters: {
    layout: 'padded',
  },
  tags: ['autodocs'],
  argTypes: {
    language: {
      control: 'select',
      options: ['bash', 'powershell', 'javascript', 'json', 'yaml', 'dockerfile'],
    },
  },
};

export const Bash = {
  args: {
    code: `sudo apt update && sudo apt upgrade -y
sudo apt install build-essential curl wget git`,
    language: 'bash',
    title: 'Atualizar sistema',
  },
};

export const PowerShell = {
  args: {
    code: `wsl --install
wsl --set-default-version 2`,
    language: 'powershell',
    title: 'Instalar WSL2',
  },
};

export const JavaScript = {
  args: {
    code: `const config = {
  name: 'windows-dev-setup',
  version: '6.0.0',
  features: ['WSL2', 'Docker', 'AI/LLMs']
};

export default config;`,
    language: 'javascript',
    title: 'config.js',
  },
};

export const WithoutTitle = {
  args: {
    code: 'npm install -g pnpm',
    language: 'bash',
  },
};

export const Multiline = {
  args: {
    code: `# Configurar Git
git config --global user.name "Seu Nome"
git config --global user.email "seu@email.com"
git config --global init.defaultBranch main
git config --global pull.rebase true

# Verificar configuração
git config --list`,
    language: 'bash',
    title: 'Configuração do Git',
  },
};

export const JSON = {
  args: {
    code: `{
  "name": "projeto",
  "version": "1.0.0",
  "scripts": {
    "dev": "vite",
    "build": "vite build"
  }
}`,
    language: 'json',
    title: 'package.json',
  },
};
