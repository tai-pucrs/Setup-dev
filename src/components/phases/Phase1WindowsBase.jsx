import React from 'react';
import { CheckItem, CodeBlock, Alert } from '../ui';

export function Phase1WindowsBase({ checkedItems, toggleItem }) {
  return (
    <div className="space-y-4">
      <CheckItem
        id="win-update"
        title="Windows Update"
        description="Verifique se o Windows está atualizado"
        checked={checkedItems['win-update']}
        onToggle={() => toggleItem('win-update')}
        priority="essential"
        time="15min"
      >
        <Alert type="tip" title="Dica">
          Execute Settings → Windows Update → Check for updates
        </Alert>
      </CheckItem>

      <CheckItem
        id="win-defender"
        title="Windows Defender - Exceções"
        description="Configure exceções para pastas de desenvolvimento"
        checked={checkedItems['win-defender']}
        onToggle={() => toggleItem('win-defender')}
        priority="essential"
        time="5min"
      >
        <CodeBlock
          title="PowerShell (Admin)"
          language="powershell"
          code={`# Adicionar exceções ao Windows Defender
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
          Settings → Privacy & Security → For developers → Developer Mode: ON
        </Alert>
      </CheckItem>

      <CheckItem
        id="win-features"
        title="Features do Windows"
        description="Habilite features necessárias para WSL2"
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

# Reiniciar após
Restart-Computer`}
        />
      </CheckItem>
    </div>
  );
}
