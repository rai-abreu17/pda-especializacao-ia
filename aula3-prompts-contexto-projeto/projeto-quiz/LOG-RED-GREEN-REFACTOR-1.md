# Meu log de TDD — Mostra os acertos ao terminar o quiz

## Cenário

- Dado o banco do quiz com três perguntas
- Quando respondo às três corretamente
- Então vejo `Resultado: 3 de 3 acertos.`

## RED

Mantive só o teste no commit `39baf0d test: red — exige placar ao terminar o quiz`. O terminal corrigia cada pergunta e encerrava sem mostrar a soma.

Rodei `node --test --test-reporter=tap tests/resumo.test.js`. O comando saiu com código 1. Reproduzo a saída TAP com caminhos absolutos locais e espaços finais removidos.

```text
TAP version 13
# Subtest: Mostra os acertos ao terminar o quiz
not ok 1 - Mostra os acertos ao terminar o quiz
  ---
  duration_ms: 131.3719
  type: 'test'
  location: 'tests\\resumo.test.js:18:1'
  failureType: 'testCodeFailure'
  error: |-
    The input did not match the regular expression /Resultado: 3 de 3 acertos\./. Input:

    '\n' +
      '1. Quais são os três componentes de um prompt segundo o livro?\n' +
      '  A) Título, modelo e quantidade de tokens\n' +
      '  B) Instrução, resposta esperada e contexto\n' +
      '  C) Ferramentas, memória e histórico\n' +
      '  D) Exemplo, pesquisa e revisão\n' +
      'Sua resposta: Acertou! A instrução diz o que fazer, a resposta esperada indica o que deve voltar e o contexto dá as informações para a tarefa. [PDF Prompt], p. 48.\n' +
      '\n' +
      '2. Onde registrar uma regra do projeto para ela estar disponível em uma nova sessão?\n' +
      '  A) Na última mensagem da sessão anterior\n' +
      '  B) No título da conversa\n' +
      '  C) No arquivo CLAUDE.md do projeto\n' +
      '  D) Em um resultado de busca\n' +
      'Sua resposta: Acertou! Os slides mostram que a regra escrita no arquivo do projeto fica disponível na nova sessão. [Slides Context], slides 33–35.\n' +
      '\n' +
      '3. Como um subagente ajuda quando uma tarefa exige explorar muitos arquivos?\n' +
      '  A) Aumenta a capacidade da janela do agente principal\n' +
      '  B) Copia todo o histórico da exploração para a conversa principal\n' +
      '  C) Salva automaticamente as regras em um arquivo do projeto\n' +
      '  D) Faz a exploração em contexto próprio e devolve o resultado\n' +
      'Sua resposta: Acertou! A exploração fica no contexto do subagente, e o agente principal recebe o resultado. [Vídeo], 00:02:00, Sub-agents em Ação.\n'

  code: 'ERR_ASSERTION'
  name: 'AssertionError'
  expected:
  actual: |-

    1. Quais são os três componentes de um prompt segundo o livro?
      A) Título, modelo e quantidade de tokens
      B) Instrução, resposta esperada e contexto
      C) Ferramentas, memória e histórico
      D) Exemplo, pesquisa e revisão
    Sua resposta: Acertou! A instrução diz o que fazer, a resposta esperada indica o que deve voltar e o contexto dá as informações para a tarefa. [PDF Prompt], p. 48.

    2. Onde registrar uma regra do projeto para ela estar disponível em uma nova sessão?
      A) Na última mensagem da sessão anterior
      B) No título da conversa
      C) No arquivo CLAUDE.md do projeto
      D) Em um resultado de busca
    Sua resposta: Acertou! Os slides mostram que a regra escrita no arquivo do projeto fica disponível na nova sessão. [Slides Context], slides 33–35.

    3. Como um subagente ajuda quando uma tarefa exige explorar muitos arquivos?
      A) Aumenta a capacidade da janela do agente principal
      B) Copia todo o histórico da exploração para a conversa principal
      C) Salva automaticamente as regras em um arquivo do projeto
      D) Faz a exploração em contexto próprio e devolve o resultado
    Sua resposta: Acertou! A exploração fica no contexto do subagente, e o agente principal recebe o resultado. [Vídeo], 00:02:00, Sub-agents em Ação.

  operator: 'match'
  stack: |-
    TestContext.<anonymous> (tests\resumo.test.js:26:10)
    Test.runInAsyncScope (node:async_hooks:226:14)
    Test.run (node:internal/test_runner/test:1402:25)
    Test.start (node:internal/test_runner/test:1262:17)
    startSubtestAfterBootstrap (node:internal/test_runner/harness:387:17)
  ...
1..1
# tests 1
# suites 0
# pass 0
# fail 1
# cancelled 0
# skipped 0
# todo 0
# duration_ms 299.2712
```

## GREEN

`8a9872c feat: green — mostra acertos ao terminar o quiz`. Contei os acertos e mostrei o placar ao completar o quiz.

Rodei o mesmo comando e obtive código 0.

```text
TAP version 13
# Subtest: Mostra os acertos ao terminar o quiz
ok 1 - Mostra os acertos ao terminar o quiz
  ---
  duration_ms: 75.1053
  type: 'test'
  ...
1..1
# tests 1
# suites 0
# pass 1
# fail 0
# cancelled 0
# skipped 0
# todo 0
# duration_ms 170.5677
```

## REFACTOR

Registrei apenas os dois passos porque o código que passou já era suficiente para o cenário.

## Ordem no Git

Filtrei o histórico pelos dois arquivos com `git log --oneline 39baf0d^..8a9872c -- tests/resumo.test.js src/quiz.js`. A linha mais antiga vem por último.

```text
8a9872c feat: green — mostra acertos ao terminar o quiz
39baf0d test: red — exige placar ao terminar o quiz
```
