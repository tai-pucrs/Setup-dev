import React from 'react';
import { CheckItem, CodeBlock } from '../ui';

export function Phase4DevTools({ checkedItems, toggleItem, scripts }) {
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
        description="Configure múltiplas chaves SSH"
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
        description="Instale VS Code e extensões essenciais"
        checked={checkedItems['vscode-install']}
        onToggle={() => toggleItem('vscode-install')}
        priority="essential"
        time="10min"
      >
        <CodeBlock
          title="PowerShell"
          language="powershell"
          code={`winget install Microsoft.VisualStudioCode

# Extensões essenciais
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

# Após instalação:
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
