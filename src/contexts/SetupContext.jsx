import React, { createContext, useContext, useMemo } from 'react';
import { useProfiles } from '../hooks/useProfiles';
import { useProgress } from '../hooks/useProgress';
import { generateScripts } from '../data/scripts';

const SetupContext = createContext(null);

export function SetupProvider({ children }) {
  // Hooks de estado
  const {
    profiles,
    activeProfile,
    activeProfileId,
    setActiveProfileId,
    addProfile,
    deleteProfile,
    updateProfile,
    isConfigComplete
  } = useProfiles();

  const {
    checkedItems,
    toggleItem,
    currentPhase,
    setCurrentPhase,
    phaseProgress,
    completedPhases,
    totalProgress,
    resetProgress
  } = useProgress(isConfigComplete);

  // Scripts memoizados
  const scripts = useMemo(
    () => generateScripts(activeProfile),
    [activeProfile]
  );

  // Valor do context
  const value = useMemo(() => ({
    // Profiles
    profiles,
    activeProfile,
    activeProfileId,
    setActiveProfileId,
    addProfile,
    deleteProfile,
    updateProfile,
    isConfigComplete,
    
    // Progress
    checkedItems,
    toggleItem,
    currentPhase,
    setCurrentPhase,
    phaseProgress,
    completedPhases,
    totalProgress,
    resetProgress,
    
    // Scripts
    scripts
  }), [
    profiles, activeProfile, activeProfileId, isConfigComplete,
    checkedItems, currentPhase, phaseProgress, completedPhases, totalProgress,
    scripts,
    setActiveProfileId, addProfile, deleteProfile, updateProfile,
    toggleItem, setCurrentPhase, resetProgress
  ]);

  return (
    <SetupContext.Provider value={value}>
      {children}
    </SetupContext.Provider>
  );
}

export function useSetup() {
  const context = useContext(SetupContext);
  if (!context) {
    throw new Error('useSetup deve ser usado dentro de SetupProvider');
  }
  return context;
}
