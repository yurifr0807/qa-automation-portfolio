# Roadmap

## F0 — Planejamento (concluída)
Docs, `AGENTS.md` e decisões D1–D4 registradas. Aprovação explícita do Yuri registrada em 03/12/2026. A F1 está autorizada.

### Aprovação da F0

> Aprovada por Yuri Figueiredo Ribeiro em 03/12/2026, com autorização para iniciar a F1. Sem autorização para commit, push ou publicação.

## F1 — Estrutura visual (concluída)
Layout, Header, Hero, Navegação, Footer, temas, i18n, responsividade, base de testes, lint/typecheck, CI inicial, orçamento de bundle. O shell foi implementado sem promover dados pendentes do inventário.

### Evidências da F1

- `npm run lint`: passou.
- `npm run typecheck`: passou.
- `npm test`: passou, 1 arquivo e 2 testes.
- `npm run scan:privacy`: passou, 7 arquivos de implementação verificados.
- `npm run format:check`: passou nos arquivos não excluídos pelo `.prettierignore`.
- `npm run build`: passou; bundle JavaScript de 225,63 kB, abaixo do limite de 256 kB.
- `npm audit --omit=dev`: passou, 0 vulnerabilidades de produção.
- `npm audit`: pendente revisão das dependências de desenvolvimento (10 vulnerabilidades: 8 moderadas e 2 críticas, sem correção disponível no momento); nenhum `audit fix` automático foi aplicado.

Ficam para as fases seguintes a suíte E2E completa, auditoria axe, medições Lighthouse/Core Web Vitals, geração estática por rota de projeto e publicação no GitHub Pages. Nenhuma publicação foi executada.

## F2 — Estudos de caso (concluída)
ProjectCard, páginas individuais por slug, componentes de evidência, snippets demonstrativos próprios e catálogo dos 4 projetos, respeitando o status de verificação do inventário.

### Evidências da F2

- `npm run lint`: passou.
- `npm run typecheck`: passou.
- `npm test`: passou, 1 arquivo e 4 testes.
- `npm run scan:privacy`: passou, 15 arquivos de implementação verificados.
- `npm run format:check`: passou.
- `npm run build`: passou; bundle JavaScript de 234,06 kB, abaixo do limite de 256 kB.
- `npm audit --omit=dev`: passou, 0 vulnerabilidades de produção.

Na verificação anterior, o `npm audit --json` identificou dois alertas críticos somente em dependências de desenvolvimento: `vitest@3.2.4` (direto) e `tinypool@1.1.1` (transitivo de `vitest`).

### Atualização isolada do Vitest antes da F3

- `npm audit --json` confirmou `vitest@5.1.2` como correção indicada para os alertas críticos de `vitest` e `tinypool`.
- Compatibilidade verificada: Node local `24.22.3`, CI em Node `22` (requisito do Vitest: `^22.12.0`), Vite `8.4.1` (peer aceito: `^6.4.0 || ^7.0.0 || ^8.0.0`) e configuração atual do Vitest. A migração não exigiu alteração em [vitest.config.ts](../vitest.config.ts) nem fora da infraestrutura de testes.
- `npm install --save-dev vitest@5.1.2` executado sem `--force`; [package.json](../package.json) e [package-lock.json](../package-lock.json) atualizados.
- `npm ci`: passou e reproduziu o lockfile.
- Árvore instalada: `projeto → vitest@5.1.2 → @vitest/mocker@5.1.2`; `tinypool` deixou de fazer parte da árvore instalada.
- `npm audit --json`: passou sem críticos; total atual de 7 vulnerabilidades moderadas e 0 críticas. Desapareceram os alertas críticos de `vitest` e `tinypool`, além dos alertas associados a `@vitest/mocker` nessa cadeia. Persistem somente alertas moderados na cadeia `projeto → typescript-eslint@8.46.2 → @typescript-eslint/* → minimatch`; o npm indica `typescript-eslint@8.74.0` como atualização compatível.
- `npm audit --omit=dev`: passou, 0 vulnerabilidades de produção.
- As quatro asserções de [App.test.tsx](../src/app/App.test.tsx) foram preservadas; `npm test -- --reporter=dot` passou com 1 arquivo e 4 testes.
- Checks da F2: `npm run lint`, `npm run typecheck`, `npm test -- --reporter=dot`, `npm run scan:privacy` (15 arquivos), `npm run format:check` e `npm run build` passaram. O build gerou JavaScript de 234,06 kB, abaixo do limite de 256 kB.
- Resultado pré-F3: atualização isolada concluída, sem bloqueio adicional de migração. A F3 permanece pendente e não foi iniciada.

