import React from 'react';

/**
 * Badge de perfil com indicador de tipo e ações
 * 
 * @param {Object} props
 * @param {Object} props.profile - Dados do perfil
 * @param {boolean} props.isActive - Se é o perfil ativo
 * @param {Function} props.onClick - Callback ao clicar
 * @param {Function} props.onDelete - Callback para deletar (opcional)
 */
export function ProfileBadge({ profile, isActive, onClick, onDelete }) {
  const typeStyles = {
    work: {
      bg: isActive ? 'bg-blue-500' : 'bg-blue-100',
      text: isActive ? 'text-white' : 'text-blue-700',
      icon: '💼'
    },
    personal: {
      bg: isActive ? 'bg-green-500' : 'bg-green-100',
      text: isActive ? 'text-white' : 'text-green-700',
      icon: '🏠'
    },
    freelance: {
      bg: isActive ? 'bg-purple-500' : 'bg-purple-100',
      text: isActive ? 'text-white' : 'text-purple-700',
      icon: '🚀'
    }
  };

  const style = typeStyles[profile.type] || typeStyles.personal;

  return (
    <div 
      className={`
        inline-flex items-center gap-2 px-3 py-2 rounded-lg cursor-pointer
        transition-all hover:shadow-md
        ${style.bg} ${style.text}
        ${isActive ? 'ring-2 ring-offset-2 ring-blue-500' : ''}
      `}
      onClick={onClick}
    >
      <span>{style.icon}</span>
      <span className="font-medium">
        {profile.name || profile.type}
      </span>
      
      {onDelete && (
        <button
          onClick={(e) => {
            e.stopPropagation();
            onDelete();
          }}
          className={`
            ml-1 w-5 h-5 rounded-full flex items-center justify-center
            hover:bg-black/10 transition-colors text-xs
          `}
          title="Remover perfil"
        >
          ×
        </button>
      )}
    </div>
  );
}
