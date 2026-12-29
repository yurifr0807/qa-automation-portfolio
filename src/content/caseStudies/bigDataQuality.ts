export const bigDataQualityCaseStudy = {
  reviewedDate: "29/12/2026",
  currentCommit: "67c3a58",
  historicalCommit: "b28f88d",
  historicalTests: "99 passed",
  documentedLocalTests: "103 passed, 1 deselected",
  localTests: "112 passed, 11 skipped",
  localPython: "3.13.7",
  localPytest: "9.2.0",
  source: "Repositório público projeto-big-data, analisado localmente",
  sourceDate: "29/12/2026",
  scope: "Código, documentação e testes versionados; sem dados brutos e sem banco remoto",
  pipeline: ["Extração", "Transformação", "Validação", "Carga SQL"],
  historicalEvidence: [
    { label: "Validação histórica", value: "99 passed in 22.48s", scope: "commit b28f88d" },
    {
      label: "Reprodução documentada",
      value: "103 passed, 1 deselected in 19.56s",
      scope: "sem integração Aiven",
    },
    {
      label: "Execução local nova",
      value: "112 passed, 11 skipped in 12.65s",
      scope: "commit 67c3a58; dados e DB ausentes",
    },
  ],
  risks: [
    [
      "Schema e tipos",
      "Colunas obrigatórias, tipos numéricos e vocabulário controlado",
      "Verificado",
    ],
    [
      "Nulos e missingness",
      "Nulos estruturais separados de categorias não informadas",
      "Verificado",
    ],
    ["Duplicidades", "Remoção somente de duplicatas exatas e registro da contagem", "Verificado"],
    [
      "Integridade SQL",
      "Carga em lotes, transação, FK e consultas ponderadas",
      "Implementado; banco remoto não reexecutado",
    ],
    [
      "Privacidade",
      "Supressão de grupos pequenos e não publicação de datasets",
      "Risco residual documentado",
    ],
  ],
} as const;