### Aprovação da F2

> Aprovada por Yuri Figueiredo Ribeiro em 03/12/2026, com autorização para iniciar a F3. Sem autorização para commit, push ou publicação.

Ficam para as fases seguintes E2E completo, auditoria axe, Lighthouse/Core Web Vitals, geração estática por rota e publicação no GitHub Pages.

## F3 — Conteúdo profissional (concluída)
Sobre, Experiência, Habilidades, Contato, currículo e SEO foram implementados somente com dados confirmados ou marcados como pendentes. A F3 não promoveu links, períodos, empresas, e-mail, currículo ou métricas ainda não confirmados no inventário.

### Evidências da F3

- Conteúdo PT/EN atualizado em [pt.json](../src/i18n/pt.json) e [en.json](../src/i18n/en.json), com descrição profissional baseada no escopo confirmado, habilidades demonstradas pelo portfólio e estados explícitos de validação para experiência, contato e currículo.
- Currículo: nenhum botão ou link foi renderizado porque o arquivo ainda não existe/foi confirmado, conforme RF06 e CA13.
- SEO: título, idioma do documento, `description` e Open Graph básico foram adicionados sem `og:url`, sitemap ou robots, pois a URL definitiva/domínio continuam pendentes.
- `npm run lint`: passou.
- `npm run typecheck`: passou.
- `npm test -- --reporter=dot`: passou, 1 arquivo e 4 testes; nenhuma regressão nos quatro testes existentes.
- `npm run scan:privacy`: passou, 15 arquivos de implementação verificados; nenhum dado novo de empregador, credencial, endpoint interno ou contato não confirmado foi incluído.
- `npm run format:check`: passou após correção de formatação em [App.tsx](../src/app/App.tsx).
- `npm run build`: passou; bundle JavaScript de 236,51 kB, abaixo do limite de 256 kB.
- Os 7 alertas moderados de desenvolvimento permanecem documentados na seção de atualização do Vitest da F2; não há alertas críticos nem vulnerabilidades de produção.

Ficam para a F4 auditoria axe, Lighthouse/Core Web Vitals, suíte E2E completa, revisão responsiva final e preparação de publicação. A publicação continua sem autorização.

### Aprovação da F3

> Aprovada por Yuri Figueiredo Ribeiro em 03/12/2026, com autorização para iniciar a F4. Sem autorização para commit, push ou publicação.

## F4 — Homologação e publicação (pronta para revisão)
Suíte completa, auditoria de acessibilidade, revisão de privacidade, otimização, revisão responsiva e preparação local de hospedagem concluídas. **Sem deploy sem autorização.**

### Evidências da F4

- CI/CD concluído e validado no commit `ee61fbe`.
- A regressão de reload no WebKit foi resolvida com a atualização do Playwright para `1.57.0`, com sincronização de reload registrada na série de correções.
- A F4 diferenciou 8 cenários E2E lógicos de 24 execuções: cada cenário foi executado em Chromium, Firefox e WebKit.

