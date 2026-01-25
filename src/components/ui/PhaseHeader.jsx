import React from 'react';

/**
 * Header de fase com número, título, descrição, ícone e progresso
 * 
 * @param {Object} props
 * @param {number} props.number - Número da fase (0-12)
 * @param {string} props.title - Título da fase
 * @param {string} props.description - Descrição breve
 * @param {string} props.icon - Emoji/ícone da fase
 * @param {number} props.completedCount - Itens completados
 * @param {number} props.totalCount - Total de itens
 */
export function PhaseHeader({ 
  number, 
  title, 
  description, 
  icon, 
  completedCount = 0, 
  totalCount = 0 
}) {
  const progress = totalCount > 0 ? (completedCount / totalCount) * 100 : 0;
  const isComplete = completedCount === totalCount && totalCount > 0;

  return (
    <div className={`rounded-xl p-6 mb-6 ${
      isComplete 
        ? 'bg-gradient-to-r from-green-500 to-emerald-600' 
        : 'bg-gradient-to-r from-blue-500 to-indigo-600'
    }`}>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="text-4xl bg-white/20 rounded-xl p-3">
            {icon}
          </div>
          <div>
            <div className="text-white/80 text-sm font-medium">
              Fase {number}
            </div>
            <h2 className="text-2xl font-bold text-white">
              {title}
            </h2>
            <p className="text-white/80 text-sm mt-1">
              {description}
            </p>
          </div>
        </div>
        
        {totalCount > 0 && (
          <div className="text-right">
            <div className="text-3xl font-bold text-white">
              {completedCount}/{totalCount}
            </div>
            <div className="text-white/80 text-sm">
              {isComplete ? '✓ Completo!' : 'itens'}
            </div>
          </div>
        )}
      </div>
      
      {/* Progress Bar */}
      {totalCount > 0 && (
        <div className="mt-4">
          <div className="h-2 bg-white/20 rounded-full overflow-hidden">
            <div 
              className="h-full bg-white rounded-full transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      )}
    </div>
  );
}
