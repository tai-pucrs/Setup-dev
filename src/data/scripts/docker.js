/**
 * Scripts relacionados a Docker
 */
export function dockerScripts(p) {
  return {
    dockerInstall: `# Instalar Docker Desktop (Windows)
# Baixar de: https://www.docker.com/products/docker-desktop

# Via WinGet
winget install Docker.DockerDesktop

# Configurar WSL2 como backend (Settings > General > Use WSL 2 based engine)`,

    dockerNetwork: `# Criar rede Docker para desenvolvimento
docker network create ${p.dockerNetwork}

# Listar redes
docker network ls

# Inspecionar rede
docker network inspect ${p.dockerNetwork}`,

    dockerCompose: `# docker-compose.yml base para desenvolvimento

version: '3.8'

services:
  postgres:
    image: postgres:15-alpine
    container_name: dev-postgres
    environment:
      POSTGRES_USER: ${p.postgresUser}
      POSTGRES_PASSWORD: \${POSTGRES_PASSWORD:-postgres}
      POSTGRES_DB: devdb
    ports:
      - "${p.postgresPort}:5432"
    volumes:
      - postgres_data:/var/lib/postgresql/data
    networks:
      - ${p.dockerNetwork}

  redis:
    image: redis:7-alpine
    container_name: dev-redis
    ports:
      - "${p.redisPort}:6379"
    volumes:
      - redis_data:/data
    networks:
      - ${p.dockerNetwork}

volumes:
  postgres_data:
  redis_data:

networks:
  ${p.dockerNetwork}:
    external: true`,

    dockerCleanup: `# Limpar recursos Docker não utilizados

# Remover containers parados
docker container prune -f

# Remover imagens não utilizadas
docker image prune -a -f

# Remover volumes não utilizados
docker volume prune -f

# Remover tudo não utilizado
docker system prune -a -f --volumes

# Ver uso de disco
docker system df`
  };
}