- `npm ci`: passou e reproduziu o lockfile após a inclusão da infraestrutura axe/Lighthouse.
- Checks automatizados: `npm run lint`, `npm run typecheck`, `npm test -- --reporter=dot` (1 arquivo, 4 testes), `npm run scan:privacy` (15 arquivos), `npm run format:check`, `npm run build` e `npm audit --omit=dev` passaram.
- Auditoria completa: 7 alertas moderados de desenvolvimento, 0 críticos, 0 altos e 0 vulnerabilidades de produção; os alertas moderados continuam documentados na seção de atualização do Vitest da F2.
- Build estático: 10 entradas públicas foram geradas para `/pt/`, `/en/` e os estudos de caso, além de `dist/404.html`; bundle JavaScript de 237,35 kB, abaixo do limite de 256 kB.
- Servidor local: [serve-dist.mjs](../scripts/serve-dist.mjs) serviu `dist/` sob `/qa-automation-portfolio/`; abertura direta e reload de `/pt/` e `/en/` passaram.
- Playwright + axe: `npm run test:e2e` passou com 24/24 testes em Chromium, Firefox e WebKit. A suíte cobre rotas, reload, 404, exclusão de conteúdo pendente em produção, axe sem violações sérias/críticas, menu/teclado, idioma/tema, reduced motion, responsividade e hosts externos.
- Lighthouse: `npm run lighthouse` passou em ambas as rotas. PT: performance 99, acessibilidade 100, LCP 753,05 ms, CLS 0, INP `n/a`; EN: performance 99, acessibilidade 100, LCP 753,92 ms, CLS 0, INP `n/a`. O INP não foi produzido pelo relatório de laboratório e não foi inventado.
- Privacidade: scan passou; os dados de inventário continuam no catálogo, mas os itens `pending` não são renderizados em produção. Nenhum dado novo de empregador, credencial, endpoint interno ou contato foi incluído.

### Rastreabilidade CA → evidência F4

| CA | Cobertura nesta fase | Evidência |
|---|---|---|
| CA01 | PASS — nova evidência | Playwright alternou idioma em estudo de caso preservando a rota. |
| CA02 | PASS funcional — nova evidência | Playwright recarregou PT/EN e preservou idioma, tema e conteúdo; flash visual não foi presumido. |
| CA03 | PASS — nova evidência | Playwright validou menu mobile, `Escape` e retorno de foco. |
| CA04 | PASS — nova evidência | axe passou sem violações sérias/críticas; foco do menu foi validado por Playwright. |
| CA05 | PASS — nova evidência | Playwright validou `prefers-reduced-motion` e `scroll-behavior: auto`. |
| CA06 | PASS — nova evidência | URL inválida retornou `404.html` e exibiu link para a home. |
| CA07 | N/A documentado | Não há fluxo de imagem no produto atual para exercitar imagem quebrada. |
| CA08 | PASS — cobertura existente | Catálogo tipado não publica métricas sem escopo/data/evidência; nenhuma métrica foi renderizada. |
| CA09 | PASS — cobertura existente + nova | Teste unitário verifica demo/badges; Playwright/privacidade confirmam build sem dados internos. |
| CA10 | PASS — nova evidência | axe passou sem violações críticas ou sérias em PT/EN nos três navegadores. |
| CA11 | PASS — cobertura existente + nova | Scan e build não expõem URL privada do Santiago Trip. |
| CA12 | PASS — nova evidência | Projetos `pending` permanecem no inventário, mas rotas/conteúdo pendentes viram 404 em produção. |
| CA13 | PASS — nova evidência | Nenhum botão/link de currículo é renderizado sem arquivo confirmado. |
| CA14 | PASS — nova evidência | Não há links externos; Playwright confirmou ausência de hosts externos. |
| CA15 | PASS — cobertura existente + nova | Typecheck e Playwright validaram carregamento PT/EN; arquivos mantêm paridade. |
| CA16 | PASS — nova evidência | Playwright validou layout sem overflow em 320 px; validação anterior cobriu desktop 1440 px. |
| CA17 | PASS — cobertura existente | Catálogo tipado mantém dados separados da apresentação. |
| CA18 | PASS — nova evidência | Playwright não observou requisições a hosts externos. |
| CA19 | PASS com limitação registrada | Lighthouse mediu performance/acessibilidade, LCP e CLS; INP ficou `n/a` no laboratório, sem conformidade presumida. |

Conclusão: a F4 está **pronta para revisão**. Todos os checks e evidências previstas foram executados; a limitação de INP de laboratório está registrada, o inventário e os sete alertas moderados foram preservados, e nenhuma publicação foi realizada.

## F5 — Evolução Profissional

### Homologação da F5.2.2

A F5.2.2 foi homologada e publicada pelo PR #3, merge commit `4e6096f`, com 8 testes unitários, 36/36 E2E e os jobs quality/deploy aprovados. A correção posterior de formatação em [f4.spec.ts](../e2e/f4.spec.ts) foi enviada na mesma branch, sem alteração de lógica ou infraestrutura.

