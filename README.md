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

A identidade profissional confirmada está sendo implementada localmente na F5.1. Currículos e foto profissional aguardam revisão e aprovação. As etapas de estudos de caso, dashboard e evolução visual permanecem separadas e não são iniciadas nesta etapa.
