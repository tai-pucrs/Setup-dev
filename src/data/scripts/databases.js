/**
 * Scripts relacionados a Databases
 */
export function databaseScripts(p) {
  return {
    postgresInit: `# PostgreSQL via Docker
docker run -d \\
  --name dev-postgres \\
  --network ${p.dockerNetwork} \\
  -e POSTGRES_USER=${p.postgresUser} \\
  -e POSTGRES_PASSWORD=postgres \\
  -e POSTGRES_DB=devdb \\
  -p ${p.postgresPort}:5432 \\
  -v postgres_data:/var/lib/postgresql/data \\
  postgres:15-alpine

# Verificar logs
docker logs dev-postgres

# Conectar via psql
docker exec -it dev-postgres psql -U ${p.postgresUser} -d devdb`,

    neo4jSetup: `# Neo4j via Docker com plugins
docker run -d \\
  --name dev-neo4j \\
  --network ${p.dockerNetwork} \\
  -e NEO4J_AUTH=neo4j/password \\
  -e NEO4J_PLUGINS='["apoc", "graph-data-science"]' \\
  -e NEO4J_dbms_security_procedures_unrestricted=apoc.*,gds.* \\
  -p ${p.neo4jPort}:7474 \\
  -p 7687:7687 \\
  -v neo4j_data:/data \\
  neo4j:5-community

# Browser: http://localhost:${p.neo4jPort}
# Bolt: bolt://localhost:7687`,

    redisSetup: `# Redis via Docker
docker run -d \\
  --name dev-redis \\
  --network ${p.dockerNetwork} \\
  -p ${p.redisPort}:6379 \\
  -v redis_data:/data \\
  redis:7-alpine redis-server --appendonly yes

# Testar conexão
docker exec -it dev-redis redis-cli ping

# RedisInsight (GUI)
docker run -d \\
  --name redisinsight \\
  --network ${p.dockerNetwork} \\
  -p 8001:8001 \\
  redislabs/redisinsight:latest`,

    mongoSetup: `# MongoDB via Docker
docker run -d \\
  --name dev-mongodb \\
  --network ${p.dockerNetwork} \\
  -e MONGO_INITDB_ROOT_USERNAME=admin \\
  -e MONGO_INITDB_ROOT_PASSWORD=password \\
  -p 27017:27017 \\
  -v mongodb_data:/data/db \\
  mongo:7

# Mongo Express (GUI)
docker run -d \\
  --name mongo-express \\
  --network ${p.dockerNetwork} \\
  -e ME_CONFIG_MONGODB_ADMINUSERNAME=admin \\
  -e ME_CONFIG_MONGODB_ADMINPASSWORD=password \\
  -e ME_CONFIG_MONGODB_URL=mongodb://admin:password@dev-mongodb:27017/ \\
  -p 8081:8081 \\
  mongo-express`
  };
}
