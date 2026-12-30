# Inventário de Conteúdo

Legenda: ✅ confirmado | ⏳ pendente | 🧪 demonstração nova

## Identidade
| Item | Status | Observação |
|---|---|---|
| Nome, título, localização, formação | ✅ | Fornecidos no briefing |
| GitHub `yurifr0807` | ✅ | URL confirmada pelo proprietário |
| LinkedIn | ✅ | URL confirmada pelo proprietário |
| E-mail profissional `yurifrdev@gmail.com` | ✅ | Confirmado para implementação local |
| Telefone / endereço | ⏳ | Não fornecidos; **não inventar** |
| Currículo (PT/EN) | ⏳ | Só exibir botão se arquivo existir e for validado |

## Formação
| Item | Status | Observação |
|---|---|---|
| Bacharelado em Engenharia de Software — UCSAL | ✅ | Confirmado pelo proprietário |
| Localização: Salvador, Bahia, Brasil | ✅ | Confirmada para implementação local |
| Objetivo profissional | ✅ | Oportunidades nacionais e internacionais em QA Automation, preferencialmente remotas |

## Experiência
| Item | Status | Observação |
|---|---|---|
| TCM-BA: QA e Análise de Requisitos | ⏳ | Confirmar período e cada atividade; sem dados internos |
| Safe Company e Compos | ⏳ | Confirmar períodos e atividades; sem dados internos |

## Projetos
| Projeto | Status | Regras |
|---|---|---|
| QA Automation & Performance | 🧪 | Estudo de caso demonstrativo novo com Playwright, TypeScript e k6; dados sintéticos e exemplos próprios; sem métricas do ambiente profissional |
| Santiago Trip 2026 | ✅/⏳ | Métricas 64 unit / 198 E2E / 3 browsers valem para a **F2**; repo privado, sem URL; capturas só aprovadas |
| Big Data & Data Quality | ⏳ | "93 testes" só após localizar evidência |
| Olist API | ⏳ | Sem alegação de testes/cobertura até verificar repo |
| Playwright, WebKit & CI/CD | ✅ | Caso real do portfólio; investigação da regressão de reload no WebKit, com fatos históricos, hipóteses, limitações e referências upstream; sem traces brutos |

## Habilidades
Categorias: Test Automation, API Testing, Performance, Programming, Data, Engineering Workflow. Sem ranking. Cada habilidade com contexto de uso; as não comprovadas ficam ⏳ (ex.: CI/CD, GitLab).

## Textos a produzir
Hero, Sobre (PT/EN), descrições SEO (PT/EN), estudos de caso (PT/EN).

## F5.2.1 — evidências e limites de publicação

- Confirmados pelo histórico local e documentação: Playwright 1.56.1, Ubuntu 24.04, 8 cenários/24 execuções originais, falha no segundo `page.reload()`, tentativas com um worker e `domcontentloaded`, commit `ee61fbe`, Playwright 1.57.0 e CI/CD #7 aprovado.
- Confirmado no contexto do proprietário, com origem identificada: investigação controlada assistida por IA em Debian 13, com reprodução na versão antiga e cinco repetições/oito cenários aprovados na versão atualizada.
- Limitação: a investigação Debian 13 é complementar e não representa o runner Ubuntu 24.04 do GitHub Actions. Traces brutos, logs, caminhos pessoais e dados de empregadores não serão publicados.
- Referências externas aprovadas: Playwright issues [#37766](https://github.com/microsoft/playwright/issues/37766) e [#43949](https://github.com/microsoft/playwright/issues/43949).
## F5.2.2 â€” ConteÃºdo demonstrativo

| Item | Status | ObservaÃ§Ã£o |
|---|---|---|
| API de documentos | 🧪 | ServiÃ§o local, efÃªmero, sintÃ©tico e sem dependÃªncias externas |
| CenÃ¡rios Playwright | 🧪 | Sete cenÃ¡rios; resultado sÃ³ apÃ³s execuÃ§Ã£o real |
| Scripts k6 | 🧪 | Smoke/load com metas iniciais, sem SLA |
| Massa de testes | 🧪 | IDs determinÃ­sticos e limpeza explÃ­cita |
| MÃ©tricas de performance | ⏳ | NÃ£o publicar sem saÃ­da real, versÃ£o, data e ambiente |
# F5.2.4 — Big Data & Data Quality

- Fonte: repositório público analisado localmente em 29/12/2026; HEAD `67c3a58`; referência histórica `b28f88d`.
- Conteúdo publicado: ETL, Data Quality, linhagem, SQL, riscos, snippets sanitizados e resultados com escopo.
- Não publicar: datasets brutos, nomes de pesquisadores, credenciais, tokens, connection strings e URLs operacionais.
- Contagens: 99 histórico, 103/1 reprodução documentada e 112/11 execução local; 93 não confirmado.

# F5.2.3 — Inventário sanitizado

| Conteúdo | Status | Fonte/escopo |
|---|---|---|
| Título e resumo do caso | confirmado | código e documentação locais |
| React, TypeScript, Vite, Tailwind, Vitest e Playwright | confirmado | package manifest revisado |
| Itinerário, atividades e `America/Santiago` | confirmado | domínio e páginas revisados |
| 32 unit / 26 cenários E2E / 78 execuções / 3 navegadores | confirmado histórico | plano de testes e relatório F1, 30/11/2026, `e274a8b` |
| Mapa, offline e finanças | limitação | marcados como planejados/não implementados |
| URL privada, nomes, endereço, reservas, documentos, passagens e valores | excluído | regra de privacidade |
## F5.3 — Inventário do dashboard

| Item | Status | Fonte/escopo |
|---|---|---|
| 5 estudos de caso | confirmado | catálogo tipado local |
| 10 testes unitários, 14 cenários e 42 execuções E2E | confirmado | snapshot homologado da F5.2.5/CI #22 |
| 7 testes da API demonstrativa | local | `demo/qa-automation-performance/api.spec.ts` |
| Smoke/load k6 | local | execuções de 29/12/2026, API sintética em memória |
| Lighthouse e bundle | histórico/local | roadmap e build local; não atribuídos automaticamente ao commit atual |
| URL privada, traces brutos, credenciais e caminhos locais | excluído | regra de privacidade |

## F5.2.5 — Inventário Olist API

| Conteúdo | Status | Fonte/escopo |
|---|---|---|
| Projeto acadêmico Olist API | confirmado | repositório público, commit `2f488eb`, analisado em 30/12/2026 |
| Versão e stack | confirmado | `1.0.0`, Java 17, Spring Boot 3.2.5, Maven 3.9.11 |
| Models e repositories MongoDB | confirmado | nove classes Java presentes no commit |
| Controllers, services e importação CSV | não implementado no commit | descritos no README, ausentes no código |
| Testes JUnit/Mockito/MockMvc/REST Assured | não encontrados | `src/test` ausente |
| Resultado `mvn test` | falha de compilação | `MongoConfig.mongoTemplate` declara `throws Exception` incompatível |
| Correção experimental | verificada em cópia isolada | remoção de `throws Exception`; não altera o repositório original |
| Testes experimentais | 6 passed, 0 failed, 0 errors, 0 skipped | Bean Validation dos models com dados sintéticos; sem REST/MongoDB |
| Dados, credenciais e conexão remota | excluído | privacidade e escopo somente local |
