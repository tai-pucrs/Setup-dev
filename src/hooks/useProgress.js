import { useState, useCallback, useMemo } from 'react';
import { useLocalStorage } from './useLocalStorage';
import { allItems } from '../data/items';
import { phases } from '../data/phases';

/**
 * Hook para gerenciamento de progresso das fases
 * 
 * @param {boolean} isConfigComplete - Se a configuração básica está completa
 * @returns {Object} API de gerenciamento de progresso
 */
export function useProgress(isConfigComplete = false) {
  // Estado persistido
  const [checkedItems, setCheckedItems] = useLocalStorage('wds-checked-items', {});
  const [currentPhase, setCurrentPhase] = useState(0);

  // Toggle de item
  const toggleItem = useCallback((itemId) => {
    setCheckedItems(prev => ({
      ...prev,
      [itemId]: !prev[itemId]
    }));
  }, [setCheckedItems]);

  // Calcular progresso por fase
  const phaseProgress = useMemo(() => {
    const progress = {};
    
    phases.forEach((phase, index) => {
      const phaseItems = Object.entries(allItems)
        .filter(([_, item]) => item.phase === index)
        .map(([id]) => id);
      
      const completed = phaseItems.filter(id => checkedItems[id]).length;
      
      progress[index] = {
        total: phaseItems.length,
        completed,
        percentage: phaseItems.length > 0 
          ? Math.round((completed / phaseItems.length) * 100) 
          : 0,
        isComplete: completed === phaseItems.length && phaseItems.length > 0
      };
    });
    
    return progress;
  }, [checkedItems]);

  // Fases completadas
  const completedPhases = useMemo(() => {
    return Object.entries(phaseProgress)
      .filter(([_, p]) => p.isComplete)
      .map(([index]) => parseInt(index));
  }, [phaseProgress]);

  // Progresso total
  const totalProgress = useMemo(() => {
    const totalItems = Object.keys(allItems).length;
    const completedItems = Object.values(checkedItems).filter(Boolean).length;
    
    return {
      total: totalItems,
      completed: completedItems,
      percentage: totalItems > 0 
        ? Math.round((completedItems / totalItems) * 100) 
        : 0
    };
  }, [checkedItems]);

  // Próxima fase disponível
  const nextAvailablePhase = useMemo(() => {
    // Fase 0 sempre disponível
    if (currentPhase === 0) return isConfigComplete ? 1 : 0;
    
    // Outras fases dependem da fase 0 estar completa
    return isConfigComplete ? currentPhase : 0;
  }, [currentPhase, isConfigComplete]);

  // Reset de progresso
  const resetProgress = useCallback(() => {
    setCheckedItems({});
    setCurrentPhase(0);
  }, [setCheckedItems]);

  return {
    checkedItems,
    toggleItem,
    currentPhase,
    setCurrentPhase,
    phaseProgress,
    completedPhases,
    totalProgress,
    nextAvailablePhase,
    resetProgress
  };
}
