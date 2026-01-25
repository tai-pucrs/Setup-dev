import React from 'react';

/**
 * Componente de alerta para mensagens informativas, warnings e erros
 * 
 * @param {Object} props
 * @param {'info' | 'warning' | 'error' | 'success'} props.type - Tipo do alerta
 * @param {React.ReactNode} props.children - Conteúdo do alerta
 */
export function Alert({ type = 'info', children }) {
  const styles = {
    info: 'bg-blue-50 border-blue-200 text-blue-800',
    warning: 'bg-yellow-50 border-yellow-200 text-yellow-800',
    error: 'bg-red-50 border-red-200 text-red-800',
    success: 'bg-green-50 border-green-200 text-green-800',
  };

  const icons = {
    info: 'ℹ️',
    warning: '⚠️',
    error: '❌',
    success: '✅',
  };

  return (
    <div className={`p-4 rounded-lg border ${styles[type]} mb-4`}>
      <div className="flex items-start gap-2">
        <span className="text-lg">{icons[type]}</span>
        <div className="flex-1 text-sm">{children}</div>
      </div>
    </div>
  );
}
