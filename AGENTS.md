# AGENTS.md — qa-automation-portfolio

Instruções para agentes de IA e colaboradores neste repositório.

## Contexto
Portfólio profissional de **Yuri Figueiredo Ribeiro** (QA Automation Engineer). Objetivo: demonstrar qualidade de software por evidência (estudos de caso, testes, documentação), não por autodeclaração.

## Regras obrigatórias
1. **Não invente dados.** Experiências, períodos, métricas, e-mail, telefone, currículo e endereço só entram se confirmados. Use `verification: "pending"` até confirmação.
2. **Privacidade:** nunca incluir scripts, endpoints, tokens, nomes de sistemas, massa de testes ou dados de produção de empregadores. Repositório do Santiago Trip é privado: não expor URL.
3. **Métricas:** sempre com escopo, data e evidência. Nunca misturar métricas de projetos diferentes. Sem barras de proficiência, sem "X anos de experiência" não comprovado.
4. **Exemplos de código** do projeto principal são demonstrações novas, rotuladas como tal.
5. **Git:** antes de qualquer operação, verificar diretório, branch e arquivos existentes. Commits pequenos. **Não executar commit, push, merge, rebase ou deploy sem autorização explícita.**
6. **Sem credenciais** em workflows, sem deploy automático sem autorização.
7. **Fases (SDD):** não iniciar a fase seguinte sem aprovação da anterior.
8. Não inventar cobertura nem resultados de testes.

## Convenções
- React + TypeScript (strict), Vite, Tailwind, Vitest + RTL, Playwright, ESLint, Prettier.
- Conteúdo separado da apresentação (`src/content`). Textos traduzíveis apenas em `src/i18n`; dados estruturais uma única vez.
- Versões de dependências fixadas na F1 após verificação na data.
- Acessibilidade: foco visível, teclado, `prefers-reduced-motion`.

## Comandos (definidos na F1)
`lint`, `typecheck`, `test`, `build`, `test:e2e`, `scan:privacy`.

## Definition of Done (por fase)
Critérios de `docs/acceptance-criteria.md` verificados, testes passando, nenhuma pendência de privacidade aberta.
