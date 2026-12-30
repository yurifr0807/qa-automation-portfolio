# Plano de Testes

## Camadas
| Camada | Ferramenta | Escopo |
|---|---|---|
| Estático | ESLint, Prettier, `tsc` | Qualidade e tipos |
| Dados | Vitest + Zod | Schema, regra `pending`, paridade PT/EN, métricas com escopo/data/evidência |
| Unidade/componente | Vitest + RTL | useTheme, useLocale, ProjectCard, MetricList, menu, estados vazio/erro |
| E2E | Playwright (Chromium, Firefox, WebKit) | Navegação, mobile/desktop, idioma, tema, URL direta, abertura direta e recarregamento de rotas no GitHub Pages, links, currículo, teclado, 404 |
| Acessibilidade | axe (Playwright) + checklist manual | WCAG 2.2 AA |
| Desempenho | Lighthouse CI (informativo no início) | Core Web Vitals, orçamento de bundle |
| Privacidade | `scripts/scan-privacy` | Padrões de token/URL/e-mail, arquivos proibidos, URL do repo privado |

## Ambientes de execução
Mobile (ex.: 375×667) e desktop (1440×900) em todos os fluxos críticos.

## CI (GitHub Actions, gratuito, sem segredos)
install → lint → typecheck → unit → build → E2E. Chromium em todo PR; matriz completa na `main` ou agendada. Sem deploy.

## Princípios
- Nenhuma cobertura ou resultado citado sem ser gerado.
- Testes E2E usam seletores por role/label, não por classe.
- Flaky tests tratados com diagnóstico (trace), não com retries cegos.
- Rastreabilidade: cada CA mapeado a pelo menos um teste.

## Matriz de rastreabilidade CA → teste planejado

| CA | Teste planejado | Camada |
|---|---|---|
| CA01 | `e2e_locale_switch_preserves_route_state` | E2E |
| CA02 | `e2e_reload_preserves_locale_and_theme_without_flash` | E2E |
| CA03 | `e2e_mobile_menu_keyboard_escape_and_focus_return` | E2E |
| CA04 | `a11y_visible_focus_on_interactive_elements` | axe + manual |
| CA05 | `e2e_reduced_motion_has_no_translation` | E2E |
| CA06 | `e2e_unknown_route_shows_404_and_home_link` | E2E |
| CA07 | `component_broken_image_renders_error_state` | Unidade/componente |
| CA08 | `data_metrics_require_scope_date_and_evidence` | Dados |
| CA09 | `privacy_snippets_forbid_internal_data_and_require_demo_badge` | Dados + privacidade |
| CA10 | `a11y_main_pages_have_no_critical_or_serious_axe_violations` | axe |
| CA11 | `privacy_build_excludes_santiago_trip_private_url` | Privacidade |
| CA12 | `data_pending_content_fails_production_build` | Dados |
| CA13 | `e2e_resume_button_absent_when_file_is_missing` | E2E |
| CA14 | `component_external_links_have_safe_rel` | Unidade/componente |
| CA15 | `data_pt_en_keys_have_parity` | Dados |
| CA16 | `e2e_responsive_layout_has_no_horizontal_scroll` | E2E |
| CA17 | `data_new_project_requires_only_project_file` | Dados |
| CA18 | `e2e_runtime_has_no_external_host_requests` | E2E + privacidade |
| CA19 | `performance_report_records_core_web_vitals_and_wcag_results` | Desempenho + acessibilidade |
| F5-CA01 | `e2e_professional_identity_is_visible_in_both_locales` | E2E |
| F5-CA02 | `component_confirmed_contact_links_are_rendered` | Unidade/componente |
| F5-CA03 | `component_external_links_have_safe_rel` | Unidade/componente |
| F5-CA04 | `component_photo_placeholder_has_no_image_source` | Unidade/componente |
| F5-CA05 | `component_timeline_keeps_unconfirmed_experience_pending` | Unidade/componente |
| F5-CA06 | `component_skills_are_grouped_without_proficiency_bars` | Unidade/componente |
| F5-CA07 | `e2e_resume_buttons_are_absent_without_approved_files` | E2E |
| F5-CA08 | `e2e_locale_metadata_contains_confirmed_identity` | E2E |
| F5-CA09 | `e2e_identity_preserves_locale_theme_responsive_and_focus_behaviour` | E2E + axe |

