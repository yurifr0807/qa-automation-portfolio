# Critérios de Aceitação

| ID | Critério | Req. |
|---|---|---|
| CA01 | Trocar idioma em `/pt/projects/x` leva a `/en/projects/x`, mantendo posição e tema | RF02, RF10 |
| CA02 | Recarregar preserva tema e idioma, sem flash de tema incorreto | RF02, RF03 |
| CA03 | Menu mobile operável só por teclado; `Esc` fecha; foco retorna ao botão | RF04 |
| CA04 | Todo elemento interativo tem foco visível | RNF02 |
| CA05 | Com `prefers-reduced-motion: reduce`, não há animação de deslocamento | RNF08 |
| CA06 | URL inexistente mostra 404 com link para a home | RF08 |
| CA07 | Imagem quebrada mostra `ErrorState` sem quebrar o layout | RF08 |
| CA08 | Nenhuma métrica exibida sem escopo, data e evidência | RF09 |
| CA09 | Nenhum snippet contém endpoint, token ou nome interno; demos têm selo visível | RF09, RNF06 |
| CA10 | Auditoria axe sem violações críticas/sérias nas páginas principais | RNF02 |
| CA11 | Repositório privado do Santiago Trip não tem URL em nenhum lugar do build | RNF06 |
| CA12 | Conteúdo `pending` em produção faz o build/teste falhar | RF09 |
| CA13 | Botão de currículo ausente quando o arquivo não existe | RF06 |
| CA14 | Links externos têm `rel="noopener noreferrer"` | RF07 |
| CA15 | Chaves PT e EN têm paridade total | RF02 |
| CA16 | Layout íntegro de 320 px a 1920 px, sem scroll horizontal | RNF01 |
| CA17 | Novo projeto é adicionado criando um arquivo em `content/projects/` sem alterar componentes | RF05 |
| CA18 | Nenhuma requisição a hosts externos em runtime | RNF05 |
| CA19 | Core Web Vitals e WCAG medidos e registrados (nenhuma conformidade presumida) | RNF02, RNF03 |
| F5-CA01 | Nome, título, localização e objetivo profissional confirmados são exibidos em PT/EN | RF11 |
| F5-CA02 | GitHub, LinkedIn e e-mail confirmado são exibidos com labels acessíveis | RF11 |
| F5-CA03 | Links HTTP externos usam `rel="noopener noreferrer"` | RF07, RF11 |
| F5-CA04 | Foto ausente não é substituída por imagem genérica ou artificial | RF11 |
| F5-CA05 | Formação confirmada é exibida e experiências não confirmadas permanecem pendentes | RF12 |
| F5-CA06 | Habilidades são agrupadas sem barras, percentuais ou níveis arbitrários | RF13 |
| F5-CA07 | Botões de currículo PT/EN não são renderizados sem PDFs revisados e aprovados | RF06, RF11 |
| F5-CA08 | SEO PT/EN usa o nome e a especialidade confirmados | RF14 |
| F5-CA09 | Identidade profissional mantém responsividade, temas, internacionalização e foco visível | RNF01, RNF02 |
| F5.2.1-CA01 | Card e rota do estudo Playwright, WebKit & CI/CD aparecem em PT/EN e são identificados como caso real | RF15, RF16 |
| F5.2.1-CA02 | A página apresenta resumo, contexto, problema, matriz de ambientes, timeline, hipóteses, tentativas, RCA, solução, validação, lições, prevenção e referências | RF15 |
| F5.2.1-CA03 | Fatos confirmados, hipóteses e limitações são visualmente distinguíveis e não misturam Debian 13 com Ubuntu 24.04 | RF15 |
| F5.2.1-CA04 | A matriz diferencia Playwright 1.56.1/1.57.0, 24 execuções originais, CI/CD #7 e a investigação assistida | RF15 |
| F5.2.1-CA05 | A rota do estudo recarrega, preserva idioma/tema, não gera scroll horizontal em mobile e não solicita hosts externos em runtime | RF16, RNF01, RNF05 |
| F5.2.1-CA06 | Os links dos issues #37766 e #43949 são acessíveis, identificáveis e permitidos pelo scanner de privacidade | RF15, RNF06 |
| F5.2.1-CA07 | Trechos exibidos correspondem à configuração/workflow reais e não expõem tokens, caminhos pessoais ou traces brutos | RF15, RNF06 |
## F5.2.2 â€” CritÃ©rios de aceitaÃ§Ã£o

