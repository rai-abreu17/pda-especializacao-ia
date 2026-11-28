# Minha entrega da Aula 15 — Testes e quality gates

## O que comprovo com os testes

Transformei três [cenários BDD](CENARIOS-BDD.md) em testes que executam o quiz pelo terminal. Os cenários foram reconstruídos para este projeto porque encontrei o template da Semana 6, sem os três cenários preenchidos do quiz. Cada teste foi executado e commitado antes da implementação correspondente.

| Cenário | RED | GREEN |
| --- | --- | --- |
| Mostra os acertos ao terminar o quiz | `39baf0d` | `8a9872c` |
| Indica quais perguntas preciso revisar | `54cd9c0` | `16f3f24` |
| Mostra o resultado parcial sem contar perguntas não respondidas | `343b189` | `a022078` |

Guardei as saídas e a ordem dos commits nos três logs ligados aos cenários. Usei o [entregável da Semana 8](../../aula15-verificadores/ENTREGAVEL.md) e o [template de log](../../aula15-verificadores/starter/red-green-refactor-log-TEMPLATE.md).

## Como corrigi um teste fraco

O teste de minúsculas comparava duas chamadas à mesma função.

```js
assert.deepEqual(conferirResposta(pergunta, 'b'), conferirResposta(pergunta, 'B'));
```

Em uma cópia descartável, troquei `correta: letra === pergunta.gabarito` por `correta: false`. Rodei `node --test --test-name-pattern="aceita a letra" tests/quiz.test.js`. O teste antigo passou com a mutação porque as duas chamadas devolviam o mesmo erro. A suíte já tinha um teste diferente para o caso em maiúsculas. Aqui eu medi a capacidade do teste específico de detectar uma regressão.

Fixei o esperado em `{ valida: true, correta: true, explicacao: pergunta.explicacao }`. O teste corrigido falhou com `correta: false` na cópia e passou depois que restaurei a implementação. Relacionei esse caso à [cobertura sem verificação do comportamento](../../aula15-verificadores/starter/teste-que-nao-prova-nada-exemplos.md).

## Como uso os guias e os sensores

| Função no harness | Como apliquei no quiz |
| --- | --- |
| **Feedforward (guias)** | Uso os cenários para dizer ao agente, antes da mudança, como um placar completo ou parcial deve se comportar. Uso `AGENTS.md` para orientar a leitura, a edição e a execução de testes. |
| **Feedback (sensores)** | Uso lint para regras de código, checagem de tipos para inconsistências, build para verificar a geração do programa, testes para comportamento e auditoria para alertas de dependências. O CI executa os sensores no GitHub e publica seus resultados como checks. A proteção de branch usa esses resultados para decidir se a mudança pode entrar. |

Usei a distinção de Birgitta Böckeler entre guias e sensores. O mesmo cenário escrito é um guia quando orienta a mudança. A execução automatizada desse cenário vira um sensor ao mostrar o comportamento observado. [Harness engineering for coding agent users](https://www.martinfowler.com/articles/harness-engineering.html).

Na Semana 11, o slide S20 aplica esse raciocínio à saída de uma LLM. Eu uso prompt e esquema para orientar o modelo, depois valido em código o que ele devolve e uso o resultado para aceitar, tentar de novo ou encerrar. O slide S22 acrescenta **evals como sexto sensor** para o comportamento não determinístico. Os três testes BDD deste quiz verificam um comportamento determinístico. Usei os slides S20–S23 da [Semana 11](../../aula21-software-com-llm-dentro/SLIDES-OUTLINE.md).

## Como explico isso ao dono do negócio

Coloquei checagens automáticas entre uma proposta de mudança e a versão principal do quiz. Se uma checagem obrigatória falhar, a proposta fica parada até que alguém corrija o problema. Assim, consigo detectar, por exemplo, quando o quiz deixa de mostrar o que o aluno precisa revisar, mesmo que quem fez a mudança tenha esquecido de testar. A checagem roda toda vez que há uma mudança no código.

No quiz, espero que o teste de comportamento seja o sensor mais útil. Um placar errado pode aparecer normalmente na tela e passar por checagens de formatação ou de tipos. A comparação com um resultado esperado revela esse erro.

## Como reproduzo os gates

```text
npm ci --ignore-scripts
npm ci --prefix mcp-server --ignore-scripts
npm run verify
npm audit --audit-level=high
npm audit --prefix mcp-server --audit-level=high
```

O build gera o quiz de terminal e o banco em `dist/`. Posso rodar a versão gerada com `node dist/src/quiz.js`. O lint e a checagem de tipos também abrangem o código-fonte do MCP e a suíte inclui testes via stdio.

A primeira auditoria encontrou alertas altos no SDK do MCP e no Zod. Atualizei o SDK de 2.1.0 para 2.4.0 e o Zod de 4.2.0 para 4.6.7. Reexecutei os quatro gates, com dez testes aprovados, e obtive `found 0 vulnerabilities` nas duas auditorias. Também executei o quiz gerado e vi o placar de três acertos.

## Como comprovei o bloqueio no GitHub

O [primeiro CI](https://github.com/rai-abreu17/pda-especializacao-ia/actions/runs/46185306472) passou nos cinco checks da branch. Ativei o [ruleset Quality gates do quiz](https://github.com/rai-abreu17/pda-especializacao-ia/rules/28306927) em `main`. Ele exige PR e os checks de lint, tipos, build, testes e auditoria do GitHub Actions.

No [PR #5](https://github.com/rai-abreu17/pda-especializacao-ia/pull/5), alterei temporariamente a expectativa do placar de três para quatro acertos no commit `d256418`. O [job Quiz - Test](https://github.com/rai-abreu17/pda-especializacao-ia/actions/runs/46185497018/job/141104352306) falhou. Confirmei que o GitHub devolveu `mergeStateStatus: BLOCKED` e que o botão de merge estava desativado. Guardei a [captura do bloqueio](evidencias/merge-bloqueado-aula15.jpeg) e restaurei a expectativa correta.

A revisão diferencial de dependências também falhou nessa primeira execução do PR, com HTTP 403. Confirmei que a API do GitHub documenta esse comportamento em forks e condicionei a revisão diferencial a repositórios independentes. Mantive `npm audit --audit-level=high` para o quiz e para o MCP em todos os pushes e PRs, como check obrigatório. [API de revisão de dependências do GitHub](https://docs.github.com/en/rest/dependency-graph/dependency-review#get-a-diff-of-the-dependencies-between-commits).

## O que ficou pendente

A conclusão do bloco da Alura ficou sem confirmação. O envio pelo formulário fica a cargo de quem entrega a atividade.
