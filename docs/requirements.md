# Requisitos

## Visão de produto
Portfólio estático que comprova competência em QA Automation por estudos de caso técnicos verificáveis. Públicos: recrutadores, tech/QA leads, oportunidades remotas internacionais.

## Princípios
1. Todo dado exibido tem origem verificável.
2. Projetos são estudos de caso, não vitrines de tecnologia.
3. O site é, ele próprio, um projeto de QA.
4. Privacidade primeiro.

## Requisitos funcionais
| ID | Descrição |
|---|---|
| RF01 | Navegação por seções (Home, Sobre, Experiência, Projetos, Habilidades, Contato) e rotas de estudo de caso com retorno claro |
| RF02 | Alternância PT/EN, persistida, com URL prefixada (`/pt`, `/en`) *(decisão pendente D1)* |
| RF03 | Tema claro/escuro persistido; respeita `prefers-color-scheme` no primeiro acesso; sem flash |
| RF04 | Menu mobile acessível (focus trap, `Esc`, retorno de foco) |
| RF05 | Estudos de caso orientados por dados tipados, extensíveis sem alterar a estrutura |
| RF06 | Botão de currículo só renderiza se o arquivo existir e estiver validado |
| RF07 | Links externos com `rel="noopener noreferrer"` |
| RF08 | Página 404 e `ErrorState` para recursos indisponíveis |
| RF09 | Build falha se conteúdo `pending` for renderizado em produção |
| RF10 | URLs compartilháveis para cada estudo de caso |
| RF11 | Identidade profissional confirmada, com contatos aprovados e currículo condicional |
| RF12 | Formação confirmada e experiências pendentes representadas sem invenção |
| RF13 | Habilidades organizadas por categoria, sem níveis arbitrários |
| RF14 | Metadados SEO PT/EN refletem nome e especialidade confirmados |
| RF15 | O estudo Playwright, WebKit & CI/CD apresenta fatos confirmados, hipóteses, limitações, evidências e referências técnicas em PT/EN |
| RF16 | O estudo de caso possui rota compartilhável, card de projeto, timeline, matriz comparativa, snippets reais e navegação preservada |

## Requisitos não funcionais
| ID | Descrição |
|---|---|
| RNF01 | Mobile-first (320 px até desktop largo) |
| RNF02 | Meta WCAG 2.2 AA, validada (axe + checklist manual) |
| RNF03 | Meta Core Web Vitals "good", medida (Lighthouse/CrUX) |
| RNF04 | Aplicação estática, sem backend |
| RNF05 | Sem fontes/scripts externos em runtime |
| RNF06 | Sem `.env`, logs ou relatórios internos no Git |
| RNF07 | Orçamento de bundle definido na F1 e checado no CI |
| RNF08 | Motion discreto, apenas `transform`/`opacity`, com `prefers-reduced-motion` |

## Fora de escopo
Formulário de contato (exigiria backend), status de disponibilidade, barras de habilidade, dashboards com métricas inventadas, deploy automático.
