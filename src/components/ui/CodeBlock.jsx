import React, { useState } from 'react';

/**
 * Bloco de código com syntax highlighting e botão de copiar
 * 
 * @param {Object} props
 * @param {string} props.code - Código a ser exibido
 * @param {string} props.language - Linguagem para syntax highlighting
 * @param {string} props.title - Título opcional do bloco
 */
export function CodeBlock({ code, language = 'bash', title = '' }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Falha ao copiar:', err);
    }
  };

  return (
    <div className="rounded-lg overflow-hidden border border-gray-200 bg-gray-900">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-2 bg-gray-800 border-b border-gray-700">
        <div className="flex items-center gap-2">
          <span className="text-xs text-gray-400 uppercase tracking-wide">
            {language}
          </span>
          {title && (
            <>
              <span className="text-gray-600">•</span>
              <span className="text-sm text-gray-300">{title}</span>
            </>
          )}
        </div>
        <button
          onClick={handleCopy}
          className={`px-3 py-1 text-xs rounded transition-all ${
            copied 
              ? 'bg-green-600 text-white' 
              : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
          }`}
        >
          {copied ? '✓ Copiado!' : '📋 Copiar'}
        </button>
      </div>
      
      {/* Code */}
      <pre className="p-4 overflow-x-auto text-sm">
        <code className="text-gray-100 font-mono whitespace-pre-wrap break-words">
          {code}
        </code>
      </pre>
    </div>
  );
}
