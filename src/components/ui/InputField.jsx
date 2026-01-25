import React from 'react';

/**
 * Campo de input estilizado com label e suporte a validação
 * 
 * @param {Object} props
 * @param {string} props.label - Label do campo
 * @param {string} props.value - Valor atual
 * @param {Function} props.onChange - Callback de mudança (recebe valor)
 * @param {string} props.placeholder - Placeholder
 * @param {string} props.type - Tipo do input (text, email, password, number)
 * @param {boolean} props.error - Estado de erro
 * @param {string} props.helperText - Texto de ajuda ou erro
 * @param {boolean} props.disabled - Campo desabilitado
 */
export function InputField({ 
  label, 
  value, 
  onChange, 
  placeholder = '', 
  type = 'text',
  error = false,
  helperText = '',
  disabled = false
}) {
  return (
    <div className="space-y-1">
      {label && (
        <label className="block text-sm font-medium text-gray-700">
          {label}
        </label>
      )}
      <input
        type={type}
        value={value || ''}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        disabled={disabled}
        className={`
          w-full px-3 py-2 rounded-lg border transition-colors
          focus:outline-none focus:ring-2
          disabled:bg-gray-100 disabled:cursor-not-allowed
          ${error 
            ? 'border-red-500 focus:ring-red-500 focus:border-red-500' 
            : 'border-gray-300 focus:ring-blue-500 focus:border-blue-500'
          }
        `}
      />
      {helperText && (
        <p className={`text-xs ${error ? 'text-red-500' : 'text-gray-500'}`}>
          {helperText}
        </p>
      )}
    </div>
  );
}
