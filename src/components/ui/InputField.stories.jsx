import { fn } from '@storybook/test';
import { InputField } from './InputField';

export default {
  title: 'UI/InputField',
  component: InputField,
  parameters: {
    layout: 'padded',
  },
  tags: ['autodocs'],
  argTypes: {
    type: {
      control: 'select',
      options: ['text', 'email', 'password', 'number'],
    },
    error: {
      control: 'boolean',
    },
    disabled: {
      control: 'boolean',
    },
  },
  args: {
    onChange: fn(),
  },
};

export const Default = {
  args: {
    label: 'Nome',
    value: '',
    placeholder: 'Digite seu nome',
  },
};

export const WithValue = {
  args: {
    label: 'Email',
    value: 'usuario@exemplo.com',
    type: 'email',
    placeholder: 'Digite seu email',
  },
};

export const WithHelperText = {
  args: {
    label: 'GitHub Username',
    value: '',
    placeholder: 'seu-username',
    helperText: 'Seu nome de usuário no GitHub (sem @)',
  },
};

export const WithError = {
  args: {
    label: 'Porta',
    value: '80',
    type: 'number',
    error: true,
    helperText: 'Porta deve estar entre 1024 e 65535',
  },
};

export const Disabled = {
  args: {
    label: 'Campo desabilitado',
    value: 'Valor fixo',
    disabled: true,
  },
};

export const Password = {
  args: {
    label: 'Senha',
    value: '',
    type: 'password',
    placeholder: '••••••••',
  },
};

export const Number = {
  args: {
    label: 'Porta PostgreSQL',
    value: '5432',
    type: 'number',
    helperText: 'Porta padrão: 5432',
  },
};
