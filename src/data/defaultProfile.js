/**
 * Perfil padrão com todos os campos de configuração
 * Usado como template para novos perfis
 */
export const defaultProfile = {
  // Identidade
  type: 'personal',
  name: '',
  email: '',
  githubUsername: '',
  
  // Paths
  projectsPath: 'C:\\Projects',
  wslProjectsPath: '~/projects',
  
  // Languages
  nodeVersion: 'lts',
  pythonVersion: '3.12',
  
  // Databases
  postgresUser: 'postgres',
  postgresPort: '5432',
  neo4jPort: '7474',
  redisPort: '6379',
  
  // AWS
  awsProfile: 'default',
  awsRegion: 'us-east-1',
  awsAccountId: '',
  awsSsoUrl: '',
  
  // GCP
  gcpProjectId: '',
  gcpRegion: 'us-central1',
  gcpZone: 'us-central1-a',
  gcpConfigName: 'default',
  
  // Azure
  azureSubscription: '',
  azureRegion: 'eastus',
  azureSubscriptionId: '',
  azureTenantId: '',
  
  // 1Password
  opVault: 'Development',
  opAccount: '',
  
  // AI/LLM
  ollamaHost: 'http://localhost:11434',
  lmStudioPort: '1234',
  
  // Docker
  dockerNetwork: 'dev-network',
};

/**
 * Campos obrigatórios para configuração completa
 */
export const requiredFields = [
  'name',
  'email',
  'githubUsername'
];

/**
 * Agrupamento de campos por categoria (para UI)
 */
export const fieldGroups = {
  identity: ['name', 'email', 'githubUsername', 'projectsPath', 'wslProjectsPath'],
  databases: ['postgresUser', 'postgresPort', 'neo4jPort', 'redisPort'],
  aws: ['awsProfile', 'awsRegion', 'awsAccountId'],
  gcp: ['gcpProjectId', 'gcpRegion'],
  azure: ['azureSubscription', 'azureRegion'],
  onepassword: ['opVault', 'opAccount'],
  ai: ['ollamaHost', 'lmStudioPort'],
  docker: ['dockerNetwork']
};
