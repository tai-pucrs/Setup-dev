import React, { useState, useMemo } from 'react';

// Hooks
import { useProfiles } from './hooks/useProfiles';
import { useProgress } from './hooks/useProgress';

// Data
import { phases } from './data/phases';
import { generateScripts } from './data/scripts';

// UI Components
import { PhaseHeader } from './components/ui';

// Phase Components
import { 
  Phase0Config,
  Phase1WindowsBase,
  Phase2TerminalWSL,
  Phase3Languages,
  Phase4DevTools,
  Phase5Databases,
  Phase6AILLMs,
  Phase7MCP,
  Phase8Cloud,
  Phase9IaC,
  Phase10CICD,
  Phase11Organization,
  Phase12Finalization
} from './components/phases';


// ========================================
// APP PRINCIPAL
// ========================================
export default function WindowsDevSetup() {
  const [currentPhase, setCurrentPhase] = useState(0);
  
  // Hooks
  const {
    profiles,
    activeProfile,
    isConfigComplete,
    setActiveProfileId,
    updateProfile,
    addProfile,
    deleteProfile,
  } = useProfiles();

  const progress = useProgress(isConfigComplete);
  const {
    checkedItems,
    totalProgress,
    toggleItem,
    phaseProgress,
  } = progress;

  const getPhaseProgress = (phaseId) => {
    // Prefer hook-provided helper if it exists
    if (typeof progress.getPhaseProgress === 'function') {
      return progress.getPhaseProgress(phaseId);
    }

    // Fallback: derive from phaseProgress map if available
    if (phaseProgress && phaseProgress[phaseId]) {
      return phaseProgress[phaseId];
    }

    // Safe default to avoid runtime errors
    return { completed: 0, total: 0, percentage: 0 };
  };

  const totalStats = progress.totalStats || {
    completed: totalProgress?.completed ?? 0,
    total: totalProgress?.total ?? 0,
    percentage: totalProgress?.percentage ?? 0,
  };
  // Gerar scripts com perfil ativo
  const scripts = useMemo(() => generateScripts(activeProfile), [activeProfile]);

  // Renderizar fase atual
  const renderPhase = () => {
    const phaseProgress = getPhaseProgress(currentPhase);
    const phase = phases.find(p => p.id === currentPhase);

    return (
      <div>
        {currentPhase > 0 && (
          <PhaseHeader
            number={phase?.id}
            title={phase?.title}
            description={phase?.description}
            icon={phase?.icon}
            completedCount={phaseProgress.completed}
            totalCount={phaseProgress.total}
          />
        )}

        {currentPhase === 0 && (
          <Phase0Config
            profile={activeProfile}
            updateProfile={updateProfile}
            profiles={profiles}
            setActiveProfileId={setActiveProfileId}
            addProfile={addProfile}
            deleteProfile={deleteProfile}
          />
        )}
        {currentPhase === 1 && <Phase1WindowsBase checkedItems={checkedItems} toggleItem={toggleItem} />}
        {currentPhase === 2 && <Phase2TerminalWSL checkedItems={checkedItems} toggleItem={toggleItem} scripts={scripts} />}
        {currentPhase === 3 && <Phase3Languages checkedItems={checkedItems} toggleItem={toggleItem} profile={activeProfile} />}
        {currentPhase === 4 && <Phase4DevTools checkedItems={checkedItems} toggleItem={toggleItem} scripts={scripts} />}
        {currentPhase === 5 && <Phase5Databases checkedItems={checkedItems} toggleItem={toggleItem} scripts={scripts} />}
        {currentPhase === 6 && <Phase6AILLMs checkedItems={checkedItems} toggleItem={toggleItem} scripts={scripts} />}
        {currentPhase === 7 && <Phase7MCP checkedItems={checkedItems} toggleItem={toggleItem} scripts={scripts} />}
        {currentPhase === 8 && <Phase8Cloud checkedItems={checkedItems} toggleItem={toggleItem} scripts={scripts} />}
        {currentPhase === 9 && <Phase9IaC checkedItems={checkedItems} toggleItem={toggleItem} scripts={scripts} />}
        {currentPhase === 10 && <Phase10CICD checkedItems={checkedItems} toggleItem={toggleItem} scripts={scripts} />}
        {currentPhase === 11 && <Phase11Organization checkedItems={checkedItems} toggleItem={toggleItem} scripts={scripts} />}
        {currentPhase === 12 && <Phase12Finalization checkedItems={checkedItems} toggleItem={toggleItem} scripts={scripts} />}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 to-slate-200">
      {/* Header */}
      <header className="bg-gradient-to-r from-slate-900 to-slate-800 text-white py-6 px-4 shadow-lg">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div>
              <h1 className="text-2xl font-bold flex items-center gap-2">
                ðŸ–¥ï¸ Windows Dev Setup
              </h1>
              <p className="text-slate-300 text-sm mt-1">
                Guia completo para configurar seu ambiente de desenvolvimento
              </p>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-right">
                <div className="text-2xl font-bold text-green-400">{totalProgress.percentage}%</div>
                <div className="text-xs text-slate-400">{totalStats.completed}/{totalStats.total} itens</div>
              </div>
              <div className="w-24 bg-slate-700 rounded-full h-3 overflow-hidden">
                <div 
                  className="bg-green-500 h-full transition-all duration-500" 
                  style={{ width: `${totalProgress.percentage}%` }} 
                />
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-6xl mx-auto p-4 flex gap-6">
        {/* Sidebar */}
        <nav className="w-64 flex-shrink-0 hidden lg:block">
          <div className="bg-white rounded-xl shadow-sm p-4 sticky top-4">
            <h3 className="font-semibold text-gray-700 mb-3">ðŸ“‹ Fases</h3>
            <div className="space-y-1">
              {phases.map(phase => {
                const progress = getPhaseProgress(phase.id);
                const isComplete = progress.total > 0 && progress.completed === progress.total;
                
                return (
                  <button
                    key={phase.id}
                    onClick={() => setCurrentPhase(phase.id)}
                    className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-all flex items-center gap-2 ${
                      currentPhase === phase.id
                        ? 'bg-blue-100 text-blue-700 font-medium'
                        : 'hover:bg-gray-100 text-gray-600'
                    }`}
                  >
                    <span>{phase.icon}</span>
                    <span className="flex-1 truncate">{phase.title}</span>
                    {isComplete && <span className="text-green-500">âœ“</span>}
                  </button>
                );
              })}
            </div>
          </div>
        </nav>

        {/* Main Content */}
        <main className="flex-1 min-w-0">
          {/* Mobile Phase Selector */}
          <div className="lg:hidden mb-4">
            <select
              value={currentPhase}
              onChange={e => setCurrentPhase(Number(e.target.value))}
              className="w-full p-3 rounded-lg border border-gray-200 bg-white shadow-sm"
            >
              {phases.map(phase => (
                <option key={phase.id} value={phase.id}>
                  {phase.icon} {phase.title}
                </option>
              ))}
            </select>
          </div>

          {renderPhase()}

          {/* Navigation */}
          <div className="flex justify-between mt-6">
            <button
              onClick={() => setCurrentPhase(Math.max(0, currentPhase - 1))}
              disabled={currentPhase === 0}
              className="px-4 py-2 bg-gray-200 rounded-lg hover:bg-gray-300 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              â† Anterior
            </button>
            <button
              onClick={() => setCurrentPhase(Math.min(phases.length - 1, currentPhase + 1))}
              disabled={currentPhase === phases.length - 1}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              PrÃ³xima â†’
            </button>
          </div>
        </main>
      </div>

      {/* Footer */}
      <footer className="bg-slate-800 text-slate-400 py-4 mt-8">
        <div className="max-w-6xl mx-auto px-4 text-center text-sm">
          Windows Dev Setup v5.0 | Refatorado com â¤ï¸ | {activeProfile.name || 'Configure seu perfil'}
        </div>
      </footer>
    </div>
  );
}
