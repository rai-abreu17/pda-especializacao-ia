# Meu log de TDD — Indica quais perguntas preciso revisar

## Cenário

- Dado o quiz com três perguntas
- Quando erro a primeira e a terceira e acerto a segunda
- Então vejo `Resultado: 1 de 3 acertos.` e `Para revisar: 1, 3.`

## RED

Mantive só o teste no commit `54cd9c0 test: red — exige a lista de questões para revisar`. O placar já estava correto. A falha foi na lista de questões para revisar.

Rodei `node --test --test-reporter=tap tests/resumo.test.js`. O comando saiu com código 1. Reproduzo a saída TAP com caminhos absolutos locais e espaços finais removidos.

```text
TAP version 13
# Subtest: Mostra os acertos ao terminar o quiz
ok 1 - Mostra os acertos ao terminar o quiz
  ---
  duration_ms: 104.2001
  type: 'test'
  ...
# Subtest: Indica quais perguntas preciso revisar
not ok 2 - Indica quais perguntas preciso revisar
  ---
  duration_ms: 97.3128
  type: 'test'
  location: 'tests\\resumo.test.js:29:1'
  failureType: 'testCodeFailure'
  error: |-
    The input did not match the regular expression /Para revisar: 1, 3\./. Input:

    '\n' +
      '1. Quais são os três componentes de um prompt segundo o livro?\n' +
      '  A) Título, modelo e quantidade de tokens\n' +
      '  B) Instrução, resposta esperada e contexto\n' +
      '  C) Ferramentas, memória e histórico\n' +
      '  D) Exemplo, pesquisa e revisão\n' +
      'Sua resposta: A resposta é B. A instrução diz o que fazer, a resposta esperada indica o que deve voltar e o contexto dá as informações para a tarefa. [PDF Prompt], p. 48.\n' +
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
      'Sua resposta: A resposta é D. A exploração fica no contexto do subagente, e o agente principal recebe o resultado. [Vídeo], 00:02:00, Sub-agents em Ação.\n' +
      'Resultado: 1 de 3 acertos.\n'

  code: 'ERR_ASSERTION'
  name: 'AssertionError'
  expected:
  actual: |-

    1. Quais são os três componentes de um prompt segundo o livro?
      A) Título, modelo e quantidade de tokens
      B) Instrução, resposta esperada e contexto
      C) Ferramentas, memória e histórico
      D) Exemplo, pesquisa e revisão
    Sua resposta: A resposta é B. A instrução diz o que fazer, a resposta esperada indica o que deve voltar e o contexto dá as informações para a tarefa. [PDF Prompt], p. 48.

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
    Sua resposta: A resposta é D. A exploração fica no contexto do subagente, e o agente principal recebe o resultado. [Vídeo], 00:02:00, Sub-agents em Ação.
    Resultado: 1 de 3 acertos.

  operator: 'match'
  stack: |-
    TestContext.<anonymous> (tests\resumo.test.js:38:10)
    Test.runInAsyncScope (node:async_hooks:226:14)
    Test.run (node:internal/test_runner/test:1402:25)
    Test.processPendingSubtests (node:internal/test_runner/test:974:18)
    Test.postRun (node:internal/test_runner/test:1542:19)
    Test.run (node:internal/test_runner/test:1467:12)
    async startSubtestAfterBootstrap (node:internal/test_runner/harness:387:3)
  ...
1..2
# tests 2
# suites 0
# pass 1
# fail 1
# cancelled 0
# skipped 0
# todo 0
# duration_ms 334.3924
```

## GREEN

`16f3f24 feat: green — lista as questões para revisar`. Guardei os números das perguntas erradas em ordem e mostrei a lista após o placar.

Rodei o mesmo comando e obtive código 0.

```text
TAP version 13
# Subtest: Mostra os acertos ao terminar o quiz
ok 1 - Mostra os acertos ao terminar o quiz
  ---
  duration_ms: 108.9711
  type: 'test'
  ...
# Subtest: Indica quais perguntas preciso revisar
ok 2 - Indica quais perguntas preciso revisar
  ---
  duration_ms: 106.0967
  type: 'test'
  ...
1..2
# tests 2
# suites 0
# pass 2
# fail 0
# cancelled 0
# skipped 0
# todo 0
# duration_ms 361.412
```

## REFACTOR

Registrei apenas os dois passos porque o código que passou já era suficiente para o cenário.

## Ordem no Git

Filtrei o histórico pelos dois arquivos com `git log --oneline 54cd9c0^..16f3f24 -- tests/resumo.test.js src/quiz.js`. A linha mais antiga vem por último.

```text
16f3f24 feat: green — lista as questões para revisar
54cd9c0 test: red — exige a lista de questões para revisar
```
