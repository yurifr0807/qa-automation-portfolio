# QA Automation & Performance — ambiente demonstrativo

Este diretório contém uma API local isolada e inteiramente sintética para demonstrar automação de API REST com Playwright, TypeScript e performance com k6. Nenhum endpoint de terceiro ou sistema de empregador é utilizado.

## Execução

Na raiz do repositório:

```bash
npm run demo:test
```

O comando sobe a API em `127.0.0.1:4174`, executa a suíte separada e encerra o servidor ao final. A suíte cria, consulta, lista e exclui seus próprios registros determinísticos.

Com k6 instalado, mantenha a API em outro terminal (`node demo/qa-automation-performance/server.mjs`) e execute:

```bash
npm run demo:k6:smoke
npm run demo:k6:load
```

`BASE_URL` pode substituir o endereço local, mas deve apontar somente para esta API demonstrativa. Os thresholds são metas iniciais do laboratório (`http_req_failed < 2%` e `http_req_duration p95 < 5s`), não SLAs nem resultados de uma empresa. A carga exclui cada registro após usá-lo; ao interromper uma execução, encerre o processo da API para descartar a massa em memória.
