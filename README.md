# QA Automation Portfolio

Portfólio profissional de Yuri Figueiredo Ribeiro, QA Automation Engineer.

O projeto demonstra qualidade de software por evidências: automação de testes, análise de riscos, documentação técnica e decisões verificáveis. A aplicação é estática, bilíngue e publicada no GitHub Pages após as validações do pipeline.

## Stack

- React, TypeScript e Vite
- Playwright para E2E em Chromium, Firefox e WebKit
- Vitest e React Testing Library
- axe para acessibilidade
- Lighthouse para desempenho
- GitHub Actions e GitHub Pages

## Qualidade verificável

Os resultados devem ser gerados pelos comandos do projeto e registrados com escopo e data. A documentação diferencia cenários lógicos de execuções por navegador e não publica métricas sem evidência.

## Execução local

```bash
npm ci
npm run dev
```

Validações:

```bash
npm run lint
npm run typecheck
npm run format:check
npm test
npm run scan:privacy
npm run build
npm run test:e2e
npm run lighthouse
```

## Arquitetura e privacidade

O conteúdo fica separado da apresentação em `src/content` e `src/i18n`. Dados profissionais e evidências são publicados somente após confirmação. Repositórios privados, endpoints internos, credenciais e dados de produção não devem ser incluídos.

Consulte `docs/architecture.md`, `docs/requirements.md`, `docs/acceptance-criteria.md` e `docs/test-plan.md` para as decisões, critérios e rastreabilidade.

## Estado atual

### F5.2.2 local

A F5.2.1 foi homologada e integrada Ã  `main` pelo PR #2, merge commit `2975975`, com quality e deploy aprovados. A F5.2.2 estÃ¡ em implementaÃ§Ã£o local nesta branch, sem commit, push, PR, merge ou deploy autorizados.

O ambiente demonstrativo usa uma API sintÃ©tica em `127.0.0.1:4174`, Playwright separado e k6 local:

```bash
npm run demo:test
node demo/qa-automation-performance/server.mjs
npm run demo:k6:smoke
npm run demo:k6:load
```

Os thresholds (`http_req_failed < 2%` e p95 `< 5s`) sÃ£o metas de laboratÃ³rio, nÃ£o resultados medidos nem SLAs.

A F5.1 — Identidade Profissional — foi integrada à `main` pelo merge commit `6c9ca17`, após o PR #1 e CI/CD #9 aprovado. A F5.2.1 adiciona o estudo real [Playwright, WebKit & CI/CD](./src/features/projects/WebkitCaseStudyPage.tsx), com investigação bilíngue, matriz de ambientes, timeline, evidências e referências upstream. A investigação assistida em Debian 13 é identificada como complementar e não é confundida com o Ubuntu 24.04 do GitHub Actions.

Currículos continuam pendentes. F5.2.2, F5.2.3, F5.2.4, F5.3 e F5.4 permanecem fora do escopo desta etapa.

## F5.2.3 — Santiago Trip 2026

O catálogo inclui um estudo de caso bilíngue de qualidade de software baseado em uma aplicação privada analisada localmente. O conteúdo público é sanitizado: não expõe a URL do repositório, dados pessoais da viagem, endereços, reservas, documentos ou credenciais.

O escopo verificado é a versão `0.1.0`, `contentVersion 1`, commit `e274a8b`: documentação local registra `32/32` testes unitários e `78/78` execuções E2E, correspondentes a 26 cenários lógicos executados em Chromium, Firefox e WebKit após a estabilização para um worker. Esses resultados são históricos, datados de 30/11/2026, não são métricas de produção e não foram reproduzidos nesta worktree.

## F5.2.4 — Big Data & Data Quality (implementação local)

Estudo de caso bilíngue baseado na análise somente leitura do repositório público
`projeto-big-data`. A página descreve ETL com Python/Pandas, Data Quality,
linhagem, SQL/PostgreSQL e Terraform sem publicar datasets, credenciais ou
connection strings.

As evidências têm escopos distintos: `99 passed` no commit histórico `b28f88d`,
`103 passed, 1 deselected` na reprodução documentada e `112 passed, 11 skipped`
na execução local em `67c3a58` com Python 3.13.7, sem dados brutos e sem banco
remoto. A contagem histórica de 93 testes não foi localizada em fonte verificável.

## F5.3 — Quality Engineering Dashboard

O dashboard estático está disponível em `/pt/quality/` e `/en/quality/`. Ele consolida um snapshot tipado de evidências, separando 14 cenários E2E de 42 execuções nos três navegadores, resultados locais da API sintética/k6, evidências históricas e limitações. Nenhuma API externa é consultada em runtime.

O painel não é monitoramento em tempo real e não transforma resultados da demonstração em SLA. A origem, data, versão, ambiente e escopo permanecem visíveis quando disponíveis; resultados Lighthouse antigos continuam marcados como históricos.

## F5.2.5 — Olist API & Automated API Testing

Estudo bilíngue baseado na análise somente leitura do repositório público `yurifr-dev/olist-api`, versão `1.0.0`, commit `2f488eb`. O código verificado contém models com Bean Validation, repositories Spring Data MongoDB, configuração local e exceções de domínio.

O README descreve controllers, services, importação CSV assíncrona, filtros e regras de integridade, mas essas camadas não estão presentes no commit analisado. Também não há testes JUnit, Mockito, MockMvc ou REST Assured.

Validação local: Java 17.0.16, Maven 3.9.11 e Spring Boot 3.2.5. `mvn test` falhou na compilação em `MongoConfig.java` por uma declaração `throws Exception` incompatível com a dependência atual. Nenhuma conexão MongoDB foi realizada.

Validação experimental em cópia isolada: a remoção exclusiva de `throws Exception` permitiu compilar o projeto. Foram adicionados temporariamente 6 testes JUnit 5 de Bean Validation para os models `Cliente`, `Produto` e `Pedido`, com dados sintéticos; resultado: 6 aprovados, 0 falhas, 0 erros e 0 skips em 19,725 s. Nenhum endpoint REST foi testado, pois controllers e services não existem no commit analisado.

O código reproduzível da validação está em [`docs/evidence/olist-api/ModelValidationTest.java`](docs/evidence/olist-api/ModelValidationTest.java). Para reproduzir sem alterar o repositório original: clone ou copie o commit `2f488eb` para uma pasta isolada, remova `throws Exception` de `MongoConfig.mongoTemplate(...)`, copie o arquivo para `src/test/java/com/olist/api/model/ModelValidationTest.java` e execute `mvn test` com Java 17. A execução usa somente dados sintéticos e não conecta ao MongoDB.
