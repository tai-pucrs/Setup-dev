import React from 'react';
import { CheckItem, CodeBlock } from '../ui';

export function Phase8Cloud({ checkedItems, toggleItem, scripts }) {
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
        description="Configure múltiplos perfis AWS"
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
        description="Configure múltiplos projetos GCP"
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
