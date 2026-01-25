import React from 'react';

/**
 * Botão de tab para navegação em abas
 * 
 * @param {Object} props
 * @param {boolean} props.active - Se a tab está ativa
 * @param {Function} props.onClick - Callback ao clicar
 * @param {React.ReactNode} props.children - Conteúdo do botão
 */
export function TabButton({ active, onClick, children }) {
  return (
    <button
      onClick={onClick}
      className={`
        px-4 py-3 text-sm font-medium transition-all
        border-b-2 -mb-px
        ${active 
          ? 'border-blue-500 text-blue-600 bg-blue-50/50' 
          : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
        }
      `}
    >
      {children}
    </button>
  );
}
