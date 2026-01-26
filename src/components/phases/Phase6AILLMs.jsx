import React from 'react';
import { CheckItem, CodeBlock, Alert } from '../ui';

export function Phase6AILLMs({ checkedItems, toggleItem, scripts }) {
  return (
    <div className="space-y-4">
      <Alert type="tip" title="Stack AI Local">
        Esta fase configura um ambiente completo para trabalhar com LLMs localmente.
      </Alert>

      <CheckItem
        id="ollama-install"
        title="Ollama"
        description="Runtime para modelos locais"
        checked={checkedItems['ollama-install']}
        onToggle={() => toggleItem('ollama-install')}
        priority="essential"
        time="10min"
      >
        <CodeBlock title="Ollama Setup" language="bash" code={scripts.ollamaSetup} />
      </CheckItem>

      <CheckItem
        id="lm-studio-install"
        title="LM Studio"
        description="GUI para modelos GGUF"
        checked={checkedItems['lm-studio-install']}
        onToggle={() => toggleItem('lm-studio-install')}
        priority="recommended"
        time="15min"
      >
        <CodeBlock title="LM Studio" language="powershell" code={scripts.lmStudioSetup} />
      </CheckItem>

      <CheckItem
        id="anythingllm-install"
        title="AnythingLLM"
        description="Interface unificada com RAG local"
        checked={checkedItems['anythingllm-install']}
        onToggle={() => toggleItem('anythingllm-install')}
        priority="recommended"
        time="20min"
      >
        <CodeBlock title="AnythingLLM" language="bash" code={scripts.anythingLLMSetup} />
      </CheckItem>

      <CheckItem
        id="langchain-install"
        title="LangChain (LCEL)"
        description="Framework de orquestração de LLMs"
        checked={checkedItems['langchain-install']}
        onToggle={() => toggleItem('langchain-install')}
        priority="essential"
        time="15min"
      >
        <CodeBlock title="LangChain Setup" language="bash" code={scripts.langchainSetup} />
      </CheckItem>

      <CheckItem
        id="langfuse-install"
        title="LangFuse Self-Hosted"
        description="Observabilidade para LLMs"
        checked={checkedItems['langfuse-install']}
        onToggle={() => toggleItem('langfuse-install')}
        priority="recommended"
        time="25min"
      >
        <CodeBlock title="LangFuse" language="bash" code={scripts.langfuseSetup} />
      </CheckItem>

      <CheckItem
        id="jupyter-install"
        title="Jupyter + Kernels"
        description="Ambiente interativo para experimentos"
        checked={checkedItems['jupyter-install']}
        onToggle={() => toggleItem('jupyter-install')}
        priority="essential"
        time="15min"
      >
        <CodeBlock title="Jupyter" language="bash" code={scripts.jupyterSetup} />
      </CheckItem>

      <CheckItem
        id="ai-models"
        title="Download de Modelos"
        description="Baixe modelos recomendados"
        checked={checkedItems['ai-models']}
        onToggle={() => toggleItem('ai-models')}
        priority="recommended"
        time="15min"
      >
        <CodeBlock title="Download Models" language="bash" code={scripts.aiModelsDownload} />
      </CheckItem>
    </div>
  );
}