### F5.1 — Identidade profissional (concluída e integrada)

Escopo entregue: identidade profissional, apresentação objetiva, contatos confirmados, formação, timeline reutilizável, habilidades categorizadas, suporte condicional a currículo, SEO PT/EN, documentação e testes. A F5.1 foi integrada à `main` pelo PR #1, merge commit `6c9ca17`, com CI/CD #9 aprovado. Currículos permanecem pendentes.

F5.2.2, F5.2.3, F5.2.4, F5.3 e F5.4 não fazem parte desta etapa. A F5.1 não depende das evidências pendentes dos estudos de caso.

### F5.2.3 — Santiago Trip 2026: Software Quality & Testing

Implementação local do estudo de caso bilíngue com escopo público sanitizado. A investigação somente leitura confirmou a aplicação React/TypeScript `0.1.0`, contentVersion 1, commit `e274a8b`, com itinerário, atividades, regras de data/hora em `America/Santiago`, temas e validação responsiva. O mapa, o modo offline e o módulo financeiro estavam planejados, não implementados no escopo verificado.

#### Evidências históricas verificadas

- Fonte: documentação, código e suítes do repositório privado revisados localmente em 29/12/2026; commit `e274a8b`, evidência datada de 30/11/2026.
- 32/32 testes unitários e 78/78 execuções E2E aprovadas — 26 cenários lógicos por navegador — em Chromium, Firefox e WebKit após a configuração de um worker.
- A execução inicial registrou dois timeouts de criação de página no Firefox com três workers; a estabilização foi documentada e a execução final foi aprovada.
- A origem privada não é linkada e nenhum ativo, URL, endereço, nome, reserva, documento, passagem, valor ou credencial foi copiado.
- As métricas são históricas, específicas da versão/commit e não representam produção; a suíte privada não foi executada novamente nesta worktree.

### F5.2.1 — Playwright, WebKit & CI/CD (implementação local)

Estudo de caso bilíngue sobre a investigação real da regressão de reload do WebKit. A página dedicada diferencia fatos confirmados, hipóteses e limitações, registra a matriz histórica de 8 cenários/24 execuções, mostra a timeline, tentativas, RCA, solução, validação e referências técnicas.

#### Rastreabilidade F5.2.1

