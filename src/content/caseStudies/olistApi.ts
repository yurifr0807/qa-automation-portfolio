export const olistApiCaseStudy = {
  commit: "2f488eb",
  version: "1.0.0",
  java: "17.0.16",
  springBoot: "3.2.5",
  maven: "3.9.11",
  sourceFiles: "9 classes Java",
  automatedTests: "0 arquivos de teste encontrados",
  originalState:
    "Estado original: commit 2f488eb, sem testes em src/test e sem controllers/services. mvn test falhou na compilação antes da fase de testes.",
  compilationDefect:
    "MongoConfig.mongoTemplate(...) declara throws Exception, mas a assinatura sobrescrita da versão usada de Spring Data MongoDB não declara essa exceção verificada.",
  experimentalFix:
    "Cópia isolada: remoção exclusiva de throws Exception na assinatura de mongoTemplate. Nenhum arquivo do repositório original foi alterado.",
  validationEnvironment:
    "Cópia isolada local, Java 17.0.16, Maven 3.9.11, Spring Boot 3.2.5, Hibernate Validator 8.0.1.Final, sem inicialização de Spring ou MongoDB.",
  validationTests:
    "6 testes JUnit 5 de Bean Validation para Cliente, Produto e Pedido, com dados sintéticos.",
  validationResult: "6 aprovados, 0 falhas, 0 erros e 0 skips; BUILD SUCCESS em 19,725 s.",
  restScope:
    "Nenhum endpoint REST foi testado: controllers e services não existem no commit analisado.",
  source: "Repositório público yurifr-dev/olist-api, analisado localmente em 30/12/2026",
  architecture: [
    "Spring Boot application",
    "Spring Data MongoDB repositories",
    "MongoDB database olistdb",
    "Bean Validation on domain models",
  ],
  entities: [
    ["Cliente", "clientes", "nome, email, cidade, estado"],
    ["Produto", "produtos", "nome, categoria, preco, descricao"],
    ["Pedido", "pedidos", "clienteId, produtoId, status, data, valor"],
  ],
  endpointMatrix: [
    ["CRUD clientes", "README contract", "Not implemented in analyzed commit"],
    ["CRUD produtos", "README contract", "Not implemented in analyzed commit"],
    ["CRUD pedidos", "README contract", "Not implemented in analyzed commit"],
    ["POST /api/importacao/*", "README contract", "No ImportacaoService or controller"],
    ["GET /api/pedidos filters", "README contract", "No controller or MongoTemplate query"],
  ],
  plannedScenarios: [
    "Validar campos obrigatórios de Cliente, Produto e Pedido",
    "Criar Pedido com clienteId e produtoId inexistentes",
    "Impedir exclusão de Cliente ou Produto com Pedido vinculado",
    "Validar contratos JSON e status HTTP do contrato documentado",
    "Exercitar filtros de Pedido e importação assíncrona de CSV",
  ],
  verifiedCapabilities: [
    "Modelos MongoDB com validações Jakarta Bean Validation",
    "Repositories Spring Data com métodos derivados de consulta",
    "Exceções de domínio declaradas para 404, 409 e 422",
    "Configuração local do MongoDB em localhost:27017/olistdb",
  ],
  limitations: [
    "Controllers e services descritos no README não estão presentes no commit analisado.",
    "Não há testes JUnit, Mockito, MockMvc ou REST Assured no repositório.",
    "mvn test não compila: MongoConfig declara throws Exception onde a API atual não permite.",
    "Nenhuma conexão MongoDB, importação ou chamada HTTP foi executada.",
  ],
} as const;