| ID | CritÃ©rio | Req. |
|---|---|---|
| F5.2.2-CA01 | PÃ¡gina QA Automation & Performance em PT/EN como demonstraÃ§Ã£o sintÃ©tica | F522-RF05 |
| F5.2.2-CA02 | API local cobre CRUD, validaÃ§Ã£o, inexistÃªncia e contratos JSON | F522-RF01, F522-RF02 |
| F5.2.2-CA03 | SuÃ­te separada usa massa determinÃ­stica e limpeza | F522-RF03 |
| F5.2.2-CA04 | k6 possui smoke/load, VUs, ramp-up/ramp-down e thresholds | F522-RF04 |
| F5.2.2-CA05 | Metas nÃ£o sÃ£o resultados sem evidÃªncia de execuÃ§Ã£o | F522-RF05 |
| F5.2.2-CA06 | Temas, i18n, acessibilidade, responsividade e bundle preservados | F522-RF06 |
# F5.2.3 — Critérios de aceitação

- CA-F523-01: página PT e EN renderiza título, resumo, matriz, timeline, evidências e limitações.
- CA-F523-02: os valores publicados são 32 testes unitários, 26 cenários E2E lógicos e 78 execuções E2E (26 por navegador), vinculados a `0.1.0`, `contentVersion 1`, `e274a8b` e 30/11/2026.
- CA-F523-03: fatos históricos não são apresentados como execução nova ou desempenho de produção.
- CA-F523-04: rota, reload, troca de idioma, tema, responsividade e Axe têm cobertura automatizada.
- CA-F523-05: scanner de privacidade não encontra URL privada, credencial ou dado pessoal não autorizado.
- CA-F523-06: mapa, offline e finanças permanecem explicitamente como limitações do escopo verificado.

## F5.2.4 — Critérios de aceitação

- CA-F524-01: as rotas PT/EN renderizam sem conteúdo privado.
- CA-F524-02: a página apresenta fluxo ETL, matriz de riscos, snippets, evidências e limitações.
- CA-F524-03: resultados históricos e locais identificam commit, ambiente e escopo, sem alegação de produção.
- CA-F524-04: a página é acessível, responsiva, compatível com temas e carregada sob demanda.
- CA-F524-05: lint, typecheck, testes unitários, privacidade e build permanecem aprovados.
- CA-F524-06: o projeto original permanece somente leitura e nenhuma operação remota de publicação é feita.
## F5.3 — Critérios de aceitação

- CA-F53-01: `/pt/quality/` e `/en/quality/` renderizam o dashboard com navegação, reload e lazy loading.
- CA-F53-02: o overview diferencia 14 cenários lógicos de 42 execuções nos três navegadores.
- CA-F53-03: cada evidência exibe status, data, versão, ferramenta, ambiente, fonte, escopo e limitação quando disponíveis.
- CA-F53-04: API/performance identifica a API sintética local e separa falhas HTTP de checks funcionais.
- CA-F53-05: a matriz liga os cinco estudos a rotas internas, sem publicar URL privada do Santiago Trip ou dados sensíveis.
- CA-F53-06: a página funciona em PT/EN, temas claro/escuro, 320/390 px, teclado e axe sem violações sérias/críticas.
- CA-F53-07: o dashboard não realiza requisições externas em runtime e permanece dentro do orçamento de bundle.

## F5.2.5 — Critérios de aceitação

- CA-F525-01: as rotas PT/EN renderizam a página Olist API com navegação e lazy loading.
- CA-F525-02: a página diferencia fatos confirmados, contrato documentado, cenários planejados e execução real.
- CA-F525-03: commit `2f488eb`, versão `1.0.0`, Java 17, Spring Boot 3.2.5 e Maven 3.9.11 aparecem com escopo.
- CA-F525-04: a matriz de endpoints não apresenta como implementados os controllers/services ausentes.
- CA-F525-05: o resultado de `mvn test` registra a falha real de compilação e não declara testes aprovados.
- CA-F525-06: o estudo registra que a correção experimental removeu apenas `throws Exception` em uma cópia isolada.
- CA-F525-07: o estudo registra 6 testes de Bean Validation aprovados, sem conexão a MongoDB e sem alegar cobertura REST.
- CA-F525-06: a rota passa por renderização PT/EN, reload, acessibilidade, responsividade e privacidade.
- CA-F525-07: nenhum dado pessoal, credential, connection string, dataset ou repositório original é modificado/publicado.
