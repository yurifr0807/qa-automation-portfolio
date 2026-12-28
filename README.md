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

A F5.1 — Identidade Profissional — foi integrada à `main` pelo merge commit `6c9ca17`, após o PR #1 e CI/CD #9 aprovado. A F5.2.1 adiciona o estudo real [Playwright, WebKit & CI/CD](./src/features/projects/WebkitCaseStudyPage.tsx), com investigação bilíngue, matriz de ambientes, timeline, evidências e referências upstream. A investigação assistida em Debian 13 é identificada como complementar e não é confundida com o Ubuntu 24.04 do GitHub Actions.

Currículos continuam pendentes. F5.2.2, F5.2.3, F5.2.4, F5.3 e F5.4 permanecem fora do escopo desta etapa.
