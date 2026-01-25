import React from 'react';

/**
 * Item de checklist com checkbox, título, descrição e conteúdo expansível
 * 
 * @param {Object} props
 * @param {string} props.id - ID único do item
 * @param {boolean} props.checked - Estado do checkbox
 * @param {Function} props.onToggle - Callback ao alternar (recebe id)
 * @param {string} props.title - Título do item
 * @param {string} props.description - Descrição breve
 * @param {React.ReactNode} props.children - Conteúdo expandido (scripts, comandos)
 */
export function CheckItem({ id, checked, onToggle, title, description, children }) {
  return (
    <div className={`bg-white rounded-lg shadow-sm border-l-4 transition-all ${
      checked ? 'border-green-500 bg-green-50/30' : 'border-gray-200'
    }`}>
      <div className="p-4">
        <div className="flex items-start gap-3">
          <input
            type="checkbox"
            id={id}
            checked={checked}
            onChange={() => onToggle(id)}
            className="mt-1 h-5 w-5 rounded border-gray-300 text-blue-600 
                       focus:ring-blue-500 cursor-pointer"
          />
          <div className="flex-1">
            <label 
              htmlFor={id} 
              className="font-medium text-gray-900 cursor-pointer hover:text-blue-600"
            >
              {title}
            </label>
            {description && (
              <p className="text-sm text-gray-600 mt-1">{description}</p>
            )}
          </div>
          {checked && (
            <span className="text-green-500 text-xl">✓</span>
          )}
        </div>
        
        {children && (
          <div className="mt-4 ml-8 space-y-3">
            {children}
          </div>
        )}
      </div>
    </div>
  );
}
