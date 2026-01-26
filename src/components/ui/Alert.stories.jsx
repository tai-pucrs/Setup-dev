import { Alert } from './Alert';

export default {
  title: 'UI/Alert',
  component: Alert,
  parameters: {
    layout: 'padded',
  },
  tags: ['autodocs'],
  argTypes: {
    type: {
      control: 'select',
      options: ['info', 'warning', 'error', 'success'],
    },
    children: {
      control: 'text',
    },
  },
};

export const Info = {
  args: {
    type: 'info',
    children: 'Esta é uma mensagem informativa para o usuário.',
  },
};

export const Warning = {
  args: {
    type: 'warning',
    children: 'Atenção! Verifique as configurações antes de continuar.',
  },
};

export const Error = {
  args: {
    type: 'error',
    children: 'Erro ao executar o comando. Verifique os logs.',
  },
};

export const Success = {
  args: {
    type: 'success',
    children: 'Configuração concluída com sucesso!',
  },
};

export const LongContent = {
  args: {
    type: 'info',
    children: 'Este é um alerta com conteúdo mais longo para demonstrar como o componente lida com textos maiores. O texto deve quebrar automaticamente e manter a formatação adequada dentro do container do alerta.',
  },
};
