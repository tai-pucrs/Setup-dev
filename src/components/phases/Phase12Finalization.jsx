import React from 'react';
import { CheckItem, CodeBlock } from '../ui';

export function Phase12Finalization({ checkedItems, toggleItem, scripts }) {
  return (
    <div className="space-y-4">
      <CheckItem
        id="backup-config"
        title="Backup"
        description="Faça backup das suas configurações"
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
        description="Execute verificação completa"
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
