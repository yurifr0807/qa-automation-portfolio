# Design System

## Conceito
"Engenharia editorial": tipografia forte, grid disciplinado, detalhes técnicos sutis (numeração mono de seções, filetes finos, rótulos `// case-study`), muito espaço negativo. Sem terminal gigante, partículas ou métricas decorativas.

## Cores
| Token | Escuro | Claro (proposta, validar contraste na F1) |
|---|---|---|
| `--bg` | `#0B1120` | `#F8FAFC` |
| `--surface` | `#111C30` | `#FFFFFF` |
| `--surface-2` | `#17263B` | `#E8EEF5` |
| `--accent` | `#2DD4BF` | `#0F766E` |
| `--text` | `#F8FAFC` | `#0F172A` |
| `--text-muted` | `#94A3B8` | `#475569` |
| `--border` | `#263449` | `#D5DEE9` |

`#2DD4BF` não tem contraste suficiente sobre fundo claro; por isso `#0F766E` no tema claro. Todos os pares texto/fundo serão medidos (AA: 4.5:1 texto, 3:1 UI).

## Tipografia
Títulos: Space Grotesk. Corpo: Inter. Código: JetBrains Mono. Autohospedadas (Fontsource), `font-display: swap`, subsets limitados. Revisar na F1 se o resultado ficar genérico.

## Espaçamento, raio, elevação
Escala de 4 px. Raios pequenos (4/8/12). Elevação por borda e contraste de superfície, sem sombras pesadas.

## Motion
Entrada do hero, reveal de seções, hover de cards, indicador de navegação, troca de tema, transição entre projetos. 150–400 ms, apenas `transform`/`opacity`. `prefers-reduced-motion: reduce`: sem deslocamento.

## Componentes
Button, Card, Badge, DemoBadge, ExternalLink, CodeBlock, EvidenceFigure, MetricList, TestCaseTable, TradeoffsBlock, Timeline, SkillGroup, ErrorState, EmptyState, SkipLink.

## Acessibilidade
Foco visível em todo interativo, alvos ≥ 44 px no mobile, landmarks semânticos, labels e `aria-*` corretos, hierarquia de headings.

## Proibido
Templates genéricos, partículas, barras de habilidade, imagens aleatórias de programação, efeitos que prejudiquem a leitura.
