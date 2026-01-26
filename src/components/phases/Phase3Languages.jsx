import React from 'react';
import { CheckItem, CodeBlock } from '../ui';

export function Phase3Languages({ checkedItems, toggleItem, profile }) {
  return (
    <div className="space-y-4">
      <CheckItem
        id="node-install"
        title="Node.js (nvm)"
        description="Instale Node.js via nvm para gerenciar versões"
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
          code={`# Dependências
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

# Instalar uv (gerenciador de pacotes rápido)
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
