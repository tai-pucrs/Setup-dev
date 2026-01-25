/**
 * Scripts relacionados a Cloud CLIs
 */
export function cloudScripts(p) {
  return {
    awsInstall: `# Instalar AWS CLI v2
curl "https://awscli.amazonaws.com/awscli-exe-linux-x86_64.zip" -o "awscliv2.zip"
unzip awscliv2.zip
sudo ./aws/install

# Verificar instalação
aws --version`,

    awsConfigure: `# Configurar AWS CLI
aws configure --profile ${p.awsProfile}
# AWS Access Key ID: [sua-key]
# AWS Secret Access Key: [sua-secret]
# Default region name: ${p.awsRegion}
# Default output format: json

# Configurar como perfil padrão
export AWS_PROFILE=${p.awsProfile}

# Verificar identidade
aws sts get-caller-identity`,

    gcpInstall: `# Instalar Google Cloud CLI
curl https://sdk.cloud.google.com | bash

# Reiniciar shell
exec -l $SHELL

# Inicializar
gcloud init

# Login
gcloud auth login

# Configurar projeto
gcloud config set project ${p.gcpProjectId}
gcloud config set compute/region ${p.gcpRegion}`,

    azureInstall: `# Instalar Azure CLI
curl -sL https://aka.ms/InstallAzureCLIDeb | sudo bash

# Login
az login

# Configurar subscription
az account set --subscription "${p.azureSubscription}"

# Verificar
az account show`
  };
}
