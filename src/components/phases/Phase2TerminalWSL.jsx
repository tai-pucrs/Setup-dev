import React from 'react';
import { CheckItem, CodeBlock } from '../ui';

export function Phase2TerminalWSL({ checkedItems, toggleItem, scripts }) {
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
        description="Configure aliases e integração"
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
