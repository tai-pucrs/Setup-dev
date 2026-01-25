import { useState, useCallback, useMemo } from 'react';
import { useLocalStorage } from './useLocalStorage';
import { defaultProfile } from '../data/defaultProfile';

/**
 * Hook para gerenciamento de perfis de configuração
 * Suporta múltiplos perfis (work, personal, freelance)
 * 
 * @returns {Object} API de gerenciamento de perfis
 */
export function useProfiles() {
  // Gera ID único para novos perfis
  const generateId = () => `profile-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;

  // Estado persistido
  const [profiles, setProfiles] = useLocalStorage('wds-profiles', [
    { ...defaultProfile, id: generateId() }
  ]);
  const [activeProfileId, setActiveProfileId] = useLocalStorage('wds-active-profile', profiles[0]?.id);

  // Perfil ativo
  const activeProfile = useMemo(() => {
    return profiles.find(p => p.id === activeProfileId) || profiles[0];
  }, [profiles, activeProfileId]);

  // Adicionar novo perfil
  const addProfile = useCallback((type = 'personal') => {
    const newProfile = {
      ...defaultProfile,
      id: generateId(),
      type,
      name: type === 'work' ? 'Trabalho' : type === 'freelance' ? 'Freelance' : 'Pessoal'
    };
    setProfiles(prev => [...prev, newProfile]);
    setActiveProfileId(newProfile.id);
  }, [setProfiles, setActiveProfileId]);

  // Deletar perfil (não permite deletar o último)
  const deleteProfile = useCallback((id) => {
    if (profiles.length <= 1) return;
    
    setProfiles(prev => prev.filter(p => p.id !== id));
    
    // Se deletou o ativo, seleciona o primeiro
    if (id === activeProfileId) {
      const remaining = profiles.filter(p => p.id !== id);
      setActiveProfileId(remaining[0]?.id);
    }
  }, [profiles, activeProfileId, setProfiles, setActiveProfileId]);

  // Atualizar campo do perfil ativo
  const updateProfile = useCallback((field, value) => {
    setProfiles(prev => prev.map(p => 
      p.id === activeProfileId 
        ? { ...p, [field]: value }
        : p
    ));
  }, [activeProfileId, setProfiles]);

  // Verificar se configuração mínima está completa
  const isConfigComplete = useMemo(() => {
    if (!activeProfile) return false;
    return !!(
      activeProfile.name && 
      activeProfile.email && 
      activeProfile.githubUsername
    );
  }, [activeProfile]);

  return {
    profiles,
    activeProfile,
    activeProfileId,
    setActiveProfileId,
    addProfile,
    deleteProfile,
    updateProfile,
    isConfigComplete
  };
}
