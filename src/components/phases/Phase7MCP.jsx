import React from 'react';
import { CheckItem, CodeBlock } from '../ui';

export function Phase7MCP({ checkedItems, toggleItem, scripts }) {
  return (
    <div className="space-y-4">
      <CheckItem
        id="claude-install"
        title="Claude Desktop"
        description="Instale Claude Desktop"
        checked={checkedItems['claude-install']}
        onToggle={() => toggleItem('claude-install')}
        priority="essential"
        time="5min"
      >
        <CodeBlock
          title="Download"
          language="text"
          code={`# Download: https://claude.ai/download
# Instalar e fazer login`}
        />
      </CheckItem>

      <CheckItem
        id="mcp-setup"
        title="MCP Servers Config"
        description="Configure Model Context Protocol servers"
        checked={checkedItems['mcp-setup']}
        onToggle={() => toggleItem('mcp-setup')}
        priority="essential"
        time="15min"
      >
        <CodeBlock title="claude_desktop_config.json" language="json" code={scripts.mcpConfig} />
      </CheckItem>
    </div>
  );
}