- Histórico local: Playwright `1.56.1` antes de `ee61fbe`; runner GitHub Actions Ubuntu 24.04; alteração para `1.57.0`; configuração de um worker, traces `retain-on-failure` e evidência de upload no workflow.
- Fatos fornecidos pelo proprietário: Windows aprovou 24/24; WebKit falhou no segundo `page.reload()`; CI/CD #7 foi aprovado após a atualização; execução local posterior registrou 24/24; investigação controlada assistida por IA em Debian 13 passou cinco repetições e oito cenários WebKit após a atualização.
- Referências upstream: [Playwright #37766](https://github.com/microsoft/playwright/issues/37766) e [Playwright #43949](https://github.com/microsoft/playwright/issues/43949).
- Limitação: a investigação assistida em Debian 13 é complementar e não representa o Ubuntu 24.04 do GitHub Actions. Traces brutos, logs, caminhos pessoais e dados internos não são publicados.

#### Validação local da implementação F5.2.1

- `npm run lint`: PASS.
- `npm run typecheck`: PASS.
- `npm run format:check`: PASS.
- `npm test -- --reporter=dot`: PASS — 1 arquivo, 7 testes.
- `npm run scan:privacy`: PASS — 23 arquivos verificados; issues #37766 e #43949 são as únicas novas URLs aprovadas.
- `npm run build`: PASS — bundle principal de 246,09 kB e chunk do estudo de 22,62 kB; ambos abaixo de 256.000 bytes; 12 rotas estáticas geradas.
- Lighthouse final: PT performance 96, acessibilidade 100, LCP 2,53 s, CLS 0; EN performance 94, acessibilidade 100, LCP 2,48 s, CLS 0; INP `n/a` no laboratório.
- E2E: 33 casos iniciados em um worker. Chromium percorreu os 11 cenários sem saída de falha; Firefox falhou na criação de página/contexto com `TypeError: browserContext.newPage ... _page`; WebKit excedeu 30 s na criação de `page`. Traces foram preservados em `test-results/`; o processo também ficou preso no teardown local, portanto não é declarado como suíte completa aprovada.
- Validação visual: rota PT/EN conferida em desktop e mobile, temas claro/escuro alternados, tabela/timeline/referências visíveis e viewport mobile sem overflow horizontal (`375px` de conteúdo em viewport de `390px`).

#### Evidências locais da implementação

- `npm run lint`: PASS.
- `npm run typecheck`: PASS.
- `npm run format:check`: PASS.
- `npm test`: PASS — 1 arquivo, 5 testes.
- `npm run scan:privacy`: PASS — 18 arquivos verificados; somente GitHub e LinkedIn confirmados são aceitos como URLs externas.
- `npm run build`: PASS — bundle JavaScript de 242,63 kB, abaixo do limite de 256 kB.
- E2E Chromium: PASS — 9 cenários.
- Firefox/WebKit: binários presentes e versão compatível confirmada; execuções isoladas com 1 worker chegaram ao evento `<launched>`, mas ficaram bloqueadas antes da criação do contexto/página. Não houve falha de asserção da aplicação, nem alteração de timeout, dependências ou testes.
- Lighthouse EN: PASS — performance 97%, acessibilidade 100%, LCP 2,6 s, CLS 0, INP `n/a`; execução isolada com Chrome headless e sem dependências externas.
- A foto profissional foi otimizada para `public/images/profile.webp`, 896×1120, 62,7 kB, com dimensões explícitas no HTML; inspeção local confirmou 4:5, alinhamento à direita no desktop e responsividade mobile.
- Nenhum commit, push, merge ou deploy foi executado.

### README profissional

A F5 inclui um README profissional com visão do projeto, stack, qualidade verificável, execução local, arquitetura, privacidade e limitações. O README não inventa resultados nem substitui evidências do site.

## Decisões registradas
| ID | Decisão | Resultado |
|---|---|---|
| D1 | Prefixo de idioma na URL | `/pt/` e `/en/`; a raiz redireciona para `/pt/` |
| D2 | Geração para SEO por rota | Geração estática das páginas públicas; compatível com a arquitetura mediante saída HTML por rota no build |
| D3 | Hospedagem | GitHub Pages; o build deve produzir entradas estáticas por rota e `404.html` |
| D4 | Projeto principal | Estudo de caso de QA com Playwright, TypeScript e k6, usando dados sintéticos e exemplos próprios |

## Evidências exigidas para encerrar a F0

Conforme [AGENTS.md](../AGENTS.md) e [test-plan.md](test-plan.md), o encerramento exige:

- documentação da F0 presente e decisões D1–D4 registradas;
- revisão de compatibilidade da geração estática com React/Vite/React Router e GitHub Pages;
- matriz que associe cada CA a pelo menos um teste planejado;
- verificação aplicável dos arquivos existentes, incluindo revisão de privacidade da documentação;
- testes da fase verdes e critérios correspondentes verificados, sem inventar resultados;
- aprovação explícita do Yuri.

Os resultados da verificação documental estão registrados em [test-plan.md](test-plan.md). A aprovação explícita continua sendo o único bloqueio de decisão após esta atualização.

### HomologaÃ§Ã£o da F5.2.1

A F5.2.1 foi homologada e integrada Ã  `main` pelo PR #2, merge commit `2975975`, com os jobs `quality` e `deploy` aprovados.

### F5.2.2 â€” QA Automation & Performance

ImplementaÃ§Ã£o local autorizada de uma API sintÃ©tica, suÃ­te Playwright separada e scripts k6. A infraestrutura CI/CD e a configuraÃ§Ã£o Playwright principal permanecem inalteradas; a API nÃ£o Ã© iniciada pelo site publicado.

- API Node.js efÃªmera em `127.0.0.1:4174`, com health, CRUD, validaÃ§Ã£o, 404 e contratos JSON.
- Sete cenÃ¡rios Playwright com IDs determinÃ­sticos e limpeza explÃ­cita.
- Smoke k6 de 1 VU/10 s e load com ramp-up, 5 VUs e ramp-down.
- Metas demonstrativas: erro `< 2%` e p95 `< 5 s`; nÃ£o sÃ£o SLAs nem mÃ©tricas profissionais.
- MÃ©tricas k6 sÃ³ serÃ£o publicadas apÃ³s execuÃ§Ã£o real com versÃ£o, data, ambiente e saÃ­da registrados.
- ExecuÃ§Ã£o local real em 29/12/2026, k6 v2.2.0, Windows: smoke 0% de falhas, p95 593,5 µs, 36.972 requisiÃ§Ãµes; load 0% de falhas, p95 997,7 µs, 343.809 requisiÃ§Ãµes. Escopo restrito Ã  API sintÃ©tica em memÃ³ria; nÃ£o sÃ£o SLAs.

### F5.2.3 — Homologação e F5.2.4 — Big Data & Data Quality

A F5.2.3 foi homologada pelo PR #4, merge commit `330d86e`, com CI/CD #16
aprovado. A F5.2.4 iniciou em worktree local na branch
`feature/f5-2-4-big-data-quality`.

O estudo Big Data foi construído a partir da análise somente leitura do
repositório público. O código confirma ETL Python/Pandas, validação de schema,
tipos, nulos, duplicatas, linhagem, SQL/PostgreSQL, Terraform e testes pytest.
As fontes registram 99 testes no commit `b28f88d`, 103 aprovados e 1
deselecionado em reprodução documentada, e a execução local nova obteve 112
aprovados e 11 skips em `67c3a58`. A evidência de 93 testes não foi localizada.
Não foram publicados datasets, credenciais ou detalhes pessoais; a execução
local não acessou banco remoto nem aplicou Terraform.

## Riscos
Vazamento de dados de empregador; SEO em SPA; estudos de caso rasos sem material real; excesso de escopo/bundle (Motion, Shiki); flakiness em WebKit/Firefox no CI.

## Dados a confirmar
Links GitHub/LinkedIn, período/atividades na TCM-BA e anteriores, currículo, e-mail público, evidência dos 93 testes, testes no Olist, capturas do Santiago Trip, hospedagem/domínio.
### F5.2.5 — Olist API & Automated API Testing (implementação local)

Estudo bilíngue baseado no repositório público `yurifr-dev/olist-api`, analisado em 30/12/2026 no commit `2f488eb`, versão `1.0.0`. A análise confirmou Java 17, Spring Boot 3.2.5, Maven, Spring Data MongoDB, três models, três repositories, validações de domínio e exceções declaradas.

O contrato do README menciona CRUD, controllers, services, filtros, importação assíncrona e integridade referencial, mas essas implementações e testes não existem no commit verificado. `mvn test` foi executado com Java 17.0.16 e Maven 3.9.11 e falhou na compilação de `MongoConfig` por `throws Exception` incompatível com o método sobrescrito. Nenhuma conexão MongoDB foi feita.

Investigação complementar: em cópia isolada, a correção mínima foi remover `throws Exception` da assinatura sobrescrita. Seis testes JUnit 5 de Bean Validation foram executados sobre os três models, com dados sintéticos: 6 passed, 0 failures, 0 errors e 0 skipped em 19,725 s. Este resultado não cobre endpoints REST; controllers e services permanecem ausentes no commit original.

### F5.3 — Quality Engineering Dashboard

As homologações da F5.2.5 e do hotfix de persistência de tema precedem esta
fase. A evidência histórica do CI/CD #22 foi verificada na execução pública em
30/12/2026, no commit `4888c0d`: 10/10 testes unitários, 42/42 execuções E2E,
Chromium 14/14, Firefox 14/14, WebKit 14/14, quality aprovado e deploy
aprovado. Fonte: https://github.com/yurifr0807/qa-automation-portfolio/actions/runs/52755825109.

O snapshot local da F5.3 registra 12 testes unitários, 16 cenários Chromium,
48 execuções previstas na matriz de três navegadores, demo API 7/7, Lighthouse
PT/EN com performance 97, acessibilidade 100 e CLS 0, e bundle principal de
248,86 kB. O Chromium local obteve 16/16; 48/48 permanece pendente da
homologação no CI e não é apresentado como aprovado. Firefox e WebKit mantêm a
limitação ambiental local documentada. O dashboard é um snapshot estático e
não consulta Actions nem APIs externas em runtime.
