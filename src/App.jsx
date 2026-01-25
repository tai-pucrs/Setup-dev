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
  Alert, 
  InputField, 
  TabButton, 
  ProfileBadge 
} from './components/ui';

// ========================================
// FASE 0: CONFIGURAÃ‡ÃƒO
// ========================================
function Phase0Config({ profile, updateProfile, profiles, setActiveProfileId, addProfile, deleteProfile }) {
  const [configTab, setConfigTab] = useState('identity');

  return (
    <div className="space-y-6">
      <PhaseHeader
        number={0}
        title="ConfiguraÃ§Ã£o"
        description="Configure seus perfis e credenciais"
        icon="âš™ï¸"
        completedCount={profile.name && profile.email && profile.githubUsername ? 1 : 0}
        totalCount={1}
      />

      {/* Perfis */}
      <div className="bg-white rounded-lg shadow-sm p-4 mb-4">
        <h3 className="font-semibold mb-3">ðŸ‘¤ Perfis</h3>
        <div className="flex flex-wrap gap-2 mb-3">
          {profiles.map(p => (
            <ProfileBadge
              key={p.id}
              profile={p}
              isActive={p.id === profile.id}
              onClick={() => setActiveProfileId(p.id)}
              onDelete={profiles.length > 1 ? () => deleteProfile(p.id) : null}
            />
          ))}
        </div>
        <div className="flex gap-2">
          <button onClick={() => addProfile('work')} className="text-sm px-3 py-1 bg-blue-100 text-blue-700 rounded hover:bg-blue-200">
            + Work
          </button>
          <button onClick={() => addProfile('personal')} className="text-sm px-3 py-1 bg-green-100 text-green-700 rounded hover:bg-green-200">
            + Personal
          </button>
        </div>
      </div>

      {/* Tabs de ConfiguraÃ§Ã£o */}
      <div className="bg-white rounded-lg shadow-sm overflow-hidden">
        <div className="flex flex-wrap border-b">
          {['identity', 'databases', 'aws', 'gcp', 'azure', '1password'].map(tab => (
            <TabButton key={tab} active={configTab === tab} onClick={() => setConfigTab(tab)}>
              {tab === 'identity' && 'ðŸ‘¤ Identidade'}
              {tab === 'databases' && 'ðŸ—„ï¸ Databases'}
              {tab === 'aws' && 'â˜ï¸ AWS'}
              {tab === 'gcp' && 'ðŸ”· GCP'}
              {tab === 'azure' && 'ðŸ”¶ Azure'}
              {tab === '1password' && 'ðŸ” 1Password'}
            </TabButton>
          ))}
        </div>
        
        <div className="p-4">
          {configTab === 'identity' && (
            <div className="grid md:grid-cols-2 gap-4">
              <InputField label="Nome" value={profile.name} onChange={v => updateProfile('name', v)} placeholder="Seu Nome" />
              <InputField label="Email" value={profile.email} onChange={v => updateProfile('email', v)} placeholder="email@example.com" type="email" />
              <InputField label="GitHub Username" value={profile.githubUsername} onChange={v => updateProfile('githubUsername', v)} placeholder="username" />
              <InputField label="Projects Path (Win)" value={profile.projectsPath} onChange={v => updateProfile('projectsPath', v)} placeholder="C:\Projects" />
              <InputField label="Projects Path (WSL)" value={profile.wslProjectsPath} onChange={v => updateProfile('wslProjectsPath', v)} placeholder="~/projects" />
            </div>
          )}
          
          {configTab === 'databases' && (
            <div className="grid md:grid-cols-2 gap-4">
              <InputField label="PostgreSQL User" value={profile.postgresUser} onChange={v => updateProfile('postgresUser', v)} />
              <InputField label="PostgreSQL Port" value={profile.postgresPort} onChange={v => updateProfile('postgresPort', v)} />
              <InputField label="Neo4j Port" value={profile.neo4jPort} onChange={v => updateProfile('neo4jPort', v)} />
              <InputField label="Redis Port" value={profile.redisPort} onChange={v => updateProfile('redisPort', v)} />
            </div>
          )}
          
          {configTab === 'aws' && (
            <div className="grid md:grid-cols-2 gap-4">
              <InputField label="AWS Profile" value={profile.awsProfile} onChange={v => updateProfile('awsProfile', v)} />
              <InputField label="AWS Region" value={profile.awsRegion} onChange={v => updateProfile('awsRegion', v)} />
              <InputField label="AWS Account ID" value={profile.awsAccountId} onChange={v => updateProfile('awsAccountId', v)} />
              <InputField label="AWS SSO URL" value={profile.awsSsoUrl} onChange={v => updateProfile('awsSsoUrl', v)} />
            </div>
          )}
          
          {configTab === 'gcp' && (
            <div className="grid md:grid-cols-2 gap-4">
              <InputField label="GCP Project ID" value={profile.gcpProjectId} onChange={v => updateProfile('gcpProjectId', v)} />
              <InputField label="GCP Region" value={profile.gcpRegion} onChange={v => updateProfile('gcpRegion', v)} />
              <InputField label="GCP Zone" value={profile.gcpZone} onChange={v => updateProfile('gcpZone', v)} />
              <InputField label="Config Name" value={profile.gcpConfigName} onChange={v => updateProfile('gcpConfigName', v)} />
            </div>
          )}
          
          {configTab === 'azure' && (
            <div className="grid md:grid-cols-2 gap-4">
              <InputField label="Subscription ID" value={profile.azureSubscriptionId} onChange={v => updateProfile('azureSubscriptionId', v)} />
              <InputField label="Tenant ID" value={profile.azureTenantId} onChange={v => updateProfile('azureTenantId', v)} />
              <InputField label="Region" value={profile.azureRegion} onChange={v => updateProfile('azureRegion', v)} />
            </div>
          )}
          
          {configTab === '1password' && (
            <div className="grid md:grid-cols-2 gap-4">
              <InputField label="Vault Name" value={profile.opVault} onChange={v => updateProfile('opVault', v)} helper="Nome do vault para referÃªncias op://" />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ========================================
// FASE 1: WINDOWS BASE
// ========================================
function Phase1WindowsBase({ checkedItems, toggleItem }) {
  return (
    <div className="space-y-4">
      <CheckItem
        id="win-update"
        title="Windows Update"
        description="Verifique se o Windows estÃ¡ atualizado"
        checked={checkedItems['win-update']}
        onToggle={() => toggleItem('win-update')}
        priority="essential"
        time="15min"
      >
        <Alert type="tip" title="Dica">
          Execute Settings â†’ Windows Update â†’ Check for updates
        </Alert>
      </CheckItem>

      <CheckItem
        id="win-defender"
        title="Windows Defender - ExceÃ§Ãµes"
        description="Configure exceÃ§Ãµes para pastas de desenvolvimento"
        checked={checkedItems['win-defender']}
        onToggle={() => toggleItem('win-defender')}
        priority="essential"
        time="5min"
      >
        <CodeBlock
          title="PowerShell (Admin)"
          language="powershell"
          code={`# Adicionar exceÃ§Ãµes ao Windows Defender
Add-MpPreference -ExclusionPath "C:\\Projects"
Add-MpPreference -ExclusionPath "$env:USERPROFILE\\.npm"
Add-MpPreference -ExclusionPath "$env:USERPROFILE\\.nuget"
Add-MpPreference -ExclusionProcess "node.exe"
Add-MpPreference -ExclusionProcess "python.exe"`}
        />
      </CheckItem>

      <CheckItem
        id="win-dev-mode"
        title="Modo Desenvolvedor"
        description="Ative o modo desenvolvedor do Windows"
        checked={checkedItems['win-dev-mode']}
        onToggle={() => toggleItem('win-dev-mode')}
        priority="essential"
        time="2min"
      >
        <Alert type="info" title="Caminho">
          Settings â†’ Privacy & Security â†’ For developers â†’ Developer Mode: ON
        </Alert>
      </CheckItem>

      <CheckItem
        id="win-features"
        title="Features do Windows"
        description="Habilite features necessÃ¡rias para WSL2"
        checked={checkedItems['win-features']}
        onToggle={() => toggleItem('win-features')}
        priority="essential"
        time="10min"
      >
        <CodeBlock
          title="PowerShell (Admin)"
          language="powershell"
          code={`# Habilitar features
dism.exe /online /enable-feature /featurename:Microsoft-Windows-Subsystem-Linux /all /norestart
dism.exe /online /enable-feature /featurename:VirtualMachinePlatform /all /norestart

# Reiniciar apÃ³s
Restart-Computer`}
        />
      </CheckItem>
    </div>
  );
}

// ========================================
// FASE 2: TERMINAL & WSL2
// ========================================
function Phase2TerminalWSL({ checkedItems, toggleItem, scripts }) {
  return (
    <div className="space-y-4">
      <CheckItem
        id="terminal-install"
        title="Terminal + PowerShell 7"
        description="Instale o Windows Terminal e PowerShell 7"
        checked={checkedItems['terminal-install']}
        onToggle={() => toggleItem('terminal-install')}
        priority="essential"
        time="5min"
      >
        <CodeBlock
          title="PowerShell (Admin)"
          language="powershell"
          code={`winget install Microsoft.WindowsTerminal
winget install Microsoft.PowerShell`}
        />
      </CheckItem>

      <CheckItem
        id="wsl-install"
        title="WSL2 + Ubuntu"
        description="Instale o WSL2 com Ubuntu"
        checked={checkedItems['wsl-install']}
        onToggle={() => toggleItem('wsl-install')}
        priority="essential"
        time="15min"
      >
        <CodeBlock
          title="PowerShell (Admin)"
          language="powershell"
          code={`wsl --install -d Ubuntu
wsl --set-default-version 2

# Verificar
wsl -l -v`}
        />
      </CheckItem>

      <CheckItem
        id="wsl-config"
        title=".wslconfig (Windows)"
        description="Configure recursos do WSL2"
        checked={checkedItems['wsl-config']}
        onToggle={() => toggleItem('wsl-config')}
        priority="essential"
        time="5min"
      >
        <CodeBlock
          title="%USERPROFILE%\.wslconfig"
          language="ini"
          code={scripts.wslConfigWindows}
        />
      </CheckItem>

      <CheckItem
        id="wsl-interop"
        title="wsl.conf (Linux)"
        description="Configure interop Windows/Linux"
        checked={checkedItems['wsl-interop']}
        onToggle={() => toggleItem('wsl-interop')}
        priority="essential"
        time="10min"
      >
        <CodeBlock
          title="/etc/wsl.conf"
          language="ini"
          code={scripts.wslConfigLinux}
        />
      </CheckItem>

      <CheckItem
        id="wsl-performance"
        title="Performance & Paths"
        description="Configure aliases e integraÃ§Ã£o"
        checked={checkedItems['wsl-performance']}
        onToggle={() => toggleItem('wsl-performance')}
        priority="essential"
        time="10min"
      >
        <CodeBlock
          title="~/.bashrc - Aliases"
          language="bash"
          code={scripts.bashAliases}
        />
      </CheckItem>

      <CheckItem
        id="fonts-install"
        title="Nerd Fonts + Oh My Posh"
        description="Instale fontes e tema para terminal"
        checked={checkedItems['fonts-install']}
        onToggle={() => toggleItem('fonts-install')}
        priority="recommended"
        time="10min"
      >
        <CodeBlock
          title="PowerShell"
          language="powershell"
          code={`# Instalar Oh My Posh
winget install JanDeDobbeleer.OhMyPosh

# Baixar Nerd Fonts (FiraCode recomendada)
oh-my-posh font install FiraCode`}
        />
      </CheckItem>
    </div>
  );
}

// ========================================
// FASE 3: LINGUAGENS
// ========================================
function Phase3Languages({ checkedItems, toggleItem, profile }) {
  return (
    <div className="space-y-4">
      <CheckItem
        id="node-install"
        title="Node.js (nvm)"
        description="Instale Node.js via nvm para gerenciar versÃµes"
        checked={checkedItems['node-install']}
        onToggle={() => toggleItem('node-install')}
        priority="essential"
        time="10min"
      >
        <CodeBlock
          title="WSL/Linux"
          language="bash"
          code={`# Instalar nvm
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.40.0/install.sh | bash
source ~/.bashrc

# Instalar Node.js ${profile.nodeVersion}
nvm install ${profile.nodeVersion}
nvm use ${profile.nodeVersion}
nvm alias default ${profile.nodeVersion}

# Verificar
node -v && npm -v`}
        />
      </CheckItem>

      <CheckItem
        id="python-install"
        title="Python (pyenv + uv)"
        description="Instale Python via pyenv e uv para gerenciar pacotes"
        checked={checkedItems['python-install']}
        onToggle={() => toggleItem('python-install')}
        priority="essential"
        time="15min"
      >
        <CodeBlock
          title="WSL/Linux"
          language="bash"
          code={`# DependÃªncias
sudo apt update && sudo apt install -y build-essential libssl-dev zlib1g-dev \\
  libbz2-dev libreadline-dev libsqlite3-dev curl libncursesw5-dev xz-utils \\
  tk-dev libxml2-dev libxmlsec1-dev libffi-dev liblzma-dev

# Instalar pyenv
curl https://pyenv.run | bash

# Adicionar ao .bashrc
echo 'export PYENV_ROOT="$HOME/.pyenv"' >> ~/.bashrc
echo 'command -v pyenv >/dev/null || export PATH="$PYENV_ROOT/bin:$PATH"' >> ~/.bashrc
echo 'eval "$(pyenv init -)"' >> ~/.bashrc
source ~/.bashrc

# Instalar Python ${profile.pythonVersion}
pyenv install ${profile.pythonVersion}
pyenv global ${profile.pythonVersion}

# Instalar uv (gerenciador de pacotes rÃ¡pido)
curl -LsSf https://astral.sh/uv/install.sh | sh`}
        />
      </CheckItem>

      <CheckItem
        id="rust-install"
        title="Rust"
        description="Instale Rust via rustup"
        checked={checkedItems['rust-install']}
        onToggle={() => toggleItem('rust-install')}
        priority="recommended"
        time="10min"
      >
        <CodeBlock
          title="WSL/Linux"
          language="bash"
          code={`curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh
source ~/.cargo/env
rustc --version`}
        />
      </CheckItem>

      <CheckItem
        id="go-install"
        title="Go"
        description="Instale Go (opcional)"
        checked={checkedItems['go-install']}
        onToggle={() => toggleItem('go-install')}
        priority="optional"
        time="5min"
      >
        <CodeBlock
          title="WSL/Linux"
          language="bash"
          code={`sudo apt install -y golang-go
go version`}
        />
      </CheckItem>
    </div>
  );
}

// ========================================
// FASE 4: DEV TOOLS
// ========================================
function Phase4DevTools({ checkedItems, toggleItem, scripts }) {
  return (
    <div className="space-y-4">
      <CheckItem
        id="git-config"
        title="Git Config"
        description="Configure Git globalmente"
        checked={checkedItems['git-config']}
        onToggle={() => toggleItem('git-config')}
        priority="essential"
        time="5min"
      >
        <CodeBlock title="~/.gitconfig" language="gitconfig" code={scripts.gitMultiProfile} />
      </CheckItem>

      <CheckItem
        id="git-multiprofile"
        title="Git Multi-Profile"
        description="Configure perfis diferentes por pasta"
        checked={checkedItems['git-multiprofile']}
        onToggle={() => toggleItem('git-multiprofile')}
        priority="essential"
        time="10min"
      >
        <CodeBlock title="~/.gitconfig-work" language="gitconfig" code={scripts.gitProfileWork} />
      </CheckItem>

      <CheckItem
        id="ssh-multikey"
        title="SSH Multi-Key"
        description="Configure mÃºltiplas chaves SSH"
        checked={checkedItems['ssh-multikey']}
        onToggle={() => toggleItem('ssh-multikey')}
        priority="essential"
        time="15min"
      >
        <CodeBlock title="~/.ssh/config" language="ssh" code={scripts.sshConfig} />
      </CheckItem>

      <CheckItem
        id="vscode-install"
        title="VS Code + Extensions"
        description="Instale VS Code e extensÃµes essenciais"
        checked={checkedItems['vscode-install']}
        onToggle={() => toggleItem('vscode-install')}
        priority="essential"
        time="10min"
      >
        <CodeBlock
          title="PowerShell"
          language="powershell"
          code={`winget install Microsoft.VisualStudioCode

# ExtensÃµes essenciais
code --install-extension ms-vscode-remote.remote-wsl
code --install-extension ms-python.python
code --install-extension dbaeumer.vscode-eslint
code --install-extension esbenp.prettier-vscode
code --install-extension eamodio.gitlens`}
        />
      </CheckItem>

      <CheckItem
        id="docker-install"
        title="Docker Desktop"
        description="Instale Docker Desktop com WSL2 backend"
        checked={checkedItems['docker-install']}
        onToggle={() => toggleItem('docker-install')}
        priority="essential"
        time="15min"
      >
        <CodeBlock
          title="PowerShell (Admin)"
          language="powershell"
          code={`winget install Docker.DockerDesktop

# ApÃ³s instalaÃ§Ã£o:
# Settings > Resources > WSL Integration > Enable Ubuntu`}
        />
      </CheckItem>

      <CheckItem
        id="docker-context"
        title="Docker Context"
        description="Entenda Docker contexts"
        checked={checkedItems['docker-context']}
        onToggle={() => toggleItem('docker-context')}
        priority="recommended"
        time="5min"
      >
        <CodeBlock title="Docker Context" language="bash" code={scripts.dockerContext} />
      </CheckItem>

      <CheckItem
        id="onepassword-install"
        title="1Password + CLI"
        description="Instale 1Password e CLI"
        checked={checkedItems['onepassword-install']}
        onToggle={() => toggleItem('onepassword-install')}
        priority="essential"
        time="10min"
      >
        <CodeBlock
          title="PowerShell"
          language="powershell"
          code={`winget install AgileBits.1Password
winget install AgileBits.1Password.CLI

# Verificar
op --version`}
        />
      </CheckItem>

      <CheckItem
        id="onepassword-ssh"
        title="1Password SSH Agent"
        description="Configure 1Password como SSH Agent"
        checked={checkedItems['onepassword-ssh']}
        onToggle={() => toggleItem('onepassword-ssh')}
        priority="essential"
        time="10min"
      >
        <CodeBlock title="1Password SSH WSL" language="bash" code={scripts.onePasswordSshWsl} />
      </CheckItem>
    </div>
  );
}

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
