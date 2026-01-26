import { fn } from '@storybook/test';
import { TabButton } from './TabButton';

export default {
  title: 'UI/TabButton',
  component: TabButton,
  parameters: {
    layout: 'padded',
  },
  tags: ['autodocs'],
  args: {
    onClick: fn(),
  },
  decorators: [
    (Story) => (
      <div className="flex border-b border-gray-200">
        <Story />
      </div>
    ),
  ],
};

export const Active = {
  args: {
    active: true,
    children: 'Perfil',
  },
};

export const Inactive = {
  args: {
    active: false,
    children: 'Configurações',
  },
};

export const WithIcon = {
  args: {
    active: true,
    children: '⚙️ Configurações',
  },
};

export const TabGroup = {
  render: () => (
    <div className="flex border-b border-gray-200">
      <TabButton active onClick={fn()}>Perfil</TabButton>
      <TabButton active={false} onClick={fn()}>Git</TabButton>
      <TabButton active={false} onClick={fn()}>Cloud</TabButton>
      <TabButton active={false} onClick={fn()}>AI</TabButton>
    </div>
  ),
};
