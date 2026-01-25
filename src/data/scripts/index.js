/**
 * Gerador de scripts dinâmicos
 * Interpola dados do perfil nos scripts
 */

// Importar scripts por categoria
import { wslScripts } from './wsl';
import { gitScripts } from './git';
import { dockerScripts } from './docker';
import { databaseScripts } from './databases';
import { cloudScripts } from './cloud';
import { aiScripts } from './ai';
import { iacScripts } from './iac';
import { cicdScripts } from './cicd';
import { organizationScripts } from './organization';
import { onepasswordScripts } from './onepassword';

/**
 * Gera todos os scripts interpolados com dados do perfil
 * 
 * @param {Object} profile - Perfil ativo com dados de configuração
 * @returns {Object} - Objeto com todos os scripts prontos para uso
 */
export function generateScripts(profile = {}) {
  // Valores padrão caso profile esteja incompleto
  const p = {
    name: profile.name || 'Developer',
    email: profile.email || 'dev@example.com',
    githubUsername: profile.githubUsername || 'username',
    projectsPath: profile.projectsPath || 'C:\\Projects',
    wslProjectsPath: profile.wslProjectsPath || '~/projects',
    postgresUser: profile.postgresUser || 'postgres',
    postgresPort: profile.postgresPort || '5432',
    neo4jPort: profile.neo4jPort || '7474',
    redisPort: profile.redisPort || '6379',
    awsProfile: profile.awsProfile || 'default',
    awsRegion: profile.awsRegion || 'us-east-1',
    gcpProjectId: profile.gcpProjectId || 'my-project',
    gcpRegion: profile.gcpRegion || 'us-central1',
    azureSubscription: profile.azureSubscription || '',
    azureRegion: profile.azureRegion || 'eastus',
    opVault: profile.opVault || 'Development',
    ollamaHost: profile.ollamaHost || 'http://localhost:11434',
    lmStudioPort: profile.lmStudioPort || '1234',
    dockerNetwork: profile.dockerNetwork || 'dev-network',
  };

  return {
    // WSL & Terminal
    ...wslScripts(p),
    
    // Git & SSH
    ...gitScripts(p),
    
    // Docker
    ...dockerScripts(p),
    
    // Databases
    ...databaseScripts(p),
    
    // Cloud CLIs
    ...cloudScripts(p),
    
    // AI & LLMs
    ...aiScripts(p),
    
    // IaC & DevOps
    ...iacScripts(p),
    
    // CI/CD
    ...cicdScripts(p),
    
    // Organization
    ...organizationScripts(p),
    
    // 1Password
    ...onepasswordScripts(p),
  };
}

export default generateScripts;
