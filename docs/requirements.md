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

## F5.2.2 â€” QA Automation & Performance

| ID | Requisito | VerificaÃ§Ã£o |
|---|---|---|
| F522-RF01 | API local isolada para documentos sintÃ©ticos | Servidor demo e health check |
| F522-RF02 | CRUD, validaÃ§Ã£o, inexistÃªncia e contratos JSON | SuÃ­te Playwright demo |
| F522-RF03 | Massa determinÃ­stica e limpeza | IDs estÃ¡veis e DELETE |
| F522-RF04 | Smoke/load k6 sem endpoints externos | Scripts k6 e README |
| F522-RF05 | Metas separadas de resultados medidos | PÃ¡gina e documentaÃ§Ã£o |
| F522-RF06 | Preservar i18n, temas, acessibilidade e bundle | Checks existentes e build |

## Fora de escopo
Formulário de contato (exigiria backend), status de disponibilidade, barras de habilidade, dashboards com métricas inventadas, deploy automático.
# F5.2.3 — Requisitos do estudo de caso Santiago Trip

- RQ-F523-01: apresentar o estudo em PT/EN por rota dedicada, com navegação de volta e troca de idioma preservando o slug.
- RQ-F523-02: separar fatos confirmados, limitações e resultados históricos, sempre com versão, commit, data, ambiente e escopo.
- RQ-F523-03: descrever somente funcionalidades verificadas: itinerário, atividades, regras de data/hora, temas, responsividade e automação.
- RQ-F523-04: não publicar URL privada, dados pessoais da viagem, endereços, reservas, documentos, passagens, valores ou credenciais.
- RQ-F523-05: manter o conteúdo lazy-loaded, acessível, responsivo, sem dependências novas e dentro do orçamento de bundle.

## F5.2.4 — Big Data & Data Quality

- REQ-F524-01: apresentar uma página PT/EN lazy-loaded sobre o pipeline ETL verificado.
- REQ-F524-02: diferenciar implementação, evidência histórica, execução local e proposta futura.
- REQ-F524-03: descrever Data Quality, schema, nulos, duplicidades, SQL, linhagem e riscos sem expor dados brutos.
- REQ-F524-04: publicar somente métricas com fonte, commit, data, ambiente e escopo.
- REQ-F524-05: preservar temas, acessibilidade, responsividade, orçamento de bundle e privacidade.
- REQ-F524-06: não modificar o projeto original, não acessar produção e não executar Terraform apply.
## F5.3 — Quality Engineering Dashboard

- REQ-F53-01: disponibilizar `/pt/quality/` e `/en/quality/` como rotas estáticas lazy-loaded.
- REQ-F53-02: centralizar evidências tipadas com projeto, métrica, valor, data, versão, ferramenta, ambiente, fonte, escopo, limitação e status.
- REQ-F53-03: diferenciar cenários E2E lógicos de execuções nos três navegadores, sem somar resultados de projetos diferentes.
- REQ-F53-04: identificar resultados locais, históricos e demonstrativos; métricas k6 não são SLAs.
- REQ-F53-05: apresentar matriz dos cinco estudos e quality gates sem consulta a APIs externas em runtime.
- REQ-F53-06: preservar i18n, temas, acessibilidade, responsividade, reduced motion, privacidade e bundle de até 256 kB.

## F5.2.5 — Olist API & Automated API Testing

- REQ-F525-01: apresentar uma página PT/EN lazy-loaded sobre a análise verificável do repositório público Olist API.
- REQ-F525-02: diferenciar implementação presente, contrato do README, cenários executados e cenários apenas planejados.
- REQ-F525-03: registrar commit, versão, Java, Spring Boot, Maven e resultado real de `mvn test` sem inventar cobertura.
- REQ-F525-09: diferenciar o estado original, o defeito de compilação e a correção experimental realizada somente em cópia isolada.
- REQ-F525-10: registrar os 6 testes de Bean Validation executados nos models, sem declarar testes de endpoints REST.
- REQ-F525-04: descrever models, repositories, MongoDB, validações e exceções sem publicar credenciais, datasets ou conexões remotas.
- REQ-F525-05: cobrir CRUD, integridade, validação, filtros, importação e contratos como estratégia proposta quando não executáveis.
- REQ-F525-06: preservar temas, acessibilidade, responsividade, lazy loading, i18n e orçamento de bundle.
- REQ-F525-07: não modificar o repositório original, não conectar a produção e não iniciar F5.3/F5.4.
