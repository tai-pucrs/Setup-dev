import React, { useState, useMemo } from 'react';

// Hooks
import { useProfiles } from './hooks/useProfiles';
import { useProgress } from './hooks/useProgress';

// Data
import { phases } from './data/phases';
import { generateScripts } from './data/scripts';

// UI Components
import { 
  CodeBlock, 
  CheckItem, 
  PhaseHeader, 
  Alert 
} from './components/ui';

// Phase Components
import { 
  Phase0Config,
  Phase1WindowsBase,
  Phase2TerminalWSL,
  Phase3Languages,
  Phase4DevTools
} from './components/phases';


// ========================================
// FASE 5: DATABASES
// ========================================
function Phase5Databases({ checkedItems, toggleItem, scripts }) {
  return (
    <div className="space-y-4">
      <Alert type="tip" title="Docker Compose">
        Recomendado usar Docker Compose para gerenciar todos os databases de desenvolvimento.
      </Alert>

      <CheckItem
        id="postgres-install"
        title="PostgreSQL"
        description="Configure PostgreSQL via Docker"
        checked={checkedItems['postgres-install']}
        onToggle={() => toggleItem('postgres-install')}
        priority="essential"
        time="10min"
      >
        <CodeBlock title="docker-compose.yml" language="yaml" code={scripts.dockerCompose} />
        <CodeBlock title="init-postgres.sql" language="sql" code={scripts.postgresInit} />
      </CheckItem>

      <CheckItem
        id="neo4j-install"
        title="Neo4j"
        description="Configure Neo4j via Docker"
        checked={checkedItems['neo4j-install']}
        onToggle={() => toggleItem('neo4j-install')}
        priority="recommended"
        time="10min"
      >
        <Alert type="info" title="Neo4j">
          Neo4j estÃ¡ incluÃ­do no docker-compose.yml acima com APOC e GDS habilitados.
        </Alert>
      </CheckItem>

      <CheckItem
        id="neo4j-bootstrap"
        title="Neo4j Schema Bootstrap"
        description="Configure schema inicial para Knowledge Graph"
        checked={checkedItems['neo4j-bootstrap']}
        onToggle={() => toggleItem('neo4j-bootstrap')}
        priority="recommended"
        time="15min"
      >
        <CodeBlock title="bootstrap-neo4j.cypher" language="cypher" code={scripts.neo4jBootstrap} />
      </CheckItem>

      <CheckItem
        id="neo4j-gds"
        title="Graph Data Science"
        description="Configure GDS para analytics"
        checked={checkedItems['neo4j-gds']}
        onToggle={() => toggleItem('neo4j-gds')}
        priority="optional"
        time="10min"
      >
        <CodeBlock title="GDS Setup" language="cypher" code={scripts.neo4jGdsSetup} />
      </CheckItem>

      <CheckItem
        id="redis-install"
        title="Redis"
        description="Configure Redis via Docker"
        checked={checkedItems['redis-install']}
        onToggle={() => toggleItem('redis-install')}
        priority="recommended"
        time="5min"
      >
        <Alert type="info" title="Redis">
          Redis estÃ¡ incluÃ­do no docker-compose.yml acima.
        </Alert>
      </CheckItem>
    </div>
  );
}

// ========================================
// FASE 6: AI & LLMs
// ========================================
function Phase6AILLMs({ checkedItems, toggleItem, scripts }) {
  return (
    <div className="space-y-4">
      <Alert type="tip" title="Stack AI Local">
        Esta fase configura um ambiente completo para trabalhar com LLMs localmente.
      </Alert>

      <CheckItem
        id="ollama-install"
        title="Ollama"
        description="Runtime para modelos locais"
        checked={checkedItems['ollama-install']}
        onToggle={() => toggleItem('ollama-install')}
        priority="essential"
        time="10min"
      >
        <CodeBlock title="Ollama Setup" language="bash" code={scripts.ollamaSetup} />
      </CheckItem>

      <CheckItem
        id="lm-studio-install"
        title="LM Studio"
        description="GUI para modelos GGUF"
        checked={checkedItems['lm-studio-install']}
        onToggle={() => toggleItem('lm-studio-install')}
        priority="recommended"
        time="15min"
      >
        <CodeBlock title="LM Studio" language="powershell" code={scripts.lmStudioSetup} />
      </CheckItem>

      <CheckItem
        id="anythingllm-install"
        title="AnythingLLM"
        description="Interface unificada com RAG local"
        checked={checkedItems['anythingllm-install']}
        onToggle={() => toggleItem('anythingllm-install')}
        priority="recommended"
        time="20min"
      >
        <CodeBlock title="AnythingLLM" language="bash" code={scripts.anythingLLMSetup} />
      </CheckItem>

      <CheckItem
        id="langchain-install"
        title="LangChain (LCEL)"
        description="Framework de orquestraÃ§Ã£o de LLMs"
        checked={checkedItems['langchain-install']}
        onToggle={() => toggleItem('langchain-install')}
        priority="essential"
        time="15min"
      >
        <CodeBlock title="LangChain Setup" language="bash" code={scripts.langchainSetup} />
      </CheckItem>

      <CheckItem
        id="langfuse-install"
        title="LangFuse Self-Hosted"
        description="Observabilidade para LLMs"
        checked={checkedItems['langfuse-install']}
        onToggle={() => toggleItem('langfuse-install')}
        priority="recommended"
        time="25min"
      >
        <CodeBlock title="LangFuse" language="bash" code={scripts.langfuseSetup} />
      </CheckItem>

      <CheckItem
        id="jupyter-install"
        title="Jupyter + Kernels"
        description="Ambiente interativo para experimentos"
        checked={checkedItems['jupyter-install']}
        onToggle={() => toggleItem('jupyter-install')}
        priority="essential"
        time="15min"
      >
        <CodeBlock title="Jupyter" language="bash" code={scripts.jupyterSetup} />
      </CheckItem>

      <CheckItem
        id="ai-models"
        title="Download de Modelos"
        description="Baixe modelos recomendados"
        checked={checkedItems['ai-models']}
        onToggle={() => toggleItem('ai-models')}
        priority="recommended"
        time="15min"
      >
        <CodeBlock title="Download Models" language="bash" code={scripts.aiModelsDownload} />
      </CheckItem>
    </div>
  );
}

