import React from 'react';
import { CheckItem, CodeBlock } from '../ui';

export function Phase10CICD({ checkedItems, toggleItem, scripts }) {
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
