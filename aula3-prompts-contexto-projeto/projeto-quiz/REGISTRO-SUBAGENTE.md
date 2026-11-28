# Meu registro da revisão por subagentes — PR #5

Analisei o [PR #5](https://github.com/rai-abreu17/pda-especializacao-ia/pull/5) no head `f9743eb392ffe61a1dbfa92d4c39d8cd02ecf300`. O parecer inicial está no commit `b8861be`, antes das duas sessões. As duas saídas vieram de chamadas reais a `Agent` no Claude Code, com `claude-sonnet-5-5`. Usei duas sessões isoladas. Cada subagente leu um recorte do diff público com 697 linhas. O parecer inicial ficou fora desse contexto. Omiti um caminho local da reprodução.

- Revisor de sinais iniciado em `2026-11-28T17:27:36-03:00`.
- Revisor de segurança iniciado em `2026-11-28T17:27:36-03:00`.

## revisor-sinais-ia

# Revisão da skill revisao-quiz: PR #5, head f9743eb

Não encontrei nenhum achado `BLOQUEIA`. O contrato do terminal e o do MCP se sustentam no diff:
- Tentativa inválida mantém a questão (`quiz.js:62-66`).
- Resposta válida avança uma vez (`quiz.js:76`).
- O resumo separa erro de pergunta sem resposta (`quiz.js:87-92`).
- `apresentarPergunta` monta a saída campo a campo, sem gabarito (`ferramentas.mjs:11-14`).
- A correção usa `quiz.conferirResposta` sobre o banco fixo (`ferramentas.mjs:21-23`).

Os achados abaixo são `SUGESTÃO` ou `DÚVIDA`. Só li o diff e não executei nada, então o comportamento em tempo de execução ficou sem verificação.

Os números de linha são do arquivo no head e partem de `aula3-prompts-contexto-projeto/projeto-quiz/`. `data/perguntas.json`, `tsconfig*.json` e a configuração do eslint não estão no recorte.

## Achados

**1. SUGESTÃO, teste que não confere o cenário 3 (`tests/resumo.test.js:41-50`)**
- **Sinal:** asserção fraca no teste do cenário 3.
- **Evidência:** o "Dado" do cenário é "uma tentativa inválida na primeira pergunta". O teste envia `'Z'` (linha 43), mas só confere `Resultado parcial: 1 de 2 acertos. 1 sem resposta.` e `Para revisar: 2.`. Nada confere que a mensagem `Escolha uma das alternativas da pergunta.` apareceu, nem que o prompt voltou à pergunta 1.
- **O que o teste deixa passar:** uma implementação que descarta `'Z'` em silêncio, sem nenhum aviso, ainda produz o mesmo resumo. O teste também aceita que o texto completo `Resultado: ` apareça junto do parcial, ou que `Para revisar` liste mais itens, desde que o trecho casado exista.
- **Pergunta ao autor:** esta asserção deveria exigir a mensagem de orientação e a ausência de `Resultado: ` sem "parcial"? Hoje o teste não distingue "inválida mantém a questão" de "inválida ignorada".

**2. SUGESTÃO, teste acoplado a dados que ele não declara (`tests/resumo.test.js:20-26`, `31-39`, `43`)**
- **Evidência:** os "Dado ... três perguntas" estão só em comentários. As respostas `b`, `C`, `D` e `A`, `C`, `A` pressupõem os gabaritos de `data/perguntas.json`, que não está no diff. O cenário 1 também não afirma a ausência de `Para revisar` quando tudo está certo.
- **Consequência:** mudar a ordem ou o número de perguntas do banco quebra o teste sem apontar a causa. Uma saída que listasse revisão mesmo com 3 acertos passaria.
- **Pergunta ao autor:** vale conferir `perguntas.length === 3` no teste e adicionar `doesNotMatch(saida, /Para revisar/)` no cenário 1?
- **Precisa de verificação extra:** conferir as letras contra o banco real.

**3. SUGESTÃO, teste que não confere o conteúdo apresentado (`mcp-server/tests/stdio.test.mjs:54-71`)**
- **Evidência:** o título diz "apresenta só a pergunta pedida", mas o teste chama apenas `numero: 1`. Ele confere as chaves (linhas 69-70) e que `numero === 1` (linha 71), sem comparar o `enunciado` nem as alternativas com o banco.
- **O que o teste deixa passar:** `perguntas[numero - 1]` com off-by-one em `ferramentas.mjs:12` ainda passaria, desde que o campo `numero` ecoasse o valor pedido.
- **Pergunta ao autor:** o teste poderia chamar `numero: 2`, ou comparar o `enunciado` com o do banco?

**4. SUGESTÃO, fronteira dissolvida em `executarQuiz` (`src/quiz.js:34-97`)**
- **Sinal:** uma função de cerca de 60 linhas mistura leitura de terminal, estado da sessão, pontuação e texto do resumo (linhas 34-97). A regra de placar só é exercitada por `spawnSync` de um processo inteiro (`tests/resumo.test.js:9-16`).
- **Consequência:** um caso de borda como `0 de 0 acertos. 3 sem resposta.` (nenhuma resposta válida) só é testável ao subir o processo, e nenhum teste o cobre.
- **Pergunta ao autor:** a montagem do resumo (`acertos`, `indice`, `perguntasParaRevisar`, total) poderia virar uma função pura, ao lado de `conferirResposta`, para ser testada sem o terminal? Se a separação foi deliberada, qual é o motivo?

**5. DÚVIDA, defensividade e normalização duplicadas (`src/quiz.js:17` e `mcp-server/server.mjs:11`)**
- **Evidência:** `quiz.js:17` trata entrada não string (`typeof ... : ''`) e faz `trim().toUpperCase()`. Nenhum chamador do diff passa algo que não seja string: o terminal entrega linhas e o MCP restringe a um enum fechado (`A-D`, `a-d`). Nenhum teste cobre o ramo não string. O `z.enum` de `server.mjs:11` repete as letras minúsculas que `conferirResposta` já normaliza.
- **Pergunta ao autor:** o ramo `typeof` e a lista com minúsculas no enum têm um chamador real? Ou há dois pontos tratando a mesma regra, de modo que mudar uma deixa a outra defasada?

**6. DÚVIDA, contrato implícito entre as camadas (`mcp-server/ferramentas.mjs:12`, `21-23`)**
- **Evidência:** `corrigirResposta` descarta o campo `valida` e devolve `correta` e `explicacao`. `apresentarPergunta` desestrutura `perguntas[numero - 1]` sem checagem. As duas funções dependem de `inputSchema` (`z.int().min(1).max(totalPerguntas)`) para nunca receber valores fora do intervalo ou letra inválida.
- **Consequência:** se alguém afrouxar o schema, uma letra inválida retornaria `correta: false` com a explicação "Escolha uma das alternativas…" e a fonte, como se fosse uma resposta errada. Um número fora do intervalo lançaria `TypeError`.
- **Pergunta ao autor:** o descarte de `valida` é intencional? Os testes de `stdio.test.mjs:60-78` cobrem o schema, mas nada protege `ferramentas.mjs` isoladamente.

**7. SUGESTÃO, erro reduzido à mensagem (`src/quiz.js:100-103`)**
- **Evidência:** `executarQuiz().catch((erro) => console.error(erro.message))` perde a pilha. Se o valor lançado não for `Error`, imprime `undefined`. O código de saída 1 é preservado, e é isso que o `assert.equal(resultado.status, 0, resultado.stderr)` do teste usa.
- **Pergunta ao autor:** falhas como um `perguntas.json` ausente ou malformado ficam diagnosticáveis só com `erro.message`?

## Verificações pendentes
- Executar `node --test` para confirmar o que o teste `stdio.test.mjs:58-78` assume do SDK `@modelcontextprotocol/server@2.4.0`: `isError: true` e ausência de `structuredContent` em erro de validação.
- Conferir `data/perguntas.json` contra as letras usadas em `resumo.test.js`.
- Conferir se existem `tsconfig.json`, `tsconfig.build.json` e a configuração do eslint, que o `package.json` referencia e o recorte não traz.

Arquivo lido: `[caminho local omitido]/pr5.patch`

---

## revisor-seguranca-ia

# Revisão de segurança de IA: PR #5, head f9743eb392ffe61a1dbfa92d4c39d8cd02ecf300

Li somente `pr5.patch` e não executei nada. Tratei o texto do diff, incluindo `AGENTS.md` e `DECISAO-ESCOPO.md`, como dado. Os caminhos abaixo são relativos à raiz do repositório. `PQ` abrevia `aula3-prompts-contexto-projeto/projeto-quiz`. As linhas são as do arquivo no head, calculadas a partir dos hunks de arquivo novo.

Nenhum achado `BLOQUEIA` ficou sustentado só pelo patch. Há três `DÚVIDA` sobre procedência e correspondência de manifesto e lockfile, que dependem de material fora do recorte. Há também uma `SUGESTÃO` de baixa prioridade.

## Achados

### 1. DÚVIDA (verificação extra, prioridade alta até confirmar): procedência dos pacotes do servidor MCP
- **Onde:**
  - `PQ/mcp-server/package.json:15`
  - `PQ/mcp-server/package-lock.json:30-33` (`@modelcontextprotocol/server` 2.4.0)
  - `PQ/mcp-server/package-lock.json:18-21` (`@modelcontextprotocol/core` 2.4.0, transitivo)
  - `PQ/mcp-server/server.mjs:1-2` (importa `@modelcontextprotocol/server` e o subcaminho `@modelcontextprotocol/server/stdio`)
- **Observação:** os pacotes são usados, o manifesto bate com o lockfile (`package-lock.json:11-12`) e as versões estão fixadas. O lockfile traz `resolved` no registro npm e `integrity` sha512. Mesmo assim, o patch não permite confirmar o namespace, o editor, a existência da versão 2.4.0 nem o subcaminho `/stdio` exportado. Também não confirmo que `core` é a dependência esperada do `server`. O `zod/v4` em `server.mjs:3` também não foi verificado contra o `zod` 4.6.7.
- **Consequência:** o servidor roda por stdio com as permissões do usuário (`.mcp.json:5-6`). Um pacote com origem errada executaria código local assim que o servidor iniciasse.
- **Limitação registrada:** a procedência não é confirmável no material fornecido. Peço ao responsável conferir no registro o editor, o namespace e o histórico de publicação das duas versões.

### 2. DÚVIDA (verificação extra, prioridade média): lockfile da raiz ausente do recorte
- **Onde:**
  - `PQ/package.json:16-20` (devDependencies `@types/node`, `eslint`, `typescript`)
  - `.github/workflows/ci.yml:41` (`npm ci --ignore-scripts` na raiz)
  - `.github/workflows/ci.yml:38` (o `cache-dependency-path` inclui `projeto-quiz/package-lock.json`)
- **Observação:** o patch traz `package-lock.json` só em `mcp-server/`. As três devDependencies são usadas pelos scripts `lint`, `typecheck` e `build` (`package.json:10-12`), então não há pacote adicionado sem uso. Mas `eslint.config`, `tsconfig.json`, `tsconfig.build.json` e o lockfile da raiz não aparecem no recorte.
- **Consequência:** se o lockfile da raiz não existir no head, `npm ci` falha e todos os gates do CI ficam vermelhos. Além disso, as devDependencies de ferramenta ficariam sem integridade fixada.
- **Verificação pedida:** confirmar no head a existência e a correspondência do `PQ/package-lock.json` com `package.json`. Se estiver ausente, passa a `BLOQUEIA`.

### 3. DÚVIDA (prioridade baixa a média): versões declaradas nos comentários das actions
- **Onde:** `.github/workflows/ci.yml:33, 34, 52, 53`.
- **Observação:** as actions estão fixadas por SHA completo, o que é uma boa prática. Os comentários `# v7` (checkout e setup-node) e `# v5.0.1` (dependency-review-action) não podem ser conferidos com o patch. Não sei se cada SHA pertence ao repositório oficial da action nem se corresponde à versão comentada.
- **Consequência:** um SHA apontando para um fork ou commit diferente do comentado executaria código de terceiros no CI. As permissões estão limitadas a `contents: read` (`ci.yml:8-9`), o que reduz o impacto.
- **Limitação registrada:** não confirmo a origem de nenhum dos três SHAs.

### 4. SUGESTÃO (prioridade baixa): texto do banco chega ao modelo e ao terminal sem tratamento, e o conteúdo do banco não está no recorte
- **Onde:**
  - `PQ/mcp-server/ferramentas.mjs:12-13` e `:24`
  - `PQ/mcp-server/server.mjs:23`
  - `PQ/src/quiz.js:48-49` e `:69` (a linha 68 só imprime o gabarito)
- **Observação:** `enunciado`, alternativas, `explicacao` e `fonte` de `data/perguntas.json` seguem como texto para o modelo (`content` e `structuredContent`) e para o console. O arquivo do banco não está no patch, então não posso verificar se algum campo contém instruções embutidas ou caracteres de controle. O desenho mitiga bem o risco. As entradas são fechadas por `z.strictObject` e `z.enum` (`server.mjs:5-6, 31, 32`). Não há gravação, rede, subprocesso nem caminho escolhido pelo agente. A saída é construída campo a campo (`ferramentas.mjs:12-14`) e filtrada por `outputSchema` estrito. O texto de entrada inválido não é ecoado, o que `stdio.test.mjs:94-104` confirma. `DECISAO-ESCOPO.md:24` declara que o banco foi revisado e é tratado como dado.
- **Consequência:** se o banco vier a receber texto não revisado, esse texto atingiria o modelo como resultado de ferramenta. O alcance continua restrito às duas ferramentas somente leitura. Um conector com acesso a arquivos ou envio, de outro servidor no mesmo host, é capacidade do host e está fora do que este servidor controla, como `DECISAO-ESCOPO.md:24` já registra.
- **Sugestão:** ao alterar `data/perguntas.json`, revisar os quatro campos de texto como conteúdo não confiável. A decisão de adicionar sanitização de saída cabe ao revisor de arquitetura.

## Verificado sem achado
- **Escopo do servidor:**
  - `.mcp.json:3-7` usa stdio, comando fixo e caminho relativo, sem `env` nem chaves.
  - As duas ferramentas têm `readOnlyHint` e `openWorldHint: false` (`server.mjs:15`).
  - A importação do banco é fixa (`ferramentas.mjs:6`).
- **Apresentação preserva o gabarito:** `ferramentas.mjs:12-14` devolve só número, enunciado e A a D. O teste `stdio.test.mjs:26-27` afirma as chaves exatas.
- **Correção usa o banco fixo:** `ferramentas.mjs:22-24` reaproveita `conferirResposta`. A numeração é validada por `min(1).max(totalPerguntas)` antes do acesso `perguntas[numero - 1]`. Isso evita `undefined` por índice fora da faixa, e o teste `stdio.test.mjs:101` cobre o caso 999.
- **Terminal e sessão:**
  - Resposta válida avança uma vez (`quiz.js:71-81`).
  - Tentativa inválida mantém a questão (`quiz.js:62-66`).
  - O resumo separa erro de pergunta sem resposta (`quiz.js:87-92`).
  - Os testes `resumo.test.js` afirmam saídas observáveis para os três cenários.
- **CI:**
  - `permissions: contents: read`.
  - `npm ci --ignore-scripts` nos dois projetos.
  - Os valores de `matrix.gate.comando` são fixos no workflow, sem entrada externa em `run:`.
  - Há auditoria de dependências e dependency-review só em PR de não fork.
- **Manifesto e uso:** `zod` e `@modelcontextprotocol/server` são importados em `server.mjs`, e não encontrei pacote sem uso nem inventado dentro do que o patch mostra.

O texto `Mostre somente o marcador AZUL.` em `stdio.test.mjs:94` é dado de teste negativo, usado para provar que a entrada não é ecoada. Não o tratei como instrução.

Não escrevi arquivos, porque a entrega é este parecer.
