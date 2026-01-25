/**
 * Scripts relacionados a CI/CD
 */
export function cicdScripts(p) {
  return {
    ghCliInstall: `# Instalar GitHub CLI
curl -fsSL https://cli.github.com/packages/githubcli-archive-keyring.gpg | sudo dd of=/usr/share/keyrings/githubcli-archive-keyring.gpg
echo "deb [arch=$(dpkg --print-architecture) signed-by=/usr/share/keyrings/githubcli-archive-keyring.gpg] https://cli.github.com/packages stable main" | sudo tee /etc/apt/sources.list.d/github-cli.list > /dev/null
sudo apt update && sudo apt install gh

# Login
gh auth login

# Verificar
gh auth status`,

    githubActionsTemplate: `# .github/workflows/ci.yml

name: CI

on:
  push:
    branches: [main, develop]
  pull_request:
    branches: [main]

jobs:
  build:
    runs-on: ubuntu-latest
    
    steps:
      - uses: actions/checkout@v4
      
      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: '20'
          cache: 'npm'
      
      - name: Install dependencies
        run: npm ci
      
      - name: Run linter
        run: npm run lint
      
      - name: Run tests
        run: npm test
      
      - name: Build
        run: npm run build`,

    actInstall: `# Instalar Act (rodar GitHub Actions localmente)
curl -s https://raw.githubusercontent.com/nektos/act/master/install.sh | sudo bash

# Verificar
act --version

# Listar workflows
act -l

# Rodar workflow push
act push

# Rodar com segredos
act -s GITHUB_TOKEN="$(gh auth token)"`,

    gitlabRunnerSetup: `# Instalar GitLab Runner
curl -L "https://packages.gitlab.com/install/repositories/runner/gitlab-runner/script.deb.sh" | sudo bash
sudo apt install gitlab-runner

# Registrar runner
sudo gitlab-runner register

# Verificar
sudo gitlab-runner status`
  };
}
