/**
 * Scripts relacionados a AI & LLMs
 */
export function aiScripts(p) {
  return {
    ollamaInstall: `# Instalar Ollama
curl -fsSL https://ollama.com/install.sh | sh

# Verificar instalação
ollama --version

# Iniciar serviço
ollama serve`,

    ollamaModels: `# Baixar modelos populares

# Llama 3 (8B) - Uso geral
ollama pull llama3

# CodeLlama - Código
ollama pull codellama

# Mistral - Eficiente
ollama pull mistral

# Phi-3 - Compacto
ollama pull phi3

# Listar modelos instalados
ollama list

# Testar modelo
ollama run llama3 "Olá, como você está?"`,

    lmStudioSetup: `# LM Studio - Baixar de https://lmstudio.ai/

# Após instalar, configurar servidor local:
# 1. Abrir LM Studio
# 2. Baixar modelo (ex: TheBloke/Mistral-7B-Instruct-v0.2-GGUF)
# 3. Ir em "Local Server"
# 4. Iniciar servidor na porta ${p.lmStudioPort}

# Endpoint OpenAI-compatible:
# http://localhost:${p.lmStudioPort}/v1`,

    langchainSetup: `# Configurar ambiente LangChain

# Criar ambiente virtual
python -m venv .venv
source .venv/bin/activate

# Instalar dependências
pip install langchain langchain-community langchain-openai
pip install chromadb faiss-cpu
pip install python-dotenv

# .env para LangChain
cat > .env << 'EOF'
OPENAI_API_KEY=sk-...
OLLAMA_BASE_URL=${p.ollamaHost}
EOF`,

    jupyterSetup: `# Instalar Jupyter Lab

pip install jupyterlab ipykernel

# Registrar kernel Python
python -m ipykernel install --user --name=dev --display-name="Python (dev)"

# Instalar extensões úteis
pip install jupyterlab-lsp python-lsp-server

# Iniciar Jupyter
jupyter lab --no-browser --port=8888`,

    langfuseSetup: `# Langfuse - Observabilidade para LLMs (self-hosted)
docker run -d \\
  --name langfuse \\
  --network ${p.dockerNetwork} \\
  -e DATABASE_URL=postgresql://${p.postgresUser}:postgres@dev-postgres:5432/langfuse \\
  -e NEXTAUTH_SECRET=mysecret \\
  -e SALT=mysalt \\
  -e NEXTAUTH_URL=http://localhost:3000 \\
  -p 3000:3000 \\
  langfuse/langfuse:latest

# Acessar: http://localhost:3000`
  };
}
