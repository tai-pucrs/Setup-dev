import React from 'react';
import { CheckItem, CodeBlock } from '../ui';

export function Phase11Organization({ checkedItems, toggleItem, scripts }) {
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
        description="Configure templates de variáveis de ambiente"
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