// ========================================
// FASE 7: MCP & AGENTES
// ========================================
function Phase7MCP({ checkedItems, toggleItem, scripts }) {
  return (
    <div className="space-y-4">
      <CheckItem
        id="claude-install"
        title="Claude Desktop"
        description="Instale Claude Desktop"
        checked={checkedItems['claude-install']}
        onToggle={() => toggleItem('claude-install')}
        priority="essential"
        time="5min"
      >
        <CodeBlock
          title="Download"
          language="text"
          code={`# Download: https://claude.ai/download
# Instalar e fazer login`}
        />
      </CheckItem>

      <CheckItem
        id="mcp-setup"
        title="MCP Servers Config"
        description="Configure Model Context Protocol servers"
        checked={checkedItems['mcp-setup']}
        onToggle={() => toggleItem('mcp-setup')}
        priority="essential"
        time="15min"
      >
        <CodeBlock title="claude_desktop_config.json" language="json" code={scripts.mcpConfig} />
      </CheckItem>
    </div>
  );
}

// ========================================
// FASE 8: CLOUD CLIs
// ========================================
function Phase8Cloud({ checkedItems, toggleItem, scripts }) {
  return (
    <div className="space-y-4">
      <CheckItem
        id="aws-cli-install"
        title="AWS CLI"
        description="Instale AWS CLI v2"
        checked={checkedItems['aws-cli-install']}
        onToggle={() => toggleItem('aws-cli-install')}
        priority="essential"
        time="5min"
      >
        <CodeBlock title="AWS CLI Install" language="bash" code={scripts.awsCliInstall} />
      </CheckItem>

      <CheckItem
        id="aws-profiles"
        title="AWS Multi-Profile"
        description="Configure mÃºltiplos perfis AWS"
        checked={checkedItems['aws-profiles']}
        onToggle={() => toggleItem('aws-profiles')}
        priority="essential"
        time="15min"
      >
        <CodeBlock title="~/.aws/config" language="ini" code={scripts.awsConfig} />
        <CodeBlock title="Credentials via 1Password" language="bash" code={scripts.awsCredentials1Password} />
      </CheckItem>

      <CheckItem
        id="gcp-cli-install"
        title="Google Cloud SDK"
        description="Instale gcloud CLI"
        checked={checkedItems['gcp-cli-install']}
        onToggle={() => toggleItem('gcp-cli-install')}
        priority="recommended"
        time="10min"
      >
        <CodeBlock title="GCP CLI Install" language="bash" code={scripts.gcpCliInstall} />
      </CheckItem>

      <CheckItem
        id="gcp-configs"
        title="GCP Multi-Config"
        description="Configure mÃºltiplos projetos GCP"
        checked={checkedItems['gcp-configs']}
        onToggle={() => toggleItem('gcp-configs')}
        priority="recommended"
        time="15min"
      >
        <CodeBlock title="GCP Config" language="bash" code={scripts.gcpConfig} />
      </CheckItem>

      <CheckItem
        id="azure-cli-install"
        title="Azure CLI"
        description="Instale Azure CLI"
        checked={checkedItems['azure-cli-install']}
        onToggle={() => toggleItem('azure-cli-install')}
        priority="recommended"
        time="10min"
      >
        <CodeBlock title="Azure CLI Install" language="bash" code={scripts.azureCliInstall} />
        <CodeBlock title="Azure Config" language="bash" code={scripts.azureConfig} />
      </CheckItem>
    </div>
  );
}

