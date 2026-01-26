import React from 'react';
import { CheckItem, CodeBlock, Alert } from '../ui';

export function Phase5Databases({ checkedItems, toggleItem, scripts }) {
  return (
    <div className="space-y-4">
      <Alert type="tip" title="Docker Compose">
        Recomendado usar Docker Compose para gerenciar todos os databases de desenvolvimento.
      </Alert>

      <CheckItem
        id="postgres-install"
        title="PostgreSQL"
        description="Configure PostgreSQL via Docker"
        checked={checkedItems['postgres-install']}
        onToggle={() => toggleItem('postgres-install')}
        priority="essential"
        time="10min"
      >
        <CodeBlock title="docker-compose.yml" language="yaml" code={scripts.dockerCompose} />
        <CodeBlock title="init-postgres.sql" language="sql" code={scripts.postgresInit} />
      </CheckItem>

      <CheckItem
        id="neo4j-install"
        title="Neo4j"
        description="Configure Neo4j via Docker"
        checked={checkedItems['neo4j-install']}
        onToggle={() => toggleItem('neo4j-install')}
        priority="recommended"
        time="10min"
      >
        <Alert type="info" title="Neo4j">
          Neo4j está incluído no docker-compose.yml acima com APOC e GDS habilitados.
        </Alert>
      </CheckItem>

      <CheckItem
        id="neo4j-bootstrap"
        title="Neo4j Schema Bootstrap"
        description="Configure schema inicial para Knowledge Graph"
        checked={checkedItems['neo4j-bootstrap']}
        onToggle={() => toggleItem('neo4j-bootstrap')}
        priority="recommended"
        time="15min"
      >
        <CodeBlock title="bootstrap-neo4j.cypher" language="cypher" code={scripts.neo4jBootstrap} />
      </CheckItem>

      <CheckItem
        id="neo4j-gds"
        title="Graph Data Science"
        description="Configure GDS para analytics"
        checked={checkedItems['neo4j-gds']}
        onToggle={() => toggleItem('neo4j-gds')}
        priority="optional"
        time="10min"
      >
        <CodeBlock title="GDS Setup" language="cypher" code={scripts.neo4jGdsSetup} />
      </CheckItem>

      <CheckItem
        id="redis-install"
        title="Redis"
        description="Configure Redis via Docker"
        checked={checkedItems['redis-install']}
        onToggle={() => toggleItem('redis-install')}
        priority="recommended"
        time="5min"
      >
        <Alert type="info" title="Redis">
          Redis está incluído no docker-compose.yml acima.
        </Alert>
      </CheckItem>
    </div>
  );
}
