import { fn } from '@storybook/test';
import { ProfileBadge } from './ProfileBadge';

export default {
  title: 'UI/ProfileBadge',
  component: ProfileBadge,
  parameters: {
    layout: 'padded',
  },
  tags: ['autodocs'],
  args: {
    onClick: fn(),
  },
};

export const WorkActive = {
  args: {
    profile: {
      name: 'Empresa XYZ',
      type: 'work',
    },
    isActive: true,
  },
};

export const WorkInactive = {
  args: {
    profile: {
      name: 'Empresa XYZ',
      type: 'work',
    },
    isActive: false,
  },
};

export const PersonalActive = {
  args: {
    profile: {
      name: 'Projetos Pessoais',
      type: 'personal',
    },
    isActive: true,
  },
};

export const PersonalInactive = {
  args: {
    profile: {
      name: 'Projetos Pessoais',
      type: 'personal',
    },
    isActive: false,
  },
};

export const FreelanceActive = {
  args: {
    profile: {
      name: 'Cliente ABC',
      type: 'freelance',
    },
    isActive: true,
  },
};

export const FreelanceInactive = {
  args: {
    profile: {
      name: 'Cliente ABC',
      type: 'freelance',
    },
    isActive: false,
  },
};

export const WithDelete = {
  args: {
    profile: {
      name: 'Perfil removível',
      type: 'personal',
    },
    isActive: false,
    onDelete: fn(),
  },
};

export const NoName = {
  args: {
    profile: {
      type: 'work',
    },
    isActive: false,
  },
};