// ========================================
// FASE 9: IaC & DevOps
// ========================================
function Phase9IaC({ checkedItems, toggleItem, scripts }) {
  return (
    <div className="space-y-4">
      <CheckItem
        id="terraform-install"
        title="Terraform"
        description="Instale Terraform"
        checked={checkedItems['terraform-install']}
        onToggle={() => toggleItem('terraform-install')}
        priority="essential"
        time="5min"
      >
        <CodeBlock title="Terraform Install" language="bash" code={scripts.terraformInstall} />
      </CheckItem>

      <CheckItem
        id="terraform-multicloud"
        title="Terraform Multi-Cloud"
        description="Configure providers multi-cloud"
        checked={checkedItems['terraform-multicloud']}
        onToggle={() => toggleItem('terraform-multicloud')}
        priority="essential"
        time="15min"
      >
        <CodeBlock title="providers.tf + variables.tf" language="hcl" code={scripts.terraformMultiCloud} />
      </CheckItem>

      <CheckItem
        id="kubectl-install"
        title="kubectl + k9s + Helm"
        description="Instale ferramentas Kubernetes"
        checked={checkedItems['kubectl-install']}
        onToggle={() => toggleItem('kubectl-install')}
        priority="recommended"
        time="10min"
      >
        <CodeBlock title="K8s Tools Install" language="bash" code={scripts.kubectlInstall} />
        <CodeBlock title="~/.kube/config" language="yaml" code={scripts.kubeConfig} />
      </CheckItem>
    </div>
  );
}

// ========================================
// FASE 10: CI/CD
// ========================================
function Phase10CICD({ checkedItems, toggleItem, scripts }) {
  return (
    <div className="space-y-4">
      <CheckItem
        id="github-actions"
        title="GitHub Actions"
        description="Configure workflows GitHub Actions"
        checked={checkedItems['github-actions']}
        onToggle={() => toggleItem('github-actions')}
        priority="essential"
        time="20min"
      >
        <CodeBlock title="CI Node.js" language="yaml" code={scripts.githubActionsNode} />
        <CodeBlock title="CI Python" language="yaml" code={scripts.githubActionsPython} />
        <CodeBlock title="Terraform" language="yaml" code={scripts.githubActionsTerraform} />
      </CheckItem>

      <CheckItem
        id="gitlab-ci"
        title="GitLab CI"
        description="Configure .gitlab-ci.yml"
        checked={checkedItems['gitlab-ci']}
        onToggle={() => toggleItem('gitlab-ci')}
        priority="recommended"
        time="15min"
      >
        <CodeBlock title=".gitlab-ci.yml" language="yaml" code={scripts.gitlabCi} />
      </CheckItem>

      <CheckItem
        id="azure-pipelines"
        title="Azure Pipelines"
        description="Configure azure-pipelines.yml"
        checked={checkedItems['azure-pipelines']}
        onToggle={() => toggleItem('azure-pipelines')}
        priority="optional"
        time="15min"
      >
        <CodeBlock title="azure-pipelines.yml" language="yaml" code={scripts.azurePipelines} />
      </CheckItem>
    </div>
  );
}

// ========================================
// FASE 11: ORGANIZAÃ‡ÃƒO
// ========================================
function Phase11Organization({ checkedItems, toggleItem, scripts }) {
  return (
    <div className="space-y-4">
      <CheckItem
        id="folder-structure"
        title="Estrutura de Pastas"
        description="Organize suas pastas de projetos"
        checked={checkedItems['folder-structure']}
        onToggle={() => toggleItem('folder-structure')}
        priority="essential"
        time="10min"
      >
        <CodeBlock title="Criar Estrutura" language="bash" code={scripts.folderStructure} />
      </CheckItem>

      <CheckItem
        id="env-templates"
        title=".env.tpl com 1Password"
        description="Configure templates de variÃ¡veis de ambiente"
        checked={checkedItems['env-templates']}
        onToggle={() => toggleItem('env-templates')}
        priority="essential"
        time="10min"
      >
        <CodeBlock title=".env.tpl" language="env" code={scripts.envTemplate1Password} />
      </CheckItem>
    </div>
  );
}

// ========================================
// FASE 12: FINALIZAÃ‡ÃƒO
// ========================================
function Phase12Finalization({ checkedItems, toggleItem, scripts }) {
  return (
    <div className="space-y-4">
      <CheckItem
        id="backup-config"
        title="Backup"
        description="FaÃ§a backup das suas configuraÃ§Ãµes"
        checked={checkedItems['backup-config']}
        onToggle={() => toggleItem('backup-config')}
        priority="essential"
        time="15min"
      >
        <CodeBlock title="backup-config.sh" language="bash" code={scripts.backupConfig} />
      </CheckItem>

      <CheckItem
        id="verify-setup"
        title="Verificar Setup"
        description="Execute verificaÃ§Ã£o completa"
        checked={checkedItems['verify-setup']}
        onToggle={() => toggleItem('verify-setup')}
        priority="essential"
        time="10min"
      >
        <CodeBlock title="verify-setup.sh" language="bash" code={scripts.verifySetup} />
      </CheckItem>
    </div>
  );
}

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
                <div className="text-2xl font-bold text-green-400">{totalProgress}%</div>
                <div className="text-xs text-slate-400">{totalStats.completed}/{totalStats.total} itens</div>
              </div>
              <div className="w-24 bg-slate-700 rounded-full h-3 overflow-hidden">
                <div 
                  className="bg-green-500 h-full transition-all duration-500" 
                  style={{ width: `${totalProgress}%` }} 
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