Os nomes acima identificam testes planejados; nenhum resultado de execução é presumido nesta fase.

Na homologação da F4, foram considerados 8 cenários E2E lógicos e 24 execuções, resultantes da matriz de 3 navegadores. A F5.1 acrescenta 1 cenário de identidade, totalizando 9 cenários lógicos e 27 execuções esperadas na matriz completa.

## F5.2.1 — estudo Playwright, WebKit & CI/CD

| Cobertura | Ferramenta | Evidência esperada |
|---|---|---|
| Página dedicada em PT/EN | Vitest + RTL | Título, selo de caso real, resumo e seções estruturadas |
| Card e rota compartilhável | Playwright | Card abre `/pt/projects/playwright-webkit-ci-cd/` e `/en/projects/playwright-webkit-ci-cd/` |
| Recarregamento e idioma/tema | Playwright | Rota recarrega, troca de locale preserva a rota e tema persiste |
| Matriz e referências | Vitest + Playwright | Valores históricos, issues aprovados e distinção Debian/Ubuntu íntegros |
| Acessibilidade | axe + Playwright | Sem violações sérias/críticas na página e foco navegável |
| Responsividade | Playwright | Sem overflow horizontal em viewport mobile |
| Privacidade | `scan:privacy` + teste E2E | Somente os dois issues aprovados; nenhum host externo em runtime |

Rastreabilidade: F5.2.1-CA01–CA07 são cobertos pelo novo teste unitário do estudo, pelos cenários E2E da rota e pelos checks de privacidade/build. A contagem de 8 cenários/24 execuções pertence à matriz histórica da F4; o cenário atual do estudo não deve reescrever essa métrica.

## Verificações da F0 — resultado real

| Verificação | Resultado | Evidência/limite |
|---|---|---|
| Documentos e `AGENTS.md` presentes | PASS | Os oito arquivos documentais esperados foram encontrados; nenhum arquivo foi criado nesta revisão. |
| D1–D4 registrados | PASS | Decisões atualizadas em `roadmap.md`; D4 também refletido no inventário. |
| Compatibilidade D2/D3 revisada | PASS (documental) | `architecture.md` registra geração estática, entradas por rota e `404.html` para GitHub Pages. O build ainda não existe para validação operacional. |
| Cada CA associado a teste | PASS (planejamento) | Matriz CA01–CA19 acima; testes ainda não implementados. |
| Testes automatizados da aplicação | NÃO EXECUTADO | Não há aplicação, `package.json`, scripts ou comandos F1 no repositório atual. |
| Revisão de privacidade da documentação | PASS | Não foram encontrados tokens, credenciais, endpoints, URLs do repositório privado Santiago Trip, massa de testes ou dados de produção nos documentos revisados. D4 determina dados sintéticos e exemplos próprios. |
| Scan automatizado de privacidade | NÃO EXECUTADO | `scripts/scan-privacy` é previsto para a implementação, mas não existe nesta F0 documental. |
| Dados do inventário | PENDENTE | Itens não confirmados permanecem pendentes conforme `content-inventory.md`; não foram promovidos nem inventados. |
| Aprovação explícita | PENDENTE | Requisito final de saída da F0; depende do Yuri. |

## Entrada/saída por fase
Cada fase só encerra com testes da fase verdes e CAs correspondentes verificados.
## F5.2.2 â€” QA Automation & Performance

| Cobertura | Ferramenta | EvidÃªncia esperada |
|---|---|---|
| API local sintÃ©tica | Node.js | Health, CRUD, 400/404 e erros estruturados |
| Contratos e regras | Playwright request | Status HTTP, JSON e fluxo completo |
| IndependÃªncia e massa | Playwright | IDs determinÃ­sticos e DELETE por cenÃ¡rio |
| Smoke/load | k6 | VUs, ramp-up/ramp-down, erro, p95 e throughput |
| PÃ¡gina bilÃ­ngue | Vitest/RTL + E2E | PT/EN, tema, acessibilidade e responsividade |
| Privacidade | scan + revisÃ£o | Sem endpoints reais, credenciais ou mÃ©tricas fictÃ­cias |

