# Meu log de TDD — Mostra o resultado parcial sem contar perguntas não respondidas

## Cenário

- Dado uma tentativa inválida na primeira pergunta
- Quando acerto a primeira, erro a segunda e encerro antes da terceira
- Então vejo `Resultado parcial: 1 de 2 acertos. 1 sem resposta.` e `Para revisar: 2.`

## RED

Mantive só o teste no commit `343b189 test: red — exige resumo de sessão interrompida`. O terminal descartava entradas inválidas, mas o resumo só aparecia ao terminar todas as perguntas.

Rodei `node --test --test-reporter=tap tests/resumo.test.js`. O comando saiu com código 1. Reproduzo a saída TAP com caminhos absolutos locais e espaços finais removidos.

```text
TAP version 13
# Subtest: Mostra os acertos ao terminar o quiz
ok 1 - Mostra os acertos ao terminar o quiz
  ---
  duration_ms: 115.6815
  type: 'test'
  ...
# Subtest: Indica quais perguntas preciso revisar
ok 2 - Indica quais perguntas preciso revisar
  ---
  duration_ms: 114.3913
  type: 'test'
  ...
# Subtest: Mostra o resultado parcial sem contar perguntas não respondidas
not ok 3 - Mostra o resultado parcial sem contar perguntas não respondidas
  ---
  duration_ms: 111.7632
  type: 'test'
  location: 'tests\\resumo.test.js:41:1'
  failureType: 'testCodeFailure'
  error: |-
    The input did not match the regular expression /Resultado parcial: 1 de 2 acertos\. 1 sem resposta\./. Input:

    '\n' +
      '1. Quais são os três componentes de um prompt segundo o livro?\n' +
      '  A) Título, modelo e quantidade de tokens\n' +
      '  B) Instrução, resposta esperada e contexto\n' +
      '  C) Ferramentas, memória e histórico\n' +
      '  D) Exemplo, pesquisa e revisão\n' +
      'Sua resposta: Escolha uma das alternativas da pergunta.\n' +
      'Sua resposta: Acertou! A instrução diz o que fazer, a resposta esperada indica o que deve voltar e o contexto dá as informações para a tarefa. [PDF Prompt], p. 48.\n' +
      '\n' +
      '2. Onde registrar uma regra do projeto para ela estar disponível em uma nova sessão?\n' +
      '  A) Na última mensagem da sessão anterior\n' +
      '  B) No título da conversa\n' +
      '  C) No arquivo CLAUDE.md do projeto\n' +
      '  D) Em um resultado de busca\n' +
      'Sua resposta: A resposta é C. Os slides mostram que a regra escrita no arquivo do projeto fica disponível na nova sessão. [Slides Context], slides 33–35.\n' +
      '\n' +
      '3. Como um subagente ajuda quando uma tarefa exige explorar muitos arquivos?\n' +
      '  A) Aumenta a capacidade da janela do agente principal\n' +
      '  B) Copia todo o histórico da exploração para a conversa principal\n' +
      '  C) Salva automaticamente as regras em um arquivo do projeto\n' +
      '  D) Faz a exploração em contexto próprio e devolve o resultado\n' +
      'Sua resposta: '

  code: 'ERR_ASSERTION'
  name: 'AssertionError'
  expected:
  actual: |-

    1. Quais são os três componentes de um prompt segundo o livro?
      A) Título, modelo e quantidade de tokens
      B) Instrução, resposta esperada e contexto
      C) Ferramentas, memória e histórico
      D) Exemplo, pesquisa e revisão
    Sua resposta: Escolha uma das alternativas da pergunta.
    Sua resposta: Acertou! A instrução diz o que fazer, a resposta esperada indica o que deve voltar e o contexto dá as informações para a tarefa. [PDF Prompt], p. 48.

    2. Onde registrar uma regra do projeto para ela estar disponível em uma nova sessão?
      A) Na última mensagem da sessão anterior
      B) No título da conversa
      C) No arquivo CLAUDE.md do projeto
      D) Em um resultado de busca
    Sua resposta: A resposta é C. Os slides mostram que a regra escrita no arquivo do projeto fica disponível na nova sessão. [Slides Context], slides 33–35.

    3. Como um subagente ajuda quando uma tarefa exige explorar muitos arquivos?
      A) Aumenta a capacidade da janela do agente principal
      B) Copia todo o histórico da exploração para a conversa principal
      C) Salva automaticamente as regras em um arquivo do projeto
      D) Faz a exploração em contexto próprio e devolve o resultado
    Sua resposta:
  operator: 'match'
  stack: |-
    TestContext.<anonymous> (tests\resumo.test.js:49:10)
    Test.runInAsyncScope (node:async_hooks:226:14)
    Test.run (node:internal/test_runner/test:1402:25)
    Test.processPendingSubtests (node:internal/test_runner/test:974:18)
    Test.postRun (node:internal/test_runner/test:1542:19)
    Test.run (node:internal/test_runner/test:1467:12)
    async Test.processPendingSubtests (node:internal/test_runner/test:974:7)
  ...
1..3
# tests 3
# suites 0
# pass 2
# fail 1
# cancelled 0
# skipped 0
# todo 0
# duration_ms 477.9851
```

## GREEN

`a022078 feat: green — mostra o resultado parcial`. Calculei as perguntas pendentes e usei apenas as respostas válidas no denominador. Mantive os números das questões erradas separados.

Rodei o mesmo comando e obtive código 0.

```text
TAP version 13
# Subtest: Mostra os acertos ao terminar o quiz
ok 1 - Mostra os acertos ao terminar o quiz
  ---
  duration_ms: 79.1609
  type: 'test'
  ...
# Subtest: Indica quais perguntas preciso revisar
ok 2 - Indica quais perguntas preciso revisar
  ---
  duration_ms: 63.5955
  type: 'test'
  ...
# Subtest: Mostra o resultado parcial sem contar perguntas não respondidas
ok 3 - Mostra o resultado parcial sem contar perguntas não respondidas
  ---
  duration_ms: 93.5946
  type: 'test'
  ...
1..3
# tests 3
# suites 0
# pass 3
# fail 0
# cancelled 0
# skipped 0
# todo 0
# duration_ms 339.6518
```

## REFACTOR

Registrei apenas os dois passos porque o código que passou já era suficiente para o cenário.

## Ordem no Git

Filtrei o histórico pelos dois arquivos com `git log --oneline 343b189^..a022078 -- tests/resumo.test.js src/quiz.js`. A linha mais antiga vem por último.

```text
a022078 feat: green — mostra o resultado parcial
343b189 test: red — exige resumo de sessão interrompida
```
