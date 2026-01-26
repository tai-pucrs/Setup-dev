import React from 'react';
import { CheckItem, CodeBlock } from '../ui';

export function Phase9IaC({ checkedItems, toggleItem, scripts }) {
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