Comandos: `npm run demo:test`, `node demo/qa-automation-performance/server.mjs`, `npm run demo:k6:smoke` e `npm run demo:k6:load`. Thresholds: `http_req_failed: rate<0.02` e `http_req_duration: p(95)<5000`. A saÃ­da deve ser registrada com data, versÃ£o do k6 e ambiente.
# F5.2.4 — Big Data & Data Quality

- Unitário: renderização PT/EN, evidências e ausência de dados sensíveis.
- E2E: navegação, reload, idioma, responsividade e Axe na rota Big Data.
- Privacidade: scanner sem datasets, credenciais, tokens ou connection strings.
- Repositório fonte: pytest em cópia isolada, com resultados aprovados, skips e integrações separados.
- Limitação: não há execução contra PostgreSQL remoto nem aplicação Terraform.

# F5.2.3 — Plano de testes do portfólio

- Unitário: renderização PT/EN, evidências históricas e ausência de detalhes privados.
- E2E: rota direta, reload, alternância de idioma, tema persistido, tabela/timeline, Axe e overflow em viewport mobile.
- Regressão: manter a suíte F4/F5.2.2 existente e a matriz Chromium/Firefox/WebKit.
- Privacidade: `npm run scan:privacy`; nenhum teste acessa o repositório privado ou seus endpoints.
- Histórico: 32/32 unitários e 78/78 execuções E2E — 26 cenários lógicos por navegador — são resultados documentados do projeto privado, datados de 30/11/2026; não são reexecutados pela implementação do portfólio.
- Limitação: capturas e ativos privados não são incorporados; a validação visual será feita somente na página pública sanitizada.
# F5.3 — Plano de testes do Quality Engineering Dashboard

- Unitário: renderização PT/EN, overview, tabela de projetos, fontes e limitações; verificar que 14 cenários não são apresentados como 42 cenários.
- E2E: abrir `/pt/quality/` e `/en/quality/`, recarregar, trocar tema, validar links internos, tabelas, teclado e viewport de 320/390 px.
- Acessibilidade: executar axe e verificar headings, caption de tabela, foco visível e navegação sem dependência de mouse.
- Privacidade: garantir ausência de URL privada, credenciais, traces, caminhos locais e requisições externas automáticas.
- Integridade: validar que cada métrica possui fonte/escopo/status e que k6 é descrito como API sintética em memória, não como produção.
- Performance: build estático, bundle de até 256 kB e Lighthouse PT/EN na saída de produção; resultados antigos permanecem históricos.

# F5.2.5 — Plano de testes Olist API

- Unidade: renderização da página PT/EN, matriz de endpoints, evidências e ausência de alegações de cobertura.
- E2E: rota direta, reload, alternância de idioma, tema, responsividade, Axe e integridade do conteúdo publicado.
- Privacidade: scanner sem credenciais, connection strings, datasets, dados pessoais ou URLs operacionais.
- Análise fonte: confrontar README, estrutura Java, `pom.xml`, configuração MongoDB e histórico Git.
- Execução externa: `mvn test` em cópia isolada, com Java 17.0.16, Maven 3.9.11 e repositório Maven local temporário.
- Resultado confirmado: compilação falhou em `MongoConfig.java`; não há testes automatizados no projeto e nenhuma conexão MongoDB foi realizada.
- Validação complementar em cópia isolada: removida somente a cláusula `throws Exception` da sobrescrita; 6 testes JUnit 5 de Bean Validation dos models passaram (0 falhas, 0 erros, 0 skips, 19,725 s). A execução não iniciou Spring/MongoDB e não testou endpoints REST.
- Reprodução: usar o commit `2f488eb` em uma cópia isolada, aplicar a correção mínima na assinatura de `MongoConfig.mongoTemplate(...)`, copiar [`docs/evidence/olist-api/ModelValidationTest.java`](../docs/evidence/olist-api/ModelValidationTest.java) para `src/test/java/com/olist/api/model/` e executar `mvn test` com Java 17.
- Cenários planejados: CRUD, 400/404/409/422, integridade referencial, filtros, importação CSV, contratos JSON e registros inválidos.
- Limitação: cenários HTTP não são executáveis enquanto controllers/services não existirem no commit analisado.
